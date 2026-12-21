"""Monta prévias de um render com faixas de música por baixo da narração, para escolher a trilha.

Usa os tempos das falas do index.html para abaixar a música sob a voz (mesma curva do
envelope_musica.py) e normaliza o resultado em −14 LUFS. O render de entrada deve ter
só a narração (sem música).

Uso: python3 previa_musica.py <render.mp4> --html <motion/index.html> --saida <renders/previas-musica>
         --faixa arquivo.mp3:7.0 --faixa outra.mp3:4.03 [--bed -18] [--duck -27]
O número depois de ":" é onde a faixa entra (s). Escolha para a virada da faixa cair
no momento forte do vídeo: entrada = tempo da virada na faixa − tempo no vídeo.
"""
import argparse
import json
import os
import re
import subprocess


def loud(args):
    log = subprocess.run(["ffmpeg", "-nostdin", "-hide_banner", *args, "-af", "loudnorm=print_format=json",
                          "-f", "null", "-"], capture_output=True, text=True).stderr
    j = json.loads(log[log.rindex("{"):log.rindex("}") + 1])
    return float(j["input_i"]), float(j["input_tp"])


def falas(html):
    s = open(html, encoding="utf-8").read()
    out = []
    for m in re.finditer(r'<audio\b[^>]*\bid="vo[^"]*"[^>]*>', s):
        t = m.group(0)
        a = float(re.search(r'data-start="([0-9.]+)"', t).group(1))
        out.append((a, a + float(re.search(r'data-duration="([0-9.]+)"', t).group(1))))
    dur = float(re.search(r'data-composition-id="[^"]+"[^>]*data-duration="([0-9.]+)"', s).group(1))
    return out, dur


def pontos(voz, dur, d):
    def g(t):
        v = 0.0
        for a, b in voz:
            e = d if a <= t <= b else d * (t - (a - 0.3)) / 0.3 if a - 0.3 < t < a else d * (1 - (t - b) / 0.45) if b < t < b + 0.45 else 0.0
            v = min(v, e)
        return v
    ts = [round(i * 0.05, 2) for i in range(int(dur / 0.05) + 1)]
    pts = [(t, g(t)) for t in ts]
    res = [pts[0]]
    for i in range(1, len(pts) - 1):
        (t0, v0), (t1, v1), (t2, v2) = res[-1], pts[i], pts[i + 1]
        if abs(v0 + (v2 - v0) * (t1 - t0) / (t2 - t0) - v1) > 0.05:
            res.append(pts[i])
    return res + [pts[-1]]


def expr(pts):
    e = f"{pts[-1][1]}"
    for (t0, v0), (t1, v1) in reversed(list(zip(pts, pts[1:]))):
        e = f"if(lt(t,{t1}),({v0}+({v1}-({v0}))*(t-{t0})/({t1}-{t0}+0.0001)),{e})"
    return e


def main():
    p = argparse.ArgumentParser()
    p.add_argument("render")
    p.add_argument("--html", required=True)
    p.add_argument("--saida", required=True)
    p.add_argument("--faixa", action="append", required=True, help="arquivo:entrada_em_s")
    p.add_argument("--bed", type=float, default=-18.0, help="LUFS da música sem voz")
    p.add_argument("--duck", type=float, default=-27.0, help="LUFS da música sob a voz")
    a = p.parse_args()
    voz, dur = falas(a.html)
    curva = expr(pontos(voz, dur, a.duck - a.bed))
    os.makedirs(a.saida, exist_ok=True)
    for n, f in enumerate(a.faixa, 1):
        arq, off = f.rsplit(":", 1)
        off = float(off)
        mi, _ = loud(["-ss", str(off), "-t", str(dur), "-i", arq])
        g = a.bed - mi
        nome = f"{n}_{os.path.splitext(os.path.basename(arq))[0]}"
        tmp = os.path.join(a.saida, nome + ".tmp.wav")
        fc = (f"[1:a]atrim={off}:{off + dur},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,"
              f"afade=t=in:st=0:d=0.6,afade=t=out:st={dur - 2.5}:d=2.5,"
              f"volume='pow(10,(({curva})+{g:.2f})/20)':eval=frame[m];"
              f"[0:a]aresample=48000[v];[v][m]amix=inputs=2:normalize=0:duration=first[o]")
        subprocess.run(["ffmpeg", "-nostdin", "-hide_banner", "-loglevel", "error", "-y", "-i", a.render, "-i", arq,
                        "-filter_complex", fc, "-map", "[o]", tmp], check=True)
        i, _ = loud(["-i", tmp])
        out = os.path.join(a.saida, nome + ".mp4")
        subprocess.run(["ffmpeg", "-nostdin", "-hide_banner", "-loglevel", "error", "-y", "-i", a.render, "-i", tmp,
                        "-map", "0:v", "-map", "1:a", "-af", f"volume={-14.0 - i:.2f}dB,alimiter=limit=0.79:level=false",
                        "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", out], check=True)
        os.remove(tmp)
        fi, ftp = loud(["-i", out])
        print(f"{out}: música {mi:.1f} LUFS na janela, mix {fi:.1f} LUFS / {ftp:.1f} dBTP")


if __name__ == "__main__":
    main()
