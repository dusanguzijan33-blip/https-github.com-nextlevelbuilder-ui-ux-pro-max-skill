"""
Custom no-fal-key render path for Solene — the middle band video.

Renders a seamless 6s breathing-zoom loop on the real bottle photo (frame 0
== frame N so it loops with no visible cut), then encodes it as H.264/mp4 for
the <video> element the spine template expects at assets/sec/hero.mp4.

Encoding note: use `-profile:v main -colorspace bt709 -color_primaries bt709
-color_trc bt709` explicitly. An earlier default-settings encode played fine
in ffmpeg/ffprobe but failed to decode in a codec-stripped open-source
Chromium build (DEMUXER_ERROR_NO_SUPPORTED_STREAMS) during local QA — real
browsers (Chrome, Safari, Firefox, Edge) all ship licensed H.264 decoders and
are unaffected, but there's no reason not to encode conservatively.

Usage:  python3 gen_middle_video.py
Requires: ffmpeg on PATH.
Output: ../dist/<slug>/assets/sec/hero.mp4
"""
from PIL import Image
import math, os, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', 'raw', 'bottle.png')
SLUG = sys.argv[1] if len(sys.argv) > 1 else 'solene'
OUT_DIR = os.path.join(HERE, '..', 'dist', SLUG, 'assets', 'sec')
os.makedirs(OUT_DIR, exist_ok=True)

im = Image.open(SRC).convert('RGB')
sw, sh = im.size

OUT_W, OUT_H = 1600, 900
N = 150  # 6s @ 25fps
focus_x, focus_y = 0.495 * sw, 0.58 * sh

with tempfile.TemporaryDirectory() as tmp:
    for i in range(N):
        t = i / N  # NOT inclusive of 1.0 -> frame 0 and frame N are one step apart, loops clean
        e = 0.5 - 0.5 * math.cos(2 * math.pi * t)
        zoom = 1.0 + 0.12 * e  # gentle breathing zoom on the label

        crop_h = sh / zoom
        crop_w = crop_h * (OUT_W / OUT_H)
        if crop_w > sw:
            crop_w = sw
            crop_h = crop_w * (OUT_H / OUT_W)

        cx = sw / 2 + (focus_x - sw / 2) * e * 0.6
        cy = sh / 2 + (focus_y - sh / 2) * e * 0.6
        x0 = max(0, min(sw - crop_w, cx - crop_w / 2))
        y0 = max(0, min(sh - crop_h, cy - crop_h / 2))

        frame = im.crop((x0, y0, x0 + crop_w, y0 + crop_h)).resize((OUT_W, OUT_H), Image.LANCZOS)
        frame.save(f'{tmp}/f{i:04d}.jpg', quality=90)

    out_path = f'{OUT_DIR}/hero.mp4'
    subprocess.run([
        'ffmpeg', '-y', '-loglevel', 'error', '-framerate', '25', '-i', f'{tmp}/f%04d.jpg',
        '-c:v', 'libx264', '-profile:v', 'main', '-level', '4.0', '-pix_fmt', 'yuv420p',
        '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
        '-crf', '18', '-bf', '0', '-g', '25', '-movflags', '+faststart',
        out_path,
    ], check=True)

print(f'wrote {out_path}')
