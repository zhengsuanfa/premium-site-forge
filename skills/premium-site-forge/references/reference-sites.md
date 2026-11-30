# Reference sites & research brief

## Research brief (paste into the research subagent)

> Goal: concrete reference cases for a premium, high-texture (有质感) {INDUSTRY} website. I will turn your findings into 4 distinct visual directions and render mockups, so I need specific, visual, describable details — not generic advice.
>
> Sources (WebFetch/WebSearch; if a site blocks fetching, move on):
> 1. Motion Sites (motionsites.ai) — tech/AI examples · 2. Godly (godly.website → recent.design) · 3. Awwwards Site of the Day, recent tech/AI/SaaS winners · 4. Aceternity UI hero/background components · 5. React Bits text & backgrounds · 6. Magic UI, Uiverse, Anime.js (its own site), 21st.dev · 7. Benchmarks: linear.app, vercel.com, stripe.com, raycast.com, resend.com, cursor.com, anthropic.com, nothing.tech, teenage.engineering
>
> Deliver ≤ 900 words: (a) 10–14 cases: name + URL + 1–2 lines of the exact visual signature (hex, type, hero, motion, grid, borders/glass/noise); (b) best concrete components (library + name) for hero background, headline animation, bento, logo marquee, CTA button, scroll storytelling; (c) 4 clearly distinct directions, each with palette hex, Google Fonts, hero described as a picture, signature motion, and which cases/components it draws from. Mark what you saw vs inferred. Do not write code.

## Curated cases (verified Nov 2026)

| Site | Signature worth borrowing |
|---|---|
| **Linear** linear.app | `#08090a` bg, Inter Variable, huge left-aligned white headline + gray subline, dark product UI with hairline borders right under it, slow fade-in; two-tone manifesto paragraph |
| **Vercel** vercel.com | light `#fafafa`, Geist, giant solid black triangle, black pill CTA + ghost pill, grayscale logo strip |
| **Raycast** raycast.com | near-black, glossy red/pink diagonal **glass slats** behind a centered headline, floating glass pill nav, `#ff6363` |
| **Resend** resend.com | pure `#000`, light serif headline beside a lit glossy black 3D cube, faint light streaks |
| **Cursor** cursor.com | warm paper `#f7f7f4`, app screenshot inside a beige panel over painterly waves, ochre `#c08532` |
| **Anthropic** anthropic.com | cream bg, `#141413` ink, sentence switches sans→serif mid-line, full-width painted illustration card |
| **Stripe** stripe.com | heavy two-tone headline, orange-magenta-violet gradient ribbon bleeding off top-right |
| **Anime.js** animejs.com | charcoal `#252423`, instrument-like dial with ticks + red dotted scan line, mono readout labels |
| **Teenage Engineering** | black, ultra-thin tiny nav, one dramatically lit hardware photo, red LED digits |
| **Nothing** nothing.tech | `#f4f4f4`, dot-matrix type (ndot), full-bleed photography |
| **ZIRKA** zrk.technology (SOTD) | `#FC4F00` on black, Blender 3D drone, micro-interactions |
| **Cyera** by Active Theory (SOTD) | WebGL spaceship/planet story, `#441363` / `#6D2D93` |
| **Grail** grail-app.com (SOTD) | `#182124` / `#f2f0f0`, scroll-driven 3D story with Matter.js physics |

## Component map

- **Hero background** — React Bits: Silk, Aurora, Light Rays, Liquid Chrome, Iridescence, Color Bends, Prism, Grid Scan · Aceternity: Background Beams, Spotlight, Aurora Background, Lamp · Magic UI: Flickering Grid, Retro Grid
- **Headline** — React Bits: Split Text, Blur Text, Shiny Text, Decrypted Text, Scroll Reveal · Aceternity: Text Generate, Flip Words · Magic UI: Text Animate, Aurora Text
- **Bento** — React Bits: Magic Bento, Spotlight Card · Aceternity: Bento Grid, Glowing Effect · Magic UI: Magic Card, Border Beam
- **Logos** — React Bits: Logo Loop · Aceternity: Infinite Moving Cards
- **CTA** — Magic UI: Shimmer Button, Shine Border · Aceternity: Moving Border · React Bits: Star Border
- **Scroll story** — Aceternity: Sticky Scroll Reveal, Tracing Beam, Container Scroll · React Bits: Scroll Stack · Anime.js SVG line drawing

The template re-implements the key ideas (silk shader, blur text, shiny text, spotlight card, shimmer button, logo loop, tracing beam) dependency-free, so nothing needs to be pulled from a registry.
