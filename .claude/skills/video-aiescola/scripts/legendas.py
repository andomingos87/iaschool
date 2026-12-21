"""Gera as legendas a partir das falas e dos tempos do index.html.

Saídas:
  motion/assets/falas.js  window.FALAS = [{id, t0, t1, texto}], para a legenda queimada
                          (aie.legendas) nos formatos verticais;
  --vtt / --srt           arquivos de legenda para landing (<track>) e upload em rede.

O texto vem de audio/falas.json ("texto"); o tempo vem do <audio id="vo<id>"> ou
"vo<n>" na mesma ordem das falas. Rode de novo depois de mexer em fala ou tempo.

Uso: python3 legendas.py <pasta do vídeo> [--vtt renders/legenda.pt-BR.vtt] [--srt renders/legenda.pt-BR.srt]
"""
import argparse
import json
import os
import re
import textwrap


def tc(t, sep):
    h, r = divmod(t, 3600)
    m, s = divmod(r, 60)
    return f"{int(h):02d}:{int(m):02d}:{s:06.3f}".replace(".", sep)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("pasta")
    p.add_argument("--vtt")
    p.add_argument("--srt")
    p.add_argument("--largura", type=int, default=42, help="caracteres por linha nos arquivos .vtt/.srt")
    a = p.parse_args()

    html = open(os.path.join(a.pasta, "motion", "index.html"), encoding="utf-8").read()
    cfg = json.load(open(os.path.join(a.pasta, "audio", "falas.json"), encoding="utf-8"))
    tags = {}
    for m in re.finditer(r'<audio\b[^>]*\bid="(vo[^"]*)"[^>]*>', html):
        t = m.group(0)
        src = re.search(r'src="([^"]*)"', t)
        tags[m.group(1)] = (float(re.search(r'data-start="([0-9.]+)"', t).group(1)),
                            float(re.search(r'data-duration="([0-9.]+)"', t).group(1)),
                            os.path.splitext(os.path.basename(src.group(1)))[0] if src else "")
    por_arquivo = {v[2]: (v[0], v[1]) for v in tags.values()}
    ordem = [v[:2] for _, v in sorted(tags.items(), key=lambda kv: kv[1][0])]
    falas = []
    for n, f in enumerate(cfg["falas"]):
        tempo = por_arquivo.get(f["id"]) or tags.get("vo" + f["id"].lstrip("c")) or (ordem[n] if n < len(ordem) else None)
        if not tempo:
            raise SystemExit(f"sem <audio> para a fala {f['id']} no index.html")
        falas.append({"id": f["id"], "t0": round(tempo[0], 3), "t1": round(tempo[0] + tempo[1], 3), "texto": f["texto"]})

    js = os.path.join(a.pasta, "motion", "assets", "falas.js")
    os.makedirs(os.path.dirname(js), exist_ok=True)
    with open(js, "w", encoding="utf-8") as f:
        f.write("/* gerado por legendas.py: não edite à mão */\nwindow.FALAS = " +
                json.dumps(falas, ensure_ascii=False, indent=1) + ";\n")
    print(f"{js}: {len(falas)} falas")
    if a.vtt:
        with open(a.vtt, "w", encoding="utf-8") as f:
            f.write("WEBVTT\n\n")
            for n, x in enumerate(falas, 1):
                f.write(f"{n}\n{tc(x['t0'], '.')} --> {tc(x['t1'], '.')}\n{textwrap.fill(x['texto'], a.largura)}\n\n")
        print(a.vtt)
    if a.srt:
        with open(a.srt, "w", encoding="utf-8") as f:
            for n, x in enumerate(falas, 1):
                f.write(f"{n}\n{tc(x['t0'], ',')} --> {tc(x['t1'], ',')}\n{textwrap.fill(x['texto'], a.largura)}\n\n")
        print(a.srt)


if __name__ == "__main__":
    main()
