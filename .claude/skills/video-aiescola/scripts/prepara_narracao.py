"""Prepara as falas escolhidas para entrar na composição.

Corta o silêncio das pontas, encurta pausas internas longas (sempre dentro do silêncio),
comprime de leve, aplica um ganho único a todas as falas com limitador e grava WAV
48 kHz mono. Alvo −17 LUFS por fala mono, que vira cerca de −14 LUFS no MP4 estéreo.

Uso: python3 prepara_narracao.py <pasta audio> --saida <motion/assets/narracao>
         [--voz cedar] [--alvo -17] [--pausa-max 0.35] [--pausa c1=0.25 --pausa c2=0.3]
Lê a ordem e os ids de <pasta audio>/falas.json e as falas de <pasta audio>/falas/<voz>/.
No fim imprime a duração de cada fala: use no data-duration do <audio>.
"""
import argparse
import json
import os
import re
import subprocess

COMP = "acompressor=threshold=-22dB:ratio=3:attack=5:release=120:knee=4"
LIMITE_DB = -2.0  # o alimiter não mede true peak; 0,5 dB de folga sobre −1,5 dBTP


def ff(*args):
    subprocess.run(["ffmpeg", "-nostdin", "-hide_banner", "-loglevel", "error", "-y", *args], check=True)


def duracao(arq):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", arq],
                                capture_output=True, text=True).stdout)


def silencios(arq):
    log = subprocess.run(["ffmpeg", "-nostdin", "-hide_banner", "-i", arq, "-af", "silencedetect=n=-45dB:d=0.1",
                          "-f", "null", "-"], capture_output=True, text=True).stderr
    ini = [float(x) for x in re.findall(r"silence_start: ([0-9.]+)", log)]
    fim = [float(x) for x in re.findall(r"silence_end: ([0-9.]+)", log)]
    return list(zip(ini, fim))


def trechos(arq, pausa_max):
    total = duracao(arq)
    sil = silencios(arq)
    ini_fala, fim_fala = 0.0, total
    if sil and sil[0][0] < 0.01:
        ini_fala = sil[0][1]
        sil = sil[1:]
    if sil and sil[-1][1] >= total - 0.01:
        fim_fala = sil[-1][0]
        sil = sil[:-1]
    partes, cur = [], max(0.0, ini_fala - 0.03)
    for a, b in sil:
        if b - a > pausa_max:
            partes.append((cur, a + pausa_max / 2))
            cur = b - pausa_max / 2
    partes.append((cur, min(total, fim_fala + 0.12)))
    return partes


def loudness(arq):
    log = subprocess.run(["ffmpeg", "-nostdin", "-hide_banner", "-i", arq, "-af", "loudnorm=print_format=json",
                          "-f", "null", "-"], capture_output=True, text=True).stderr
    j = json.loads(log[log.rindex("{"):log.rindex("}") + 1])
    return float(j["input_i"]), float(j["input_tp"])


def junta(arquivos, saida):
    lista = saida + ".lista.txt"
    with open(lista, "w") as f:
        for a in arquivos:
            f.write(f"file '{os.path.abspath(a)}'\n")
    ff("-f", "concat", "-safe", "0", "-i", lista, "-c", "copy", saida)
    os.remove(lista)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("pasta")
    p.add_argument("--saida", required=True)
    p.add_argument("--voz")
    p.add_argument("--alvo", type=float, default=-17.0)
    p.add_argument("--pausa-max", type=float, default=0.35)
    p.add_argument("--pausa", action="append", default=[], help="id=segundos, pausa máxima só desta fala")
    a = p.parse_args()

    cfg = json.load(open(os.path.join(a.pasta, "falas.json"), encoding="utf-8"))
    voz = a.voz or cfg.get("voz", "cedar")
    ids = [f["id"] for f in cfg["falas"]]
    pausas = {k: float(v) for k, v in (x.split("=") for x in a.pausa)}
    os.makedirs(a.saida, exist_ok=True)

    tmp = []
    for fid in ids:
        src = os.path.join(a.pasta, "falas", voz, f"{fid}.wav")
        if not os.path.exists(src):
            raise SystemExit(f"falta {src}: gere com narrar.py")
        partes = trechos(src, pausas.get(fid, a.pausa_max))
        fc = "".join(f"[0:a]atrim={x:.3f}:{y:.3f},asetpts=PTS-STARTPTS[p{i}];" for i, (x, y) in enumerate(partes))
        fc += "".join(f"[p{i}]" for i in range(len(partes))) + f"concat=n={len(partes)}:v=0:a=1,{COMP}[o]"
        out = os.path.join(a.saida, f"{fid}.tmp.wav")
        ff("-i", src, "-filter_complex", fc, "-map", "[o]", "-ar", "48000", "-ac", "1", out)
        tmp.append((fid, out))

    junto = os.path.join(a.saida, "junto.tmp.wav")
    junta([o for _, o in tmp], junto)
    i, tp = loudness(junto)
    ganho = a.alvo - i
    lim = 10 ** (LIMITE_DB / 20)
    for fid, out in tmp:
        ff("-i", out, "-af", f"volume={ganho:.2f}dB,alimiter=limit={lim:.3f}:attack=1:release=60:level=false",
           "-c:a", "pcm_s16le", os.path.join(a.saida, f"{fid}.wav"))
        os.remove(out)
    junta([os.path.join(a.saida, f"{fid}.wav") for fid in ids], junto)
    i2, tp2 = loudness(junto)
    os.remove(junto)
    for fid in ids:
        print(f"{fid}  {duracao(os.path.join(a.saida, fid + '.wav')):.2f} s")
    print(f"falas juntas: {i2:.1f} LUFS, pico {tp2:.1f} dBTP (ganho {ganho:+.1f} dB)")


if __name__ == "__main__":
    main()
