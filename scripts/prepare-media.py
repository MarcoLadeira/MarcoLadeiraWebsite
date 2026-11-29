#!/usr/bin/env python3
"""Convert real project captures into responsive, content-hashed WebP files + a size manifest.

Sources are local captures (see docs/HANDOFF.md, "Media") and local clones of the project
repositories. Run from the repo root:  python3 scripts/prepare-media.py
Output: assets/img/<group>/<name>-<width>-<hash>.webp and src/data/media.json

Every source is an authentic capture of the real software (or a real photograph). Nothing is
generated, retouched or composited here: images are only resized and re-encoded.
"""
import hashlib, json, os, sys
from PIL import Image

HOME = os.environ.get("SOURCES_HOME", "/home/claude")
CAP = f"{HOME}/work/media"          # captures made for the 2026-11 reconstruction
STP = f"{HOME}/marcoladeira/savetheplanet/docs/screenshots"
PHOTO = f"{HOME}/work/phase2"        # portrait + hackathon photo (from Phase 2 history; see CONTENT-FACT-CHECK #40, #42)

# key: (source path, target widths)
DESK = [720, 1200, 1800, 2400]
SOURCES = {
    "vesta/running": (f"{CAP}/vesta/running.png", DESK),
    "vesta/models": (f"{CAP}/vesta/models.png", DESK),
    "vesta/finished": (f"{CAP}/vesta/finished.png", DESK),
    "vesta/usage": (f"{CAP}/vesta/settings-usage.png", DESK),
    "vesta/safety": (f"{CAP}/vesta/settings-safety.png", DESK),
    "oddlings/today": (f"{CAP}/odd/today-desktop.png", DESK),
    "oddlings/meet": (f"{CAP}/odd/meet-desktop.png", DESK),
    "oddlings/run-phone": (f"{CAP}/odd/run-phone.png", [390, 780, 1170]),
    "oddlings/poster": (f"{CAP}/odd/video/poster.png", [1280]),
    "savetheplanet/forecast": (f"{STP}/forecast-after-daily.png", [720, 1080, 1440]),
    "savetheplanet/charging": (f"{STP}/charging-after.png", [720, 1080, 1440]),
    "savetheplanet/impact": (f"{STP}/impact/impact-desktop.png", [720, 1080, 1440]),
    "savetheplanet/team": (f"{PHOTO}/hackathon-team.png", [480]),
    "marco/portrait": (f"{PHOTO}/marco-ladeira.png", [460]),
}


def main():
    root = os.getcwd()
    manifest = {}
    for key, (src, widths) in SOURCES.items():
        if not os.path.exists(src):
            print("missing", src, file=sys.stderr)
            sys.exit(1)
        im = Image.open(src).convert("RGB")
        w, h = im.size
        group, name = key.split("/")
        out_dir = os.path.join(root, "assets/img", group)
        os.makedirs(out_dir, exist_ok=True)
        variants = []
        for tw in sorted({min(x, w) for x in widths}):
            th = round(h * tw / w)
            img = im if tw == w else im.resize((tw, th), Image.LANCZOS)
            from io import BytesIO
            buf = BytesIO()
            img.save(buf, "WEBP", quality=80, method=6)
            data = buf.getvalue()
            digest = hashlib.sha256(data).hexdigest()[:10]
            fn = f"{name}-{tw}-{digest}.webp"
            with open(os.path.join(out_dir, fn), "wb") as f:
                f.write(data)
            variants.append({"w": tw, "h": th, "src": f"assets/img/{group}/{fn}"})
        manifest[key] = {"w": w, "h": h, "variants": variants}
        print(key, w, h, [v["w"] for v in variants])
    with open(os.path.join(root, "src/data/media.json"), "w") as f:
        json.dump(manifest, f, indent=1)
        f.write("\n")


if __name__ == "__main__":
    main()
