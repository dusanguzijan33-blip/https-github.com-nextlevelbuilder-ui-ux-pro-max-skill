"""
One grade for every asset.

The first fal render came back as five images in five different lightings on
three different backdrops. Individually each was fine; together they read as
unrelated stock photos, which is most of what made the page feel like AI slop.

This pushes every rendered still through the same grade so they read as one
shoot: same black point, same warm cast, same vignette, same contrast curve.
It is deliberately gentle. The goal is cohesion, not a look.

Usage:  python3 custom/grade.py            # grades work/<slug>/g1..g3.jpg in place
        python3 custom/grade.py --check    # writes a side-by-side contact sheet only

Run it AFTER `node render.mjs` and BEFORE `build.sh`.
"""
import os, sys, json
import numpy as np
from PIL import Image, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
KIT = os.path.join(HERE, '..')

# Solene ground truth, straight from site.config.mjs.
INK = np.array([28, 25, 23], dtype=np.float32)      # near-black warm
GOLD = np.array([202, 138, 4], dtype=np.float32)    # the one accent


def _slug():
    cfg = open(os.path.join(KIT, 'site.config.mjs'), encoding='utf-8').read()
    import re
    m = re.search(r"slug:\s*'([^']+)'", cfg)
    return m.group(1) if m else 'solene'


def grade(im: Image.Image) -> Image.Image:
    arr = np.asarray(im.convert('RGB')).astype(np.float32) / 255.0
    h, w = arr.shape[:2]

    # 1. Normalise exposure. Different renders come back at different overall
    #    brightness; anchor each one to the same low/high percentile so the
    #    blacks sit at the same depth across the set.
    #    Normalise to 0.94 rather than 1.0: the later contrast curve and warm
    #    pass both add gain, and anchoring the top percentile at pure white
    #    made bright product highlights clip to 255 and lose all detail.
    lo = np.percentile(arr, 1.0)
    hi = np.percentile(arr, 99.0)
    if hi - lo > 1e-4:
        arr = (arr - lo) / (hi - lo) * 0.94
    arr = np.clip(arr, 0.0, 1.0)

    # 2. Lift the floor to Solene's ink rather than pure black, so the imagery
    #    sits on the same ground as the page background instead of punching a
    #    hole in it. (Also honours the no-#000 design law.)
    floor = INK / 255.0
    arr = floor[None, None, :] + arr * (1.0 - floor[None, None, :])

    # 3. Gentle S-curve for contrast. Keeps midtones, deepens shadows.
    arr = np.clip(arr, 0.0, 1.0)
    arr = arr * arr * (3.0 - 2.0 * arr) * 0.35 + arr * 0.65

    # 4. Warm the highlights toward the gold accent, cool nothing. This is what
    #    makes separate renders feel lit by the same lamp.
    #    Scaled by the headroom left above each pixel so warming can tint a
    #    highlight but can never push it past white into a clipped blob.
    lum = arr.mean(axis=2, keepdims=True)
    warm = GOLD / 255.0
    tint = (warm[None, None, :] - 0.5) * (lum ** 2) * 0.10
    arr = arr + np.where(tint > 0, tint * (1.0 - arr), tint)

    # 5. Vignette. Pulls the eye to the product and softens backdrop seams
    #    where the generated sweep does not fall off evenly on its own.
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    r = np.sqrt(((xx - w / 2) / (w * 0.72)) ** 2 + ((yy - h / 2) / (h * 0.72)) ** 2)
    vig = np.clip(1.0 - 0.34 * np.clip(r - 0.35, 0, None) ** 1.5, 0.0, 1.0)
    arr = arr * vig[..., None]

    arr = np.clip(arr, 0.0, 1.0)
    return Image.fromarray((arr * 255.0 + 0.5).astype(np.uint8))


def main():
    slug = _slug()
    work = os.path.join(KIT, 'work', slug)
    targets = [os.path.join(work, f'g{i}.jpg') for i in (1, 2, 3)]
    missing = [t for t in targets if not os.path.exists(t)]
    if missing:
        print('missing (run node render.mjs first):')
        for m in missing:
            print('  ', m)
        sys.exit(1)

    check = '--check' in sys.argv
    graded = []
    for t in targets:
        g = grade(Image.open(t))
        graded.append(g)
        if not check:
            g.save(t, quality=94)
            print('graded', os.path.basename(t))

    # contact sheet so the set can be eyeballed as a set, which is the whole point
    tw = 520
    thumbs = [g.resize((tw, int(g.height * tw / g.width)), Image.LANCZOS) for g in graded]
    sheet = Image.new('RGB', (tw * len(thumbs), max(t.height for t in thumbs)), tuple(INK.astype(int)))
    for i, t in enumerate(thumbs):
        sheet.paste(t, (i * tw, 0))
    out = os.path.join(work, 'contact-sheet.jpg')
    sheet.save(out, quality=90)
    print('contact sheet ->', out)


if __name__ == '__main__':
    main()
