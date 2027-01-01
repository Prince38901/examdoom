#!/bin/sh
# Restore binary WebP assets from their base64 copies (pushed as text).
# Covers every *.webp.b64 in the repo: the Doom plates, the hero posters
# (Thor, Loki, Captain America, Steve Rogers, Sue Storm, X-Men,
# Shang-Chi, Black Panther, Ant-Man, Fantastic Four) and icon.webp.
# Decoding is byte-for-byte: base64 -d reproduces the original file.
set -e
cd "$(dirname "$0")/.."
find . -name '*.webp.b64' | sort | while read -r f; do
  base64 -d "$f" > "${f%.b64}"
  echo "restored ${f%.b64}"
done
