#!/usr/bin/env bash
# Generate a glossy 3D render on pure black with Codex, then key it to a transparent WebP.
#
#   scripts/gen-asset.sh <out.webp> "<object description>" ["<palette + material override>"]
#
# Example:
#   scripts/gen-asset.sh public/img/chip.webp "a futuristic AI processor chip with a frosted glass top and an embossed N glyph"
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
OUT="${1:?out.webp}"
OBJ="${2:?object description}"
STYLE="${3:-frosted translucent glass and brushed dark metal, glossy, studio-lit, glowing edge lights in coral #FF6363, violet #7C5CFF and cyan #22D3EE, subtle internal refraction}"

mkdir -p "$(dirname "$OUT")"
TMP="$(mktemp -d)"
PNG="$TMP/render.png"

codex exec --skip-git-repo-check "Use your image generation tool to generate ONE square 1024x1024 PNG product render for a website feature card.
Background must be PURE BLACK #000000 everywhere (no gradient, no floor, no shadow plane, no vignette, no text, no watermark).
Style: premium 3D render, $STYLE. Centered object occupying ~60% of the frame, 3/4 isometric view, ultra clean, keynote quality.
Object: $OBJ.
Copy the generated PNG to: $PNG" </dev/null >"$TMP/codex.log" 2>&1 || true

[[ -f "$PNG" ]] || { echo "✗ generation failed, see $TMP/codex.log"; exit 1; }
python3 "$HERE/luma_key.py" "$PNG" "$OUT"
