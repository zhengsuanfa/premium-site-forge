# Codex prompt templates

Codex CLI (`codex exec`) has a built-in image generation tool (`codex features list` → `image_generation true`). Images are written to `~/.codex/generated_images/<session>/…png`; always tell Codex to **copy** the result to an explicit path, then check the file exists. Run jobs in parallel; each takes ~1–3 min.

## Direction mockup (one file per direction)

```text
Generate ONE image with your image generation tool: a pixel-perfect, award-winning (Awwwards Site of the Day quality) website design mockup, shown as a single tall full-page desktop screenshot (portrait 1024x1536), flat, straight-on, no browser chrome, no device frame, no perspective. Brand "{BRAND}" ({ONE-LINE BUSINESS}). All {LANGUAGE} text must be crisp and correctly written; keep text short. The page shows, top to bottom: top navigation; hero section (about 45% of height); a thin grayscale partner-logo strip; a feature bento grid of 4-5 cards; a big stats/number row; the top of a final CTA band. Extremely refined spacing, 12-column grid alignment, generous whitespace, realistic UI typography, subtle texture. No lorem ipsum, no watermarks.
STYLE {X} — "{NAME}" (inspired by {REFERENCES}): {PALETTE WITH HEX}. {FONTS}. Nav: {NAV}. Hero: {HERO PICTURE INCLUDING EXACT HEADLINE}. Bento cards: {CARD TREATMENT}. Stats: {STATS TREATMENT}. {3–5 MOOD WORDS}, premium.
```

Tips
- Put the **exact headline** in the prompt; the model renders CJK well when it is short.
- Name 2–3 real reference sites — it anchors quality far better than adjectives.
- Describe the hero *as a picture* (what object, where, how lit).
- Review every image; regenerate one that has garbled text instead of explaining it away.

## 3D feature-card asset (pure black → alpha)

```text
Use your image generation tool to generate ONE square 1024x1024 PNG product render for a website feature card. Background must be PURE BLACK #000000 everywhere (no gradient, no floor, no vignette, no text, no watermark) so it can be keyed. Style: premium 3D render, frosted translucent glass and brushed dark metal, glossy, studio-lit, glowing edge lights in {ACCENT HEXES}, subtle internal refraction, centered object occupying ~60% of frame, 3/4 isometric view, ultra clean, keynote quality. Object: {OBJECT}. Copy the PNG to {PATH}
```

Objects that worked: AI chip with embossed logo glyph · edge-AI box with frosted top and cyan LED line · floating glass terminal window with `>_` · layered glass shield.
For light directions (B, D) change the background to pure white and key with an inverted script, or render on the card color and use it as-is.
