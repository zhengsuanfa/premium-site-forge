#!/usr/bin/env python3
"""Turn a render on pure black into a transparent WebP (luminance key).

    python3 scripts/luma_key.py in.png out.webp [--size 760] [--black 6]

Why: `mix-blend-mode: screen` breaks as soon as any ancestor has `filter`,
`opacity < 1` + isolation, or a composited transform (very common with
motion/Framer reveal animations) and the black square shows. Baking the key
into the alpha channel works everywhere.

Math: alpha = max(r, g, b); rgb = rgb / alpha  (un-premultiply), so the image
composites over any dark background exactly like `screen` over black would.
Only needs Pillow.
"""
import argparse

from PIL import Image


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("dst")
    ap.add_argument("--size", type=int, default=760, help="output edge length in px")
    ap.add_argument("--black", type=int, default=6, help="black point; pixels at/below become fully transparent")
    a = ap.parse_args()

    im = Image.open(a.src).convert("RGB")
    if a.size:
        im.thumbnail((a.size, a.size), Image.LANCZOS)
    bp = a.black
    out = []
    for r, g, b in im.getdata():
        r, g, b = max(0, r - bp), max(0, g - bp), max(0, b - bp)
        m = max(r, g, b)
        if m == 0:
            out.append((0, 0, 0, 0))
            continue
        s = 255.0 / m
        out.append((min(255, int(r * s)), min(255, int(g * s)), min(255, int(b * s)), min(255, int(m * 255 / (255 - bp)))))
    res = Image.new("RGBA", im.size)
    res.putdata(out)
    res.save(a.dst, "WEBP", quality=88, method=6)
    print(f"✓ {a.dst} {res.size[0]}x{res.size[1]}")


if __name__ == "__main__":
    main()
