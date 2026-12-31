"""Builds every Perecix brand file from code.

python3 build.py          SVG files and PNG icons (needs Google Chrome for the PNGs)
python3 build.py video    also the MP4 (needs the "av" package)
"""
import json, os, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from fractions import Fraction
import dot, ending, motion as m
from dot import n, FPS, W, H

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
CHROME = os.environ.get("CHROME", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
INK, GREEN = "#141414", "#1FA971"            # light background
PAPER, MINT, NIGHT = "#F2F2EF", "#3CCB8B", "#17191C"   # dark background
DEPLOY_LINE = (
    "M68 100a15 15 0 1 1-30 0a15 15 0 1 1 30 0Z"
    "M68 100H91M91 100V78Q91 62 107 62H127"
    "M91 100V122Q91 138 107 138H127"
    "M127 138a15 15 0 1 1 30 0a15 15 0 1 1-30 0Z"
    "M129.01 54.5a15 15 0 0 0 20.49 20.49"
)
DEPLOY_CLOSE = "A15 15 0 1 0 129.01 54.5"
APPS = {   # in a 200 x 200 square: the line with its gap, what closes the gap, the closed line, the dot in the gap, the place of a status
    "home": dict(line="M52 98L100 56L117 71M64 90V146H136V117", gap=["M117 71L148 98", "M136 117V90"], whole="M52 98L100 56L148 98M64 90V146H136V90", dot=(139, 90), status=(100, 118)),
    "safe": dict(line="M76 90V74a24 24 0 0 1 48 0V90H70a14 14 0 0 0-14 14V136a14 14 0 0 0 14 14H130a14 14 0 0 0 14-14V117",
                 gap=["M124 90H130a14 14 0 0 1 9.9 4.1", "M144 117V104a14 14 0 0 0-4.1-9.9"],
                 whole="M70 90H130a14 14 0 0 1 14 14V136a14 14 0 0 1-14 14H70a14 14 0 0 1-14-14V104a14 14 0 0 1 14-14ZM76 90V74a24 24 0 0 1 48 0V90", dot=(149, 91), status=(100, 120)),
    "notes": dict(line="M112 52H70a14 14 0 0 0-14 14V132a14 14 0 0 0 14 14H122L144 124V86M144 124H128a6 6 0 0 0-6 6V146",
                  gap=["M112 52H130a14 14 0 0 1 9.9 4.1", "M144 86V66a14 14 0 0 0-4.1-9.9"],
                  whole="M70 52H130a14 14 0 0 1 14 14V124L122 146H70a14 14 0 0 1-14-14V66a14 14 0 0 1 14-14ZM144 124H128a6 6 0 0 0-6 6V146", dot=(138, 58), status=(98, 96)),
    "capture": dict(line="M72 48V128H152M48 72H102M128 98V152", gap=["M102 72H128", "M128 98V72"], whole="M72 48V128H152M48 72H128V152", dot=(128, 72), status=(100, 100)),
    "scripts": dict(line="M84 60.7L66 50V150L150 100L132 89.3", gap=["M84 60.7L108 75", "M132 89.3L108 75"], whole="M66 50V150L150 100Z", dot=(110, 75), status=(94, 100), statusScale=.8),
    "deploy": dict(line=DEPLOY_LINE, gap=["M149.5 74.99" + DEPLOY_CLOSE], whole=DEPLOY_LINE + DEPLOY_CLOSE,
                   dot=(158, 47), status=(120, 100), statusScale=.8),
}
CENTRE = {"home": (100, 101), "safe": (100, 100), "notes": (100, 99), "capture": (100, 100), "scripts": (96, 100), "deploy": (97.5, 100)}   # the middle of the closed shape, without the dot
NS = 'xmlns="http://www.w3.org/2000/svg"'


def save(path, text):
    with open(os.path.join(ROOT, path), "w") as f:
        f.write(text)


def mark(line, point):
    return (f'<g fill="none" stroke="{line}" stroke-width="22" stroke-linecap="round">'
            f'<path d="M52 52 L148 148 M52 148 L80 120"/></g><circle cx="138" cy="62" r="19" fill="{point}"/>')


def lockup(line, point):
    return f'<svg {NS} viewBox="40 40 540 190">{ending.still(line, mark(line, point))}</svg>'


def icon(radius):
    return (f'<svg {NS} viewBox="0 0 200 200"><rect width="200" height="200" rx="{radius}" fill="{INK}"/>'
            f'<g transform="translate(20 20) scale(.8)">{mark("#FFFFFF", GREEN)}</g></svg>')


def app_mark(name, line, point):
    shape = APPS[name]
    x, y = shape["dot"]
    return (f'<path d="{shape["line"]}" fill="none" stroke="{line}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<circle cx="{x}" cy="{y}" r="13" fill="{point}"/>')


def app(name, radius, scale=1.25):
    """The icon of an app. The closed shape is in the middle of the tile, the dot does not count: it hangs out."""
    if name == "app":
        return icon(radius)
    cx, cy = CENTRE[name]
    return (f'<svg {NS} viewBox="0 0 200 200"><rect width="200" height="200" rx="{radius}" fill="{INK}"/>'
            f'<g transform="translate(100 100) scale({scale}) translate({-cx} {-cy})">{app_mark(name, "#FFFFFF", GREEN)}</g></svg>')


def element():
    """The custom element: the drawing code of element.js with the measures of this logo filled in."""
    near = lambda v: round(v, 3)
    points = [i for i in range(0, len(m.P) - 1, 6)] + [len(m.P) - 1]
    L, e = ending.L, ending
    data = dict(rope=[[round(v, 2) for v in (*m.P[i], m.cum[i])] for i in points], salt=[near(s) for s in m.SALT],
                letters=[[d, x and round(x, 2)] for d, x in L.LETTERS], stroke=L.STROKE, apps=APPS, size=e.SIZE, mark=e.MARK * e.SIZE,
                left=near(e.LEFT), base=e.BASE, x=near(e.X), y=near(e.Y), end=near(dot.D), tC=near(dot.tC),
                **{k: near(getattr(m, k)) for k in ("V", "TOT", "SHORT", "LAST", "DOT", "A", "B", "L1", "L2", "T0", "TS", "TE", "OV")})
    with open(os.path.join(HERE, "element.js")) as f:
        return f.read().replace("/*DATA*/null", json.dumps(data, separators=(",", ":")))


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
                            f'{ending.frame(q / FPS)}</svg>' for i, q in enumerate(ids))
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
    for suffix, line, point in (("", INK, GREEN), ("-dark", PAPER, MINT)):
        save(f"logo/perecix-deploy{suffix}.svg", f'<svg {NS} viewBox="0 0 200 200">{app_mark("deploy", line, point)}</svg>')
    moving = ending.moving()
    save("animation/perecix-animation.svg", moving)
    for a, b in ((INK, PAPER), ("#FFFFFF", NIGHT), ('"#fff"', f'"{NIGHT}"'), ("#ffffff", NIGHT), (GREEN, MINT), (GREEN.lower(), MINT)):
        moving = moving.replace(a, b)
    save("animation/perecix-animation-dark.svg", moving)
    jobs = [(icon(46), f"icon/perecix-icon-{s}.png", s) for s in (512, 1024)] + [(icon(0), "icon/perecix-icon-square-1024.png", 1024)]
    for a in APPS:
        save(f"icon/perecix-{a}.svg", app(a, 46)); save(f"icon/perecix-{a}-square.svg", app(a, 0))
        jobs += [(app(a, 46), f"icon/perecix-{a}-512.png", 512), (app(a, 0), f"icon/perecix-{a}-square-1024.png", 1024)]
    with ThreadPoolExecutor(3) as ex:
        list(ex.map(lambda j: shot(j[0], os.path.join(ROOT, j[1]), j[2], j[2]), jobs))
    save("web/perecix-logo.js", element())
    if "video" in sys.argv:
        video(os.path.join(ROOT, "animation/perecix-animation.mp4"))
