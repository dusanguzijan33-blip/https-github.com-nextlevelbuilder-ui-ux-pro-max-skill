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

The label layout follows SOLENE-DESIGN-SYSTEM.md exactly, top to bottom:

    1. seal mark (gold, the exact SVG from the code)
    2. two small pill badges, thin gold outline and no fill, carrying the key
       facts a buyer scans for in a second: ingredient and capsule count
    3. SOLENE wordmark
    4. thin gold rule
    5. full formula name
    6. dose and %NRV

Per the design system, numbers never sit in the display serif — the badges,
the dose and the %NRV are all monospace, the wordmark and formula name are
not. The pill shape is allowed here and only here: as a bordered badge on the
label. It is explicitly banned as a filled tab button elsewhere in the UI.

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

# straight from SOLENE-DESIGN-SYSTEM.md
GOLD = (202, 138, 4)          # #CA8A04
INK = (28, 25, 23)            # #1C1917
TEXT_DARK = (12, 10, 9)       # #0C0A09
TAUPE = (120, 113, 108)       # #78716C

# Where the blank label sits on the generated bottle, as fractions of the
# image. Tuned for the vertical (3:4) bottle render the config asks for.
LABEL = (0.20, 0.42, 0.80, 0.74)

WORDMARK = 'SOLENE'
BADGE_L = 'MAGNESIUM'
BADGE_R = '60 KAPSELN'
PRODUCT = 'Magnesium Bisglycinat'
DOSE = '320 mg · 85% NRV'


def _slug():
    cfg = open(os.path.join(KIT, 'site.config.mjs'), encoding='utf-8').read()
    m = re.search(r"slug:\s*'([^']+)'", cfg)
    return m.group(1) if m else 'solene'


def _font(size, italic=False, mono=False):
    """Closest local stand-in for the design system's type roles.

    The real faces (Bodoni Moda, Newsreader, IBM Plex Mono) are webfonts and
    are not installed on a typical machine, so this falls back through the
    serif / mono families that ship with Linux, macOS and Windows. The role
    split still holds: serif for the wordmark and formula name, monospace for
    every number, which is the rule that actually matters.
    """
    if mono:
        candidates = [
            '/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf',
            '/usr/share/fonts/truetype/liberation/LiberationMono-Regular.ttf',
            '/System/Library/Fonts/Menlo.ttc',
            'C:\\Windows\\Fonts\\consola.ttf',
        ]
    elif italic:
        candidates = [
            '/usr/share/fonts/truetype/dejavu/DejaVuSerif-Italic.ttf',
            '/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf',
            '/System/Library/Fonts/Supplemental/Times New Roman Italic.ttf',
            'C:\\Windows\\Fonts\\timesi.ttf',
        ]
    else:
        candidates = [
            '/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf',
            '/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf',
            '/System/Library/Fonts/Supplemental/Times New Roman.ttf',
            'C:\\Windows\\Fonts\\times.ttf',
        ]
    for c in candidates:
        if os.path.exists(c):
            try:
                return ImageFont.truetype(c, size)
            except Exception:
                pass
    return ImageFont.load_default()


def _tracked(d, text, font, cx, y, fill, track):
    """Draw centred text with letterspacing. PIL has no tracking of its own."""
    total = d.textlength(text, font=font) + track * (len(text) - 1)
    x = cx - total / 2
    for ch in text:
        d.text((x, y), ch, font=font, fill=fill)
        x += d.textlength(ch, font=font) + track
    return total


def _pill(d, cx, cy, text, font, track, pad_x, pad_y):
    """A bordered badge: thin gold outline, no fill. Returns its width."""
    tw = d.textlength(text, font=font) + track * (len(text) - 1)
    th = font.size
    x0, y0 = cx - tw / 2 - pad_x, cy - th / 2 - pad_y
    x1, y1 = cx + tw / 2 + pad_x, cy + th / 2 + pad_y
    d.rounded_rectangle([x0, y0, x1, y1], radius=(y1 - y0) / 2,
                        outline=GOLD, width=max(1, int(th * 0.06)))
    _tracked(d, text, font, cx, cy - th * 0.62, TAUPE, track)
    return x1 - x0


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

    # 1. seal
    draw_seal(d, cx, y0 + lh_ * 0.155, lh_ * 0.085)

    # 2. the two fact badges, side by side. Monospace, per the design system:
    #    anything a buyer reads as data never sits in the display serif.
    f_b = _font(int(lh_ * 0.048), mono=True)
    btrack = f_b.size * 0.10
    pad_x, pad_y = lh_ * 0.030, lh_ * 0.022
    w_l = d.textlength(BADGE_L, font=f_b) + btrack * (len(BADGE_L) - 1) + pad_x * 2
    w_r = d.textlength(BADGE_R, font=f_b) + btrack * (len(BADGE_R) - 1) + pad_x * 2
    gap = lh_ * 0.035
    badge_cy = y0 + lh_ * 0.315
    left_cx = cx - (w_l + w_r + gap) / 2 + w_l / 2
    _pill(d, left_cx, badge_cy, BADGE_L, f_b, btrack, pad_x, pad_y)
    _pill(d, left_cx + w_l / 2 + gap + w_r / 2, badge_cy, BADGE_R, f_b, btrack, pad_x, pad_y)

    # 3. wordmark
    f_wm = _font(int(lh_ * 0.165), italic=True)
    _tracked(d, WORDMARK, f_wm, cx, y0 + lh_ * 0.415, INK, lh_ * 0.020)

    # 4. hairline rule
    rule_y = y0 + lh_ * 0.645
    rule_w = lw_ * 0.16
    d.line([cx - rule_w / 2, rule_y, cx + rule_w / 2, rule_y],
           fill=GOLD, width=max(1, int(lh_ * 0.007)))

    # 5. Formula name. Shrinks to fit inside the keyline rather than
    #    overflowing: names vary a lot across the seven formulas, and at a
    #    fixed size the longer ones ran straight through the gold border.
    max_w = lw_ - inset * 2 - lw_ * 0.10
    size = int(lh_ * 0.075)
    while size > 8:
        f_p = _font(size)
        ptrack = size * 0.05
        ptotal = d.textlength(PRODUCT, font=f_p) + ptrack * (len(PRODUCT) - 1)
        if ptotal <= max_w:
            break
        size -= 1
    _tracked(d, PRODUCT, f_p, cx, y0 + lh_ * 0.700, TEXT_DARK, ptrack)

    # 6. dose and %NRV, monospace, clear of the bottom keyline
    size = int(lh_ * 0.055)
    while size > 7:
        f_d = _font(size, mono=True)
        dtrack = size * 0.06
        dtotal = d.textlength(DOSE, font=f_d) + dtrack * (len(DOSE) - 1)
        if dtotal <= max_w:
            break
        size -= 1
    _tracked(d, DOSE, f_d, cx, y0 + lh_ * 0.830, (138, 98, 6), dtrack)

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
