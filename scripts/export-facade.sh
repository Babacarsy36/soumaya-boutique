#!/bin/sh
# Convertit les images du rendu Blender de la façade (250 PNG 1920×1080) en 125 WebP 1280×720 pour FacadeScroll.
# Usage : scripts/export-facade.sh <dossier des PNG>
set -e
SRC="$1"; OUT="$(dirname "$0")/../public/facade"
mkdir -p "$OUT"
n=0
for f in "$SRC"/*.png; do
  i=$(basename "$f" .png | sed 's/^0*//')
  [ -s "$f" ] && [ $((i % 2)) -eq 1 ] || continue
  n=$((n + 1))
  cwebp -quiet -q 72 -resize 1280 720 "$f" -o "$OUT/$(printf %03d $(((i + 1) / 2))).webp"
done
echo "$n images dans $OUT"; du -sh "$OUT"
