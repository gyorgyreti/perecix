"""The icon files of a desktop app, the same way for every app (README, "Icons of the system").

python3 desktop_icons.py notes ../../perecix-notes/app/src-tauri/icons     (needs Google Chrome and Pillow)
"""
import os, sys, tempfile
from PIL import Image
import build

PNG = {"32x32.png": 32, "128x128.png": 128, "128x128@2x.png": 256, "icon.png": 512}
ICO, ICNS = (16, 24, 32, 48, 64, 256), (16, 32, 64, 128, 256, 512, 1024)
MARGIN = .0525   # of the picture on each side, from 64 pixels up on macOS: its icons do not fill the picture


def main(app, out):
    svg = build.app(app, 46)
    with tempfile.TemporaryDirectory() as d:
        def draw(size, margin):
            png = f"{d}/{size}.png"
            tile = svg.replace('viewBox="0 0 200 200"', 'viewBox="{0:g} {0:g} {1:g} {1:g}"'.format(-200 * MARGIN / (1 - 2 * MARGIN), 200 / (1 - 2 * MARGIN))) if margin else svg
            build.shot(tile, png, size, size)
            return Image.open(png).convert("RGBA").crop((0, 0, size, size))
        full = {s: draw(s, False) for s in ICO}
        mac = {s: draw(s, s >= 64) for s in sorted({*PNG.values(), *ICNS})}
    for name, size in PNG.items():
        if os.path.exists(f"{out}/{name}"):
            mac[size].save(f"{out}/{name}")
    full[256].save(f"{out}/icon.ico", sizes=[(s, s) for s in ICO], append_images=[full[s] for s in ICO[:-1]])
    mac[1024].save(f"{out}/icon.icns", append_images=[mac[s] for s in ICNS[:-1]])


if __name__ == "__main__":
    main(*sys.argv[1:])
