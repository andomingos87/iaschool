"""Transcreve áudio ou vídeo para conferir a narração (sem ouvir).

Uso:
  python3 transcrever.py arquivo.wav [mais ...]          # texto (gpt-4o-transcribe)
  python3 transcrever.py --palavras render.mp4           # tempo por palavra (whisper-1)
  python3 transcrever.py --palavras --filtro WhatsApp,aprova render.mp4

MP4/MOV: o áudio é extraído antes com ffmpeg (mono, 24 kHz). Transcrição de música
pura devolve frases soltas em línguas aleatórias: isso é alucinação, não voz.
"""
import argparse
import os
import subprocess
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import openai_audio as oa  # noqa: E402


def para_wav(arq, tmp):
    if os.path.splitext(arq)[1].lower() in (".wav", ".mp3", ".m4a"):
        return arq
    out = os.path.join(tmp, os.path.basename(arq) + ".wav")
    subprocess.run(["ffmpeg", "-nostdin", "-hide_banner", "-loglevel", "error", "-y", "-i", arq,
                    "-vn", "-ac", "1", "-ar", "24000", out], check=True)
    return out


def main():
    p = argparse.ArgumentParser()
    p.add_argument("arquivos", nargs="+")
    p.add_argument("--palavras", action="store_true")
    p.add_argument("--filtro", help="só mostra estas palavras (vírgula)")
    a = p.parse_args()
    filtro = {w.lower() for w in a.filtro.split(",")} if a.filtro else None
    with tempfile.TemporaryDirectory() as tmp:
        for arq in a.arquivos:
            try:
                r = oa.transcrever(para_wav(arq, tmp), palavras=a.palavras)
            except RuntimeError as e:
                sys.exit(str(e))
            if not a.palavras:
                print(f"{arq} | {r['text']}")
                continue
            print(f"== {arq}\n{r['text']}")
            for w in r.get("words", []):
                if filtro and w["word"].lower().strip(".,!?") not in filtro:
                    continue
                print(f"  {w['start']:7.2f}-{w['end']:6.2f}  {w['word']}")


if __name__ == "__main__":
    main()
