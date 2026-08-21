"""
Custom no-fal-key render path for Solene.

There's no fal.ai key for this build, and the stock packs (warm/cosmic/ember)
are generic mood loops, not this product. Instead of either, this renders the
120-frame hero scrub sequence as a slow cinematic push-in (Ken Burns) across
the brand's own real studio photo of the split capsule — real photography
driving real scroll-scrub motion, not a stock substitute.

Usage:  python3 gen_hero_frames.py
Output: ../dist/<slug>/assets/frames/{0001..0120}.jpg + manifest.json
        (run this AFTER `node stamp.mjs` has created dist/<slug>/, or create
        the dist/<slug>/assets/frames dir yourself first)
"""
from PIL import Image
import math, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', 'raw', 'capsule.png')
SLUG = sys.argv[1] if len(sys.argv) > 1 else 'solene'
OUT = os.path.join(HERE, '..', 'dist', SLUG, 'assets', 'frames')
os.makedirs(OUT, exist_ok=True)

im = Image.open(SRC).convert('RGB')
sw, sh = im.size

OUT_W, OUT_H = 1600, 1067  # matches the source's 3:2 aspect
N = 120

# push-in target: the point where the two powder streams meet
focus_x, focus_y = 0.50 * sw, 0.545 * sh

def ease_in_out(t):
    return 0.5 - 0.5 * math.cos(math.pi * t)

for i in range(N):
    t = i / (N - 1)
    e = ease_in_out(t)
    zoom = 1.0 + 0.55 * e  # 1.0 (full scene) -> 1.55 (pushed in on the powder)

    crop_w = sw / zoom
    crop_h = crop_w * (OUT_H / OUT_W)
    if crop_h > sh:
        crop_h = sh
        crop_w = crop_h * (OUT_W / OUT_H)

    cx = sw / 2 + (focus_x - sw / 2) * e
    cy = sh / 2 + (focus_y - sh / 2) * e
    x0 = max(0, min(sw - crop_w, cx - crop_w / 2))
    y0 = max(0, min(sh - crop_h, cy - crop_h / 2))

    frame = im.crop((x0, y0, x0 + crop_w, y0 + crop_h)).resize((OUT_W, OUT_H), Image.LANCZOS)
    frame.save(f'{OUT}/{i+1:04d}.jpg', quality=88)

with open(f'{OUT}/manifest.json', 'w') as f:
    json.dump({"count": N, "w": OUT_W, "h": OUT_H, "ext": "jpg"}, f)

print(f'wrote {N} frames -> {OUT}')
