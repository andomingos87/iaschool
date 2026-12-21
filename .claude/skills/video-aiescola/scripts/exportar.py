"""Exporta o render final para a landing (web) ou para as redes (social), com conferência.

web:    H.264 1080p CRF 24, faststart, AAC 128k + capa JPG + SSIM contra o original.
        Alvo: até ~6 MB para 30 s. Vai para artifacts/iaschool-app/public/video/ (servido pela Vercel).
social: H.264 high, AAC 192k, 30 fps, faststart, no tamanho do render (1080x1920 no vertical).
        Confere loudness (−14 LUFS ±1) e pico (≤ −1 dBTP).

Uso: python3 exportar.py <render.mp4> --perfil web --saida <pasta> --nome apresentacao-aiescola [--capa-em 21.3]
     python3 exportar.py <render.mp4> --perfil social --saida <pasta> --nome reel-revisao
"""
import argparse
import json
import os
import re
import subprocess


def ff(*args):
    subprocess.run(["ffmpeg", "-nostdin", "-hide_banner", "-loglevel", "error", "-y", *args], check=True)


def medir(arq):
    log = subprocess.run(["ffmpeg", "-nostdin", "-hide_banner", "-i", arq, "-af", "loudnorm=print_format=json",
                          "-f", "null", "-"], capture_output=True, text=True).stderr
    j = json.loads(log[log.rindex("{"):log.rindex("}") + 1])
    return float(j["input_i"]), float(j["input_tp"])


def main():
    p = argparse.ArgumentParser()
    p.add_argument("render")
    p.add_argument("--perfil", choices=["web", "social"], required=True)
    p.add_argument("--saida", required=True)
    p.add_argument("--nome", required=True)
    p.add_argument("--capa-em", type=float, help="segundo do quadro usado como capa (web)")
    p.add_argument("--crf", type=int, default=24)
    a = p.parse_args()
    os.makedirs(a.saida, exist_ok=True)
    out = os.path.join(a.saida, a.nome + ".mp4")
    if a.perfil == "web":
        ff("-i", a.render, "-c:v", "libx264", "-preset", "slow", "-crf", str(a.crf), "-profile:v", "high",
           "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-c:a", "aac", "-b:a", "128k", out)
        ssim = subprocess.run(["ffmpeg", "-nostdin", "-hide_banner", "-i", out, "-i", a.render, "-lavfi", "ssim",
                               "-f", "null", "-"], capture_output=True, text=True).stderr
        m = re.search(r"All:([0-9.]+)", ssim)
        print(f"SSIM contra o render: {m.group(1) if m else '?'} (abaixo de 0,98 dá para ver perda)")
        if a.capa_em is not None:
            capa = os.path.join(a.saida, a.nome + "-capa.jpg")
            ff("-ss", str(a.capa_em), "-i", out, "-frames:v", "1", "-vf", "scale=1600:-2", "-q:v", "4", capa)
            print(f"capa: {capa} ({os.path.getsize(capa) / 1024:.0f} KB)")
    else:
        ff("-i", a.render, "-c:v", "libx264", "-preset", "slow", "-crf", "20", "-profile:v", "high", "-r", "30",
           "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", out)
    i, tp = medir(out)
    aviso = "" if -15 <= i <= -13 and tp <= -1.0 else "  ← fora do alvo (−14 LUFS ±1, pico ≤ −1 dBTP)"
    print(f"{out}: {os.path.getsize(out) / 1048576:.1f} MB, {i:.1f} LUFS, pico {tp:.1f} dBTP{aviso}")


if __name__ == "__main__":
    main()
