# Custom asset pipeline

Two extra steps that run between the kit's `render.mjs` and `build.sh`. Both
exist because of specific failures in the first real fal render, documented in
`../site.config.mjs`.

## The problem they solve

The first render came back looking like generic AI stock, for three reasons:

1. **Invented brand names.** Asked for a Solene bottle, the image model wrote
   "NATURE'S ESSENCE / DAILY WELLNESS CAPSULES" and "PREMIUM HERBAL
   SUPPLEMENTS" on the labels. Image models cannot render a real brand's
   lettering.
2. **Five different shoots.** Each asset came back in its own lighting on its
   own backdrop, so together they read as unrelated stock photos.
3. **Object drift in the hero.** The capsule went grey → black, changed
   material, and briefly duplicated into two capsules mid-clip.

(3) is addressed in the prompts. (1) and (2) are addressed here.

## Order

```bash
cd site-kit
node render.mjs                      # fal: 2 videos + 3 images
python3 custom/brand_bottle.py       # real Solene mark onto the blank label
python3 custom/grade.py              # one grade across all three stills
bash build.sh                        # assemble the site
```

`brand_bottle.py` and `grade.py` are order-independent; the grade is gentle
enough not to damage the overlay.

Both need Pillow and NumPy:

```bash
pip install pillow numpy
```

## brand_bottle.py

The bottle is now rendered with a **blank** label on purpose. This script
composites the real identity onto it: the Solene seal (the off-centre dot in a
ruled circle — the asymmetry is the mark, so it is reproduced from the header
SVG rather than approximated), the wordmark, a hairline rule, the product line
and the dose.

The label position is `LABEL` at the top of the file, expressed as fractions
of the image so it survives any render size. If the overlay lands off the
label:

```bash
python3 custom/brand_bottle.py --preview
```

writes `work/<slug>/g1-branded-preview.jpg` with a red guide box, without
touching `g1.jpg`. Adjust `LABEL`, re-run, repeat.

The product line auto-shrinks to fit inside the gold keyline, so longer names
across the seven formulas do not overflow it.

## grade.py

Pushes all three stills through one grade: same black point, same warm cast,
same contrast curve, same vignette. Deliberately gentle — the goal is that the
set reads as one shoot, not a look.

Notable detail: the top percentile is anchored at 0.94 rather than pure white,
and the warm pass is scaled by remaining headroom. Without both, bright
product highlights clipped to 255 and lost all detail.

Writes `work/<slug>/contact-sheet.jpg` so the three can be judged side by
side, which is the only way to actually see whether they cohere.

```bash
python3 custom/grade.py --check   # contact sheet only, no files modified
```

## Fallback: no fal key

`gen_hero_frames.py` and `gen_middle_video.py` build the hero scrub sequence
and middle loop as Ken Burns pushes over the stills in `../raw/`, with no API
calls. Lower ceiling (camera move over a fixed image, not a real state
change), but free and completely predictable.

```bash
node stamp.mjs
python3 custom/gen_hero_frames.py <slug>
python3 custom/gen_middle_video.py <slug>
```
