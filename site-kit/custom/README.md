# Custom no-fal-key render path

This build has no fal.ai key. Rather than falling back to a generic stock
pack (liquid gold / nebula / lava — none of which are this product), the
2 videos + 3 images are all derived from Solene's own real studio photography
in `../raw/` (capsule.png, bottle.png), so the "photos are used properly"
this time: they drive the actual hero motion, not just a static thumbnail.

## Regenerating

```bash
cd site-kit
node stamp.mjs                              # creates dist/<slug>/ from site.config.mjs
python3 custom/gen_hero_frames.py <slug>     # 120-frame hero push-in -> dist/<slug>/assets/frames/
python3 custom/gen_middle_video.py <slug>    # 6s middle-band loop -> dist/<slug>/assets/sec/hero.mp4
```

Then the 3 static images (g1/g2/g3) — simple crops, no script needed:

- `g1.jpg`: `raw/bottle.png`, the amber-glass bottle variant already generated
  for the React build (`src/assets/solene-bottle-amber.jpg` in the repo root),
  full bottle, resized to 1000×1250.
- `g2.jpg`: `raw/capsule.png` cropped to box `(760, 60, 1330, 810)`, a macro
  of the cream capsule half + gold rim, resized to 1000×1250.
- `g3.jpg`: `raw/capsule.png` cropped to box `(150, 40, 1000, 760)`, a wider
  plate of the dark capsule half + powder, resized to 1600×1000.

Copy all three into `dist/<slug>/assets/` as `g1.jpg`, `g2.jpg`, `g3.jpg`.

## If a fal.ai key becomes available later

`site.config.mjs`'s `render` block already has prompts written to match this
same product (open capsule, powder pour, bottle with label) — point
`render.mjs` at it as normal and it replaces this custom path with true
bespoke Nano Banana / Seedance renders.
