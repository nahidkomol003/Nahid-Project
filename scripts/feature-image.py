#!/usr/bin/env python3
"""
Blog feature images in Nahid's own thumbnail style.

The look is taken from his YouTube thumbnails, which are the most consistent
visual thing he has: near-black navy ground, a small accent chip naming the
topic, an oversized Archivo Black headline with one line in the accent colour,
a thin rule and his byline along the bottom, and his cut-out figure on the
right.

The figure is lifted from one of his own published thumbnails rather than
masked out of a photo, so it is already cleanly separated and already lit the
way the rest of his channel is. Its left edge is feathered so it sits on this
canvas instead of looking pasted on.

Usage:
    python3 scripts/feature-image.py <out.jpg> "CHIP" "Line one" "Line two" \
        "accent line" "subline"
"""

import os
import sys

from PIL import Image, ImageDraw, ImageFont

W, H = 1366, 768
INK = (11, 17, 28)          # near-black navy ground
ACCENT = (190, 242, 59)     # the lime his thumbnails use for the key number
WHITE = (255, 255, 255)
GREY = (150, 162, 180)

HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = os.path.join(HERE, "assets", "fonts")
# Lifted from the right-hand strip of his own Novamira thumbnail, left edge
# already feathered to transparency. Checked in so this runs offline.
FIGURE = os.path.join(HERE, "assets", "nk-figure.png")


def font(name, size):
    return ImageFont.truetype(f"{FONTS}/{name}", size)


def figure():
    """His cut-out, scaled to the canvas height."""
    strip = Image.open(FIGURE).convert("RGBA")
    scale = H / strip.height
    return strip.resize((int(strip.width * scale), H), Image.LANCZOS)


def main():
    out, chip, line1, line2, accent_line, subline = sys.argv[1:7]

    img = Image.new("RGB", (W, H), INK)
    draw = ImageDraw.Draw(img)

    # A faint warm pool behind where he stands, as in his thumbnails.
    glow = Image.new("RGB", (W, H), INK)
    gd = ImageDraw.Draw(glow)
    for r in range(420, 0, -6):
        t = 1 - r / 420
        gd.ellipse(
            [W - 430 - r, H // 2 - r, W - 430 + r, H // 2 + r],
            fill=(
                int(INK[0] + 26 * t),
                int(INK[1] + 22 * t),
                int(INK[2] + 10 * t),
            ),
        )
    img = Image.blend(img, glow, 0.9)
    draw = ImageDraw.Draw(img)

    fig = figure()
    img.paste(fig, (W - fig.width + 40, 0), fig)
    draw = ImageDraw.Draw(img)

    x = 72

    # Topic chip.
    f_chip = font("ArchivoBlack.ttf", 23)
    tw = draw.textlength(chip.upper(), font=f_chip)
    draw.rounded_rectangle([x, 70, x + tw + 44, 70 + 46], radius=23, fill=ACCENT)
    draw.text((x + 22, 70 + 23), chip.upper(), font=f_chip, fill=INK, anchor="lm")

    # Headline. Two white lines, then one in the accent colour.
    f_head = font("ArchivoBlack.ttf", 76)
    y = 168
    for line in (line1, line2):
        if line:
            draw.text((x, y), line.upper(), font=f_head, fill=WHITE)
            y += 88
    if accent_line:
        draw.text((x, y), accent_line.upper(), font=f_head, fill=ACCENT)
        y += 88

    # Subline.
    if subline:
        draw.text((x, y + 14), subline, font=font("Archivo.ttf", 29), fill=GREY)

    # Byline rule.
    draw.rectangle([x, H - 104, x + 64, H - 98], fill=ACCENT)
    draw.text(
        (x, H - 72),
        "NAHID KOMOL   |   nahidkomol.com",
        font=font("Archivo.ttf", 25),
        fill=(205, 214, 228),
    )

    img.save(out, quality=90, optimize=True)
    print(f"wrote {out} {img.size}")


if __name__ == "__main__":
    main()
