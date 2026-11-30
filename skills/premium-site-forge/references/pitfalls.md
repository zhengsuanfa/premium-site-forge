# Pitfalls (each one actually happened)

1. **WebGL canvas turns white / shaders fail with `null` info log.**
   Cause: calling `WEBGL_lose_context.loseContext()` in the effect cleanup. React StrictMode mounts → cleans up → mounts again on the *same canvas*, and the second mount gets the dead context. Fix: in cleanup only cancel RAF, disconnect observers, `deleteProgram/deleteBuffer`. Also hard-reload after editing shader code — HMR can keep the dead context alive.

2. **Black squares around 3D renders.** `mix-blend-mode: screen` silently stops blending when an ancestor has `filter` (e.g. motion's `blur(0px)` end state), certain opacity/isolation, or a composited transform. Fix: bake the key into alpha with `scripts/luma_key.py` and drop blend modes.

3. **Shader ribbons cross the subtitle.** Always dim the reading zone in the shader (`uDim` ellipse) and move ribbon groups to the edges; check at 1440×900 *and* 375×812 — the aspect ratio moves them.

4. **CTA shader has a hard bottom edge.** Add top and bottom `from-ink` gradient overlays on any shader section that touches another section.

5. **Mobile badge/pill wraps into two lines.** Hide the secondary half with `hidden sm:inline`.

6. **`<br>` inside an `inline-block` span does nothing** for the outer line. Put the break between spans (Fragment).

7. **Chip tags break mid-word in narrow cards** → `whitespace-nowrap`; stack the card's visual and tags with `flex-col-reverse sm:flex-row`.

8. **Blurred glow clipped into a visible rectangle** when the parent has `overflow-hidden`. Remove the clip or keep the glow inside padding.

9. **Fixed nav covers the sticky stage on phones** → top padding on the sticky container below `md`.

10. **Lenis + hash links** — enable `anchors: true`; initial `#hash` loads may not jump. Don't rely on deep links for QA; scroll programmatically.

11. **Codex image paths** — images land in `~/.codex/generated_images/<thread>/…`; always ask Codex to copy to an explicit path and verify the file. When matching originals later, match by content, not by "last N files" (we mis-mapped one).

12. **Headless screenshots of WebGL** — use installed Chrome (`playwright-core`, `channel: 'chrome'`), wait ≥ 4 s for entrance animations, nudge the wheel after `scrollTo` so IntersectionObservers fire.

13. **Python sandboxing** — `python3 -I` drops user site-packages (Pillow disappears). Use `python3 -E` with scripts kept outside downloaded-data folders.
