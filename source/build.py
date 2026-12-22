"""Builds every Perecix brand file from code.

python3 build.py          SVG files and PNG icons (needs Google Chrome for the PNGs)
python3 build.py video    also the MP4 (needs the "av" package)
"""
import os, re, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from fractions import Fraction
import dot
from dot import fr, n, FPS, W, H

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
CHROME = os.environ.get("CHROME", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
WORD = open(os.path.join(HERE, "wordmark.txt")).read().strip()
INK, GREEN = "#141414", "#1FA971"            # light background
PAPER, MINT, NIGHT = "#F2F2EF", "#3CCB8B", "#17191C"   # dark background
NS = 'xmlns="http://www.w3.org/2000/svg"'


def save(path, text):
    with open(os.path.join(ROOT, path), "w") as f:
        f.write(text)


def mark(line, point):
    return (f'<g fill="none" stroke="{line}" stroke-width="22" stroke-linecap="round">'
            f'<path d="M52 52 L148 148 M52 148 L80 120"/></g><circle cx="138" cy="62" r="19" fill="{point}"/>')


def lockup(line, point):
    return (f'<svg {NS} viewBox="46 80 520 140"><g transform="translate(20 60) scale(.9)">{mark(line, point)}</g>'
            f'<path transform="translate(225 178)" d="{WORD}" fill="{line}"/></svg>')


def icon(radius):
    return (f'<svg {NS} viewBox="0 0 200 200"><rect width="200" height="200" rx="{radius}" fill="{INK}"/>'
            f'<g transform="translate(20 20) scale(.8)">{mark("#FFFFFF", GREEN)}</g></svg>')


def curve_text(svg):
    """The lettering as curves, so no font is needed anywhere."""
    i, j = svg.index("<text"), svg.index("</text>") + 7
    t = svg[i:j]; body = f'<path d="{WORD}" fill="{INK}"'
    op = re.search(r'<animate attributeName="opacity".*?/>', t)
    if op:
        x = re.search(r'<animate attributeName="x"(.*?)values="(.*?)"/>', t)
        moves = ";".join(v + " 178" for v in x[2].split(";"))
        new = (f'<g transform="translate(225 178)"><animateTransform attributeName="transform" type="translate"{x[1]}'
               f'values="{moves}"/>{body}>{op.group()}</path></g>')
    else:
        x, o = re.search(r' x="([\d.]+)"', t)[1], re.search(r'opacity="([\d.]+)"', t)[1]
        new = f'<g transform="translate({x} 178)">{body} opacity="{o}"/></g>'
    return svg[:i] + new + svg[j:]


def shot(svg, png, w, h):
    with tempfile.TemporaryDirectory() as d:
        page = os.path.join(d, "p.html")
        with open(page, "w") as f:
            f.write(f'<body style="margin:0;background:transparent"><div style="width:{w}px;height:{h}px">{svg}</div>')
        subprocess.run([CHROME, "--headless", "--disable-gpu", "--hide-scrollbars", "--default-background-color=00000000",
                        f"--user-data-dir={d}/profile", f"--window-size={max(w, 500)},{max(h, 500)}", f"--screenshot={png}", "file://" + page],
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=60, check=True)


def video(path):
    import av
    cols, vw, vh, parts = 3, 1240, 600, 2; frames = {}
    with tempfile.TemporaryDirectory() as d:
        def sheet(p):
            ids = list(range(n))[p::parts]; rows = -(-len(ids) // cols)
            cells = "".join(f'<svg x="{i % cols * vw}" y="{i // cols * vh}" width="{vw}" height="{vh}" viewBox="0 0 {W} {H}">'
                            f'{curve_text(fr("C", q / FPS))}</svg>' for i, q in enumerate(ids))
            shot(f'<svg {NS} width="{cols * vw}" height="{rows * vh}"><rect width="100%" height="100%" fill="#fff"/>{cells}</svg>',
                 f"{d}/{p}.png", cols * vw, rows * vh)
            return p, ids
        for p, ids in ThreadPoolExecutor(parts).map(sheet, range(parts)):
            f = next(av.open(f"{d}/{p}.png").decode(video=0)).reformat(format="rgb24"); raw = bytes(f.planes[0]); ls = f.planes[0].line_size
            for i, q in enumerate(ids):
                ox, oy = i % cols * vw * 3, i // cols * vh
                frames[q] = b"".join(raw[(oy + y) * ls + ox:(oy + y) * ls + ox + vw * 3] for y in range(vh))
    out = av.open(path, "w", options={"movflags": "faststart"}); s = out.add_stream("libx264", rate=FPS, options={"crf": "15"})
    s.width, s.height, s.pix_fmt = vw, vh, "yuv420p"
    for i, b in enumerate([frames[i] for i in range(n)] + [frames[n - 1]] * (FPS * 3 // 2)):
        v = av.VideoFrame(vw, vh, "rgb24"); ls = v.planes[0].line_size
        v.planes[0].update(b"".join(b[y * vw * 3:(y + 1) * vw * 3].ljust(ls, b"\0") for y in range(vh)))
        v = v.reformat(format="yuv420p"); v.pts = i; v.time_base = Fraction(1, FPS)
        for k in s.encode(v): out.mux(k)
    for k in s.encode(): out.mux(k)
    out.close()


if __name__ == "__main__":
    save("logo/perecix-mark.svg", f'<svg {NS} viewBox="0 0 200 200">{mark(INK, GREEN)}</svg>')
    save("logo/perecix-mark-dark.svg", f'<svg {NS} viewBox="0 0 200 200">{mark(PAPER, MINT)}</svg>')
    save("logo/perecix-logo.svg", lockup(INK, GREEN)); save("logo/perecix-logo-dark.svg", lockup(PAPER, MINT))
    save("icon/perecix-icon.svg", icon(46)); save("icon/perecix-icon-square.svg", icon(0))
    moving = curve_text(dot.svg("C"))
    save("animation/perecix-animation.svg", moving)
    for a, b in ((INK, PAPER), ("#FFFFFF", NIGHT), ('"#fff"', f'"{NIGHT}"'), ("#ffffff", NIGHT), (GREEN, MINT), (GREEN.lower(), MINT)):
        moving = moving.replace(a, b)
    save("animation/perecix-animation-dark.svg", moving)
    jobs = [(icon(46), f"icon/perecix-icon-{s}.png", s) for s in (512, 1024)] + [(icon(0), "icon/perecix-icon-square-1024.png", 1024)]
    with ThreadPoolExecutor(3) as ex:
        list(ex.map(lambda j: shot(j[0], os.path.join(ROOT, j[1]), j[2], j[2]), jobs))
    if "video" in sys.argv:
        video(os.path.join(ROOT, "animation/perecix-animation.mp4"))
