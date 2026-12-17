#!/bin/sh
set -eu
out=public/marca
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

# Conservar el vídeo H.264 sin recodificar y adelantar el índice para la reproducción web.
ffmpeg -nostdin -loglevel error -i "$1" -map 0:v:0 -an -c:v copy -movflags +faststart "$tmp/telar.mp4"
ffmpeg -nostdin -loglevel error -i "$tmp/telar.mp4" -frames:v 1 -c:v libwebp -quality 70 -compression_level 6 "$tmp/telar.webp"
mv "$tmp/telar.mp4" "$tmp/telar.webp" "$out/"
