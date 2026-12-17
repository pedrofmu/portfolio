#!/bin/sh
set -eu
out=public/marca
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

# Luminancia sRGB y dos tramos lineales entre tinta, óxido y luz cálida.
# El color queda en el clip para evitar filtros SVG sobre vídeo en iOS.
luma="0.2126:0.7152:0.0722"
duo="lutrgb=r='if(lt(val,128),27+154*val/127.5,181+61*(val-127.5)/127.5)'"
duo="$duo:g='if(lt(val,128),33+52*val/127.5,85+135*(val-127.5)/127.5)'"
duo="$duo:b='if(lt(val,128),38+4*val/127.5,42+161*(val-127.5)/127.5)'"
ffmpeg -nostdin -loglevel error -i "${1:-scripts/assets/telar.mp4}" -map 0:v:0 -an \
  -vf "format=gbrp,colorchannelmixer=$luma:0:$luma:0:$luma,$duo" \
  -c:v libx264 -pix_fmt yuv420p -preset slow -crf 24 -movflags +faststart "$tmp/telar.mp4"
ffmpeg -nostdin -loglevel error -i "$tmp/telar.mp4" -frames:v 1 -c:v libwebp -quality 70 -compression_level 6 "$tmp/telar.webp"
mv "$tmp/telar.mp4" "$tmp/telar.webp" "$out/"
