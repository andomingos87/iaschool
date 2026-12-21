#!/usr/bin/env python3
"""Corta o render de um carrossel em motion em um MP4 por card, para o Instagram.

O carrossel é uma composição só, com N cards de D segundos (card i de i*D a (i+1)*D),
montada com o kit motion/assets/cards.js. Este script:

  - corta cada janela em card-NN.mp4 (H.264, yuv420p, 30 fps, faststart), com uma
    faixa de áudio muda, que alguns apps de agendamento exigem;
  - salva card-NN.png com o último quadro (pré-visualização e plano B estático);
  - monta folha.jpg com o último quadro de todos os cards, para revisão.

Exemplo:
  python3 .claude/skills/video-aiescola/scripts/cortar_carrossel.py \\
      social/2026-11-11-c02-sem-aplicativo/renders/c02-sem-aplicativo_v01.mp4 --cards 6 --dur 5
Saída em renders/cards/ ao lado do render (fora do git).
"""
import argparse
import pathlib
import subprocess


def ffmpeg(*args):
    subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", *args], check=True)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("render")
    ap.add_argument("--cards", type=int, required=True)
    ap.add_argument("--dur", type=float, required=True, help="segundos por card")
    ap.add_argument("--saida", help="pasta de saída (padrão: renders/cards ao lado do render)")
    a = ap.parse_args()

    src = pathlib.Path(a.render).resolve()
    out = pathlib.Path(a.saida).resolve() if a.saida else src.parent / "cards"
    out.mkdir(parents=True, exist_ok=True)

    for i in range(a.cards):
        n = f"{i + 1:02d}"
        ini = i * a.dur
        ffmpeg(
            "-ss", f"{ini:.3f}", "-i", str(src),
            "-f", "lavfi", "-i", "anullsrc=channel_layout=stereo:sample_rate=48000",
            "-t", f"{a.dur:.3f}", "-map", "0:v:0", "-map", "1:a:0",
            "-c:v", "libx264", "-profile:v", "high", "-pix_fmt", "yuv420p", "-r", "30", "-crf", "18", "-preset", "slow",
            "-c:a", "aac", "-b:a", "128k", "-shortest", "-movflags", "+faststart",
            str(out / f"card-{n}.mp4"),
        )
        ffmpeg("-ss", f"{ini + a.dur - 0.05:.3f}", "-i", str(src), "-frames:v", "1", str(out / f"card-{n}.png"))
        print(out / f"card-{n}.mp4")

    cols = min(a.cards, 4)
    ffmpeg(
        "-pattern_type", "glob", "-i", str(out / "card-*.png"),
        "-vf", f"scale=360:-1,tile={cols}x{-(-a.cards // cols)}:padding=12:margin=12:color=0x1b1b1b",
        "-frames:v", "1", str(out / "folha.jpg"),
    )
    print(out / "folha.jpg")


if __name__ == "__main__":
    main()
