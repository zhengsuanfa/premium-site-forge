#!/usr/bin/env bash
# Generate one design-direction mockup per prompt file, in parallel, with Codex image generation.
#
#   scripts/gen-previews.sh <prompts-dir> <out-dir>
#
# Each <prompts-dir>/<KEY>.txt is a full image prompt (see references/codex-prompts.md).
# Output: <out-dir>/<KEY>.png   Logs: <out-dir>/logs/<KEY>.log
set -euo pipefail

PROMPTS="${1:?prompts dir}"
OUT="${2:?out dir}"
mkdir -p "$OUT/logs"
command -v codex >/dev/null || { echo "codex CLI not found (npm i -g @openai/codex)"; exit 1; }

pids=()
for f in "$PROMPTS"/*.txt; do
  key="$(basename "$f" .txt)"
  dest="$(cd "$OUT" && pwd)/$key.png"
  prompt="$(cat "$f")

Use your image generation tool to create exactly ONE image for the brief above.
When done, copy the generated PNG to: $dest
Do not create any other files."
  codex exec --skip-git-repo-check "$prompt" </dev/null >"$OUT/logs/$key.log" 2>&1 &
  pids+=($!)
  echo "▶ $key"
done

fail=0
for p in "${pids[@]}"; do wait "$p" || fail=1; done

for f in "$PROMPTS"/*.txt; do
  key="$(basename "$f" .txt)"
  if [[ -f "$OUT/$key.png" ]]; then echo "✓ $OUT/$key.png"; else echo "✗ $key (see $OUT/logs/$key.log)"; fail=1; fi
done
exit $fail
