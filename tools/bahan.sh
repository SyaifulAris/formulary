#!/usr/bin/env bash
# Bina bahan yang tidak ditulis tangan: data ubat, fon dan ikon PNG.
# Data hanya dibina semula apabila skrip atau commit sumber berubah.
set -euo pipefail
SUMBER=$1; T=$(mktemp -d); mkdir -p site/data site/fonts
CAP="$SUMBER $(sha256sum tools/bina_data.py | cut -c1-16)"
if [ ! -s site/data/ubat.js ] || [ "$(cat site/data/VERSI 2>/dev/null)" != "$CAP" ]; then
  curl -fsSL "https://raw.githubusercontent.com/ihsanmyhealth-art/formulary/$SUMBER/app/src/main/assets/formulary.db" -o "$T/f.db"
  python3 tools/bina_data.py "$T/f.db" site/data/ubat.js
  echo "$CAP" > site/data/VERSI
fi
if [ ! -s site/fonts/atkinson.woff2 ]; then
  (cd "$T" && npm pack --silent @fontsource-variable/atkinson-hyperlegible-next@5 && tar xzf ./*.tgz)
  cp "$T"/package/files/atkinson-hyperlegible-next-latin-wght-normal.woff2 site/fonts/atkinson.woff2
  cp "$T"/package/files/atkinson-hyperlegible-next-latin-ext-wght-normal.woff2 site/fonts/atkinson-ext.woff2
  cp "$T"/package/LICENSE site/fonts/OFL.txt
fi
if [ ! -s site/icons/icon-512.png ]; then
  command -v rsvg-convert >/dev/null || { sudo apt-get update -qq; sudo apt-get install -y -qq librsvg2-bin; }
  sed 's/ rx="112"//' site/icons/ikon.svg > "$T/penuh.svg"
  sed 's/<g transform="rotate(-45 256 256)">/<g transform="translate(51 51) scale(.8) rotate(-45 256 256)">/' "$T/penuh.svg" > "$T/mask.svg"
  rsvg-convert -w 192 -h 192 site/icons/ikon.svg -o site/icons/icon-192.png
  rsvg-convert -w 512 -h 512 "$T/mask.svg" -o site/icons/icon-maskable.png
  rsvg-convert -w 180 -h 180 "$T/penuh.svg" -o site/icons/apple-touch-icon.png
  rsvg-convert -w 512 -h 512 site/icons/ikon.svg -o site/icons/icon-512.png
fi
