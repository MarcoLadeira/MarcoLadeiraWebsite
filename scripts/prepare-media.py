#!/usr/bin/env python3
"""Convert real project captures into responsive, content-hashed WebP files + a size manifest.

Sources are local captures (see docs/HANDOFF.md, "Media") and local clones of the project
repositories. Run from the repo root:  python3 scripts/prepare-media.py
Output: assets/img/<group>/<name>-<width>-<hash>.webp and src/data/media.json

Every source is an authentic capture of the real software (or a real photograph). Nothing is
generated, retouched or composited here: images are only resized and re-encoded.
"""
import hashlib, json, os, re, sys
from PIL import Image

HOME = os.environ.get("SOURCES_HOME", "/home/claude")
CAP = f"{HOME}/work/media"          # captures made for the 2026-11 reconstruction
STP = f"{HOME}/marcoladeira/savetheplanet/docs/screenshots"
PHOTO = f"{HOME}/work/phase2"        # portrait + hackathon photo (from Phase 2 history; see CONTENT-FACT-CHECK #40, #42)

# key: (source path, target widths)
DESK = [720, 1200, 1800, 2400]
SOURCES = {
    "vesta/running": (f"{CAP}/vesta/running.png", [320, 720, 1200, 1800, 2400]),
    # Crops of the same captures, framed on their subject (see docs/HANDOFF.md, "Media").
    "vesta/models": (f"{CAP}/vesta/models-crop.png", [360, 707]),
    "vesta/finished": (f"{CAP}/vesta/finished-crop.png", [720, 1200, 1670]),
    "vesta/usage": (f"{CAP}/vesta/settings-usage-crop.png", [720, 1200, 1900]),
    "vesta/safety": (f"{CAP}/vesta/settings-safety-crop.png", [720, 1200, 1900]),
    "oddlings/today": (f"{CAP}/odd/today-desktop.png", DESK),
    "oddlings/run": (f"{CAP}/odd/run-desktop-0.png", [320] + DESK),
    "oddlings/today-phone": (f"{CAP}/odd/today-phone.png", [390, 780, 1170]),
    "oddlings/meet": (f"{CAP}/odd/meet-desktop.png", DESK),
    "oddlings/run-phone": (f"{CAP}/odd/run-phone.png", [390, 780, 1170]),
    "oddlings/poster": (f"{CAP}/odd/video/poster.png", [1280]),
    "vesta/recording-poster": (f"{CAP}/vesta/rec/poster.png", [1200]),
    "vesta/detail-log": (f"{CAP}/vesta/detail-log.png", [584, 1168]),
    "vesta/detail-panel": (f"{CAP}/vesta/detail-panel.png", [312, 624]),
    "savetheplanet/forecast": (f"{STP}/forecast-after-daily.png", [320, 720, 1080, 1440]),
    "savetheplanet/charging": (f"{STP}/charging-after.png", [720, 1080, 1440]),
    "savetheplanet/impact": (f"{STP}/impact/impact-desktop.png", [720, 1080, 1440]),
    "savetheplanet/team": (f"{PHOTO}/hackathon-team.png", [480]),
    "nasa/home": (f"{CAP}/nasa/home.png", [320, 720, 1080, 1440]),  # NASA Space Explorer, own build, home route (no API data needed)
    "marco/portrait": (f"{PHOTO}/marco-ladeira.png", [460]),
    "marco/portrait-tall": (f"{PHOTO}/marco-tall.png", [240, 368]),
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
    # Remove variants a previous run wrote that the new manifest no longer uses.
    used = {v["src"] for e in manifest.values() for v in e["variants"]}
    for group in {k.split("/")[0] for k in manifest}:
        folder = os.path.join(root, "assets/img", group)
        for fn in os.listdir(folder):
            rel = f"assets/img/{group}/{fn}"
            # Standalone artwork (portrait still and cast) shares these folders.
            if re.fullmatch(r".+-[0-9]+-[0-9a-f]{10}\.webp", fn) and rel not in used:
                os.remove(os.path.join(folder, fn))
                print("removed", rel)


if __name__ == "__main__":
    main()
