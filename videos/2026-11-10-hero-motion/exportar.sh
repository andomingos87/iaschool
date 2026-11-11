#!/usr/bin/env bash
# Renderiza o motion da hero com fundo transparente e grava os arquivos que a landing usa
# em artifacts/iaschool-app/public/video/. Só roda em macOS: o HEVC com alfa (Safari) sai
# do VideoToolbox. Uso: bash exportar.sh [--sem-render]
set -euo pipefail
cd "$(dirname "$0")"

DEST="../../artifacts/iaschool-app/public/video"
FRAMES="renders/frames"
SEQ="$FRAMES/frame_%06d.png"
FPS=30

if [[ "${1:-}" != "--sem-render" ]]; then
  rm -rf "$FRAMES"
  # composição de 540×540; --resolution square captura em 2x (1080×1080), RGBA
  npx --yes hyperframes@0.9.26 render motion --format png-sequence --resolution square --fps "$FPS" --output "$FRAMES" --quiet
fi
mkdir -p renders/tmp "$DEST"

# Chrome, Edge e Firefox: WebM VP9 com alfa (alfa direto, não pré-multiplicado)
YUVA="scale=in_range=pc:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int,format=yuva420p"
VP9=(-c:v libvpx-vp9 -b:v 0 -crf 30 -row-mt 1 -g 90 -auto-alt-ref 0
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -an)
ffmpeg -hide_banner -loglevel error -y -framerate "$FPS" -i "$SEQ" -vf "$YUVA" "${VP9[@]}" \
  -pass 1 -passlogfile renders/tmp/vp9 -f null /dev/null
ffmpeg -hide_banner -loglevel error -y -framerate "$FPS" -i "$SEQ" -vf "$YUVA" "${VP9[@]}" \
  -deadline good -cpu-used 1 -pass 2 -passlogfile renders/tmp/vp9 "$DEST/hero-fluxo.webm"

# Safari (macOS e iOS): HEVC com alfa. O VideoToolbox marca o fluxo como alfa
# pré-multiplicado, então os quadros entram pré-multiplicados (sem isso as sombras
# viram um halo claro). A conversão para YUV é feita aqui, em BT.709, e entra como AYUV:
# com entrada BGRA o VideoToolbox converte por conta própria e não marca a matriz.
AYUV="format=gbrap,premultiply=inplace=1,scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=ayuv"
AYUV="$AYUV,setparams=colorspace=bt709:color_primaries=bt709:color_trc=bt709:range=tv"
ffmpeg -hide_banner -loglevel error -y -framerate "$FPS" -i "$SEQ" -vf "$AYUV" \
  -c:v hevc_videotoolbox -allow_sw 1 -q:v 68 -alpha_quality 0.9 -g 90 -tag:v hvc1 \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -an "$DEST/hero-fluxo.mov"

# Capa: o primeiro quadro (igual ao último), para aparecer antes de o vídeo carregar
cwebp -quiet -q 90 -alpha_q 100 -m 6 "$FRAMES/frame_000001.png" -o "$DEST/hero-fluxo-capa.webp"

ls -la "$DEST"/hero-fluxo*
