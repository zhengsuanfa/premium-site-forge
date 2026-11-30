# Section blueprint & component recipes

All paths refer to `templates/aurora-glass/src/`.

## Section order (each section has one job)

| # | Section (id) | Job | Component |
|---|---|---|---|
| 1 | Nav | brand + 1 CTA, never steals focus | `components/Nav.tsx` — floating glass pill, narrows after 40px scroll, mobile sheet |
| 2 | Hero (`#top`) | the 3-second impression | `components/Hero.tsx` + `AuroraShader.tsx` + `CommandPalette.tsx` |
| 3 | Logos | social proof | `components/Logos.tsx` — masked infinite marquee, pauses on hover |
| 4 | Platform bento (`#platform`) | what it does, 4–6 capabilities | `components/Bento.tsx` — 12-col grid 7/5 + 4/4/4, spotlight cards, 3D renders |
| 5 | Flow (`#flow`) | how it works, as a story | `components/Flow.tsx` — 300vh section, sticky stage, 3 steps, tracing beam, per-step live visual |
| 6 | Stats (`#about`) | credibility in numbers | `components/Stats.tsx` — count-up on view, gradient numerals |
| 7 | CTA (`#cta`) | the ask | `CTA` in `components/Footer.tsx` — second shader instance, ribbons low |
| 8 | Footer | trust + navigation | `Footer` — columns, subscribe, status dot, giant fading wordmark |

`scripts/capture.mjs` relies on these ids — keep them or edit the script.

## Recipes

**Shader hero (`AuroraShader.tsx`)** — raw WebGL, ~150 lines, no three.js. Two ribbon groups `[slope, offset, strength]`, each 5 gaussian bands with a bright core, a twist term for silk sheen, aurora palette ramp, tone-mapped. `uDim` darkens an ellipse behind the headline so text stays AA-legible — tune `groupA/groupB/centerDim` per section. DPR capped at 1.5, paused off-screen via IntersectionObserver, single frame under reduced motion, smoothed pointer parallax.

**Blur-in headline** — split into 2–3 semantic chunks (not per character for CJK), each `opacity 0→1, y 40→0, blur 18→0`, stagger 0.16s. Emphasized word uses `.text-aurora` (animated background-clip gradient). Mobile line break: render `<br className="sm:hidden"/>` *between* inline-block spans, not inside them.

**Command palette** — a tiny state machine (`typing → running → done`) cycling 3 scripted commands with realistic results (`P99 11.8 ms · 通过`). It shows the product instead of describing it. Wrapped in a `perspective` parent with spring-smoothed `rotateX/rotateY` from the pointer.

**Spotlight card** — CSS vars `--x --y --o` set on pointermove; background radial + a masked 1px gradient border that brightens near the cursor. Pure CSS, no re-render.

**Shimmer button** — `@property --angle` + conic-gradient border spinning, gradient fill, inner top highlight, coloured glow shadow.

**Sticky story** — section `h-[300vh]`, inner `sticky top-0 h-[100svh]`; `useScroll` progress → active step `floor(p*3)`; vertical beam height bound to progress; visual cross-fades with blur. Add `pt-16 md:pt-0` so the fixed nav never covers the stage on phones.

**Count-up** — `animate(0, v, {onUpdate})` when `useInView` once; `tabular-nums`; suffix at 0.55em.

**Grain** — fixed `::after` with an SVG `feTurbulence` data-URI at 5% opacity, stepped jitter animation.

## Direction swaps (same bones, different skin)

- **A Dark Precision** — replace shader with a faint receding grid + a single rim-lit product screenshot that flattens from `rotateX(18deg)` on scroll; accent `#8FA4FF`; spotlight colour → white at 6%.
- **B Warm Editorial** — light tokens, serif display, no grain on text areas; hero card = painted illustration (generate with Codex) with inset light UI; reveal paragraphs gray→ink with scroll; no glass.
- **D Industrial** — light base, visible 12-col hairline grid and crosshair marks, dot-matrix font (Google `Doto`), hero dial = SVG ticks rotated with a red dotted scan line, split-flap stats, charcoal/light alternating bento.
