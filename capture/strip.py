#!/usr/bin/env python3
"""Split a tall full-page screenshot into side-by-side columns so it can be viewed as one image.
Usage: strip.py in.png out.png [cols] [maxw]"""
import sys
from PIL import Image
src, dst = sys.argv[1], sys.argv[2]
cols = int(sys.argv[3]) if len(sys.argv) > 3 else 3
maxw = int(sys.argv[4]) if len(sys.argv) > 4 else 1800
im = Image.open(src).convert("RGB")
w, h = im.size
seg = -(-h // cols)
gap = 12
out = Image.new("RGB", (w * cols + gap * (cols - 1), seg), (255, 0, 255))
for i in range(cols):
    part = im.crop((0, i * seg, w, min(h, (i + 1) * seg)))
    out.paste(part, (i * (w + gap), 0))
scale = min(1, maxw / out.width)
if scale < 1:
    out = out.resize((int(out.width * scale), int(out.height * scale)), Image.LANCZOS)
out.save(dst)
print(dst, out.size)
