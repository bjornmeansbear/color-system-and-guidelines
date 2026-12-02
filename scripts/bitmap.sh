#!/usr/bin/env bash
# Turn bitmap engravings (1-bit or grayscale TIFFs, e.g. ClipArt ETC) into
# web masks that work like an InDesign bitmap: white goes transparent, and
# the "black" takes any color you give it in CSS.
#
#   scripts/bitmap.sh [--height 2000] OUT_DIR FILE.tif [FILE.tif ...]
#
# Writes OUT_DIR/<name>.png: pure black with the engraving in the alpha
# channel, plus OUT_DIR/masks.css with every PNG there inlined (see below).
# Use it as a mask, never as an <img>:
#
#   .engraving {
#     background-color: var(--brown-9);   /* the "ink" */
#     mask: var(--mask-oak) center / contain no-repeat;
#   }
#
# Downsizing smooths the 1-bit edges into anti-aliased alpha. 2000px tall is
# plenty for a projected slide; the 1200 dpi sources run 10000px and up.
# Needs ImageMagick 7 (`magick`).

set -euo pipefail

HEIGHT=2000
if [[ "${1:-}" == "--height" ]]; then HEIGHT="$2"; shift 2; fi
if [[ $# -lt 2 ]]; then sed -n '2,17p' "$0"; exit 1; fi

OUT="$1"; shift
mkdir -p "$OUT"

for src in "$@"; do
  name="$(basename "${src%.*}")"
  # [0] = first page only; some TIFFs carry a thumbnail as a second page.
  magick "${src}[0]" -colorspace gray -resize "x${HEIGHT}>" \
    -negate -alpha copy -fill black -colorize 100 -strip \
    "$OUT/$name.png"
  echo "$OUT/$name.png"
done

# Browsers fetch mask images under CORS, so a deck opened from disk
# (file://) can't load url(oak.png) as a mask: the engraving just doesn't
# show. Inline every PNG in OUT_DIR as a data URL in masks.css, one custom
# property each, and the deck works double-clicked, with no server:
#
#   <link rel="stylesheet" href="images/masks.css">
#   .engraving { --src: var(--mask-49545_oak_leaves_BM); }
{
  echo "/* Written by scripts/bitmap.sh. Regenerate, don't edit. */"
  echo ":root {"
  for png in "$OUT"/*.png; do
    [[ -e "$png" ]] || continue
    prop="$(basename "${png%.png}" | tr -c 'A-Za-z0-9_\n-' '_')"
    printf '  --mask-%s: url("data:image/png;base64,%s");\n' "$prop" "$(base64 < "$png" | tr -d '\n')"
  done
  echo "}"
} > "$OUT/masks.css"
echo "$OUT/masks.css"
