"""
Put the REAL Solene mark on the bottle.

Image models cannot render a brand's lettering. Asked for a Solene bottle they
produced "NATURE'S ESSENCE / DAILY WELLNESS CAPSULES" and "PREMIUM HERBAL
SUPPLEMENTS" — plausible-looking supplement branding that is not this brand.
That single failure is most of what made the first render read as stock.

So the bottle is now rendered with a deliberately BLANK label (see
site.config.mjs render.images[0]) and the real identity is composited on here,
where it is vector-sharp and exactly the mark used in the site header: the
Solene seal (an off-centre dot inside a ruled circle — the calibration mark),
the wordmark, a hairline rule, and the product line.

Usage:  python3 custom/brand_bottle.py            # brands work/<slug>/g1.jpg in place
        python3 custom/brand_bottle.py --preview  # writes g1-branded-preview.jpg instead

Run AFTER `node render.mjs`, and BEFORE (or after) grade.py — order does not
matter, the grade is gentle enough not to hurt the overlay.

If the label lands in the wrong place, tune LABEL below: it is expressed as
fractions of the image (left, top, right, bottom) so it survives any render
size. Run with --preview and a red guide box is drawn so you can see the fit.
"""
import os, re, sys, math
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
KIT = os.path.join(HERE, '..')

GOLD = (202, 138, 4)
INK = (28, 25, 23)

# Where the blank label sits on the generated bottle, as fractions of the
# image. Tuned for the vertical (3:4) bottle render the config asks for.
LABEL = (0.20, 0.42, 0.80, 0.74)

WORDMARK = 'SOLENE'
PRODUCT = 'MAGNESIUM BISGLYCINAT'
DOSE = '320 mg'


def _slug():
    cfg = open(os.path.join(KIT, 'site.config.mjs'), encoding='utf-8').read()
    m = re.search(r"slug:\s*'([^']+)'", cfg)
    return m.group(1) if m else 'solene'


def _font(size, bold=False):
    """Best available serif; falls back through common Linux/macOS/Windows paths."""
    candidates = [
        '/usr/share/fonts/truetype/dejavu/DejaVuSerif%s.ttf' % ('-Bold' if bold else ''),
        '/usr/share/fonts/truetype/liberation/LiberationSerif-%s.ttf' % ('Bold' if bold else 'Regular'),
        '/System/Library/Fonts/Supplemental/Times New Roman%s.ttf' % (' Bold' if bold else ''),
        'C:\\Windows\\Fonts\\times%s.ttf' % ('bd' if bold else ''),
    ]
    for c in candidates:
        if os.path.exists(c):
            try:
                return ImageFont.truetype(c, size)
            except Exception:
                pass
    return ImageFont.load_default()


def draw_seal(d: ImageDraw.ImageDraw, cx, cy, r, color=GOLD, width=1):
    """The Solene calibration mark, matching the header SVG exactly.

    Source viewBox is 40x40: circle r=18, a full horizontal rule, three short
    verticals at x=14/20/26, and a filled dot at x=26 (deliberately off-centre —
    that asymmetry IS the mark, so it is reproduced rather than approximated).
    """
    s = r / 18.0  # scale factor from the SVG's r=18 circle

    def P(x, y):
        return (cx + (x - 20) * s, cy + (y - 20) * s)

    d.ellipse([P(2, 2), P(38, 38)], outline=color, width=max(1, int(round(1.1 * s))))
    lw = max(1, int(round(1.0 * s)))
    d.line([P(9, 20), P(31, 20)], fill=color, width=lw)
    for x in (14, 20, 26):
        d.line([P(x, 16.5), P(x, 23.5)], fill=color, width=lw)
    dr = 3 * s
    ddx, ddy = P(26, 20)
    d.ellipse([ddx - dr, ddy - dr, ddx + dr, ddy + dr], fill=color)


def brand(im: Image.Image, preview=False) -> Image.Image:
    im = im.convert('RGB')
    W, H = im.size
    d = ImageDraw.Draw(im)

    x0, y0, x1, y1 = (LABEL[0] * W, LABEL[1] * H, LABEL[2] * W, LABEL[3] * H)
    lw_, lh_ = x1 - x0, y1 - y0
    cx = (x0 + x1) / 2

    if preview:
        d.rectangle([x0, y0, x1, y1], outline=(255, 0, 0), width=2)

    # inner gold keyline, inset from the label edge
    inset = lw_ * 0.055
    d.rectangle([x0 + inset, y0 + inset, x1 - inset, y1 - inset],
                outline=GOLD, width=max(1, int(lw_ * 0.004)))

    # seal, upper third
    seal_r = lh_ * 0.115
    seal_cy = y0 + lh_ * 0.26
    draw_seal(d, cx, seal_cy, seal_r)

    # wordmark
    f_wm = _font(int(lh_ * 0.20))
    tw = d.textlength(WORDMARK, font=f_wm)
    # letterspacing by hand: PIL has no tracking, so draw glyph by glyph
    track = lh_ * 0.022
    total = tw + track * (len(WORDMARK) - 1)
    tx = cx - total / 2
    ty = y0 + lh_ * 0.44
    for ch in WORDMARK:
        d.text((tx, ty), ch, font=f_wm, fill=INK)
        tx += d.textlength(ch, font=f_wm) + track

    # hairline rule
    rule_y = y0 + lh_ * 0.70
    rule_w = lw_ * 0.16
    d.line([cx - rule_w / 2, rule_y, cx + rule_w / 2, rule_y],
           fill=GOLD, width=max(1, int(lh_ * 0.008)))

    # Product line. Shrink to fit inside the keyline rather than overflowing:
    # product names vary a lot in length across the seven formulas, and at a
    # fixed size the longer ones ran straight through the gold border.
    max_w = lw_ - inset * 2 - lw_ * 0.10
    size = int(lh_ * 0.072)
    while size > 8:
        f_p = _font(size)
        ptrack = size * 0.14
        ptotal = d.textlength(PRODUCT, font=f_p) + ptrack * (len(PRODUCT) - 1)
        if ptotal <= max_w:
            break
        size -= 1
    px = cx - ptotal / 2
    py = y0 + lh_ * 0.765
    for ch in PRODUCT:
        d.text((px, py), ch, font=f_p, fill=(60, 55, 52))
        px += d.textlength(ch, font=f_p) + ptrack

    # Dose sits below the product line but still clear of the bottom keyline.
    f_d = _font(int(lh_ * 0.062))
    dw = d.textlength(DOSE, font=f_d)
    d.text((cx - dw / 2, y0 + lh_ * 0.848), DOSE, font=f_d, fill=(138, 98, 6))

    return im


def main():
    slug = _slug()
    src = os.path.join(KIT, 'work', slug, 'g1.jpg')
    if not os.path.exists(src):
        print('missing (run node render.mjs first):', src)
        sys.exit(1)

    preview = '--preview' in sys.argv
    out_im = brand(Image.open(src), preview=preview)
    dst = src.replace('g1.jpg', 'g1-branded-preview.jpg') if preview else src
    out_im.save(dst, quality=95)
    print(('preview ->' if preview else 'branded ->'), dst)


if __name__ == '__main__':
    main()
