"""The lettering whose x is the mark: where everything stands, and how the running line gets there."""
import re
import dot
import lettering as L
from motion import TE, sm, lerp, K as INK

SIZE = 1.6                    # of the lettering in the 620 x 300 picture
MARK = .4                     # the mark next to letters of size 1: its line is as thick as theirs
LEFT, BASE = 310 - (L.END + 107 * MARK) * SIZE / 2, 172
X, Y = LEFT + (L.END + 48 * MARK) * SIZE, BASE + (L.TOP + L.FOOT) / 2 * SIZE     # centre of the x


def place(t):
    """Offset and scale of the mark: it slides from the middle to the end of the word."""
    s = sm(t, TE - .5, TE + .5); k = lerp(.9, MARK * SIZE, s)
    return lerp(310, X, s) - 100 * k, lerp(150, Y, s) - 100 * k, k


def shown(i, t):
    a = TE - .12 + i * .07
    return sm(t, a, a + .42)


def letters(colour, inside=lambda i: ""):
    return (f'<g transform="translate({LEFT:.2f} {BASE}) scale({SIZE})">'
            + "".join(L.letter(i, colour, inside(i)) for i in range(len(L.LETTERS))) + "</g>")


def still(colour, mark):
    x, y, k = place(dot.D)
    return letters(colour) + f'<g transform="translate({x:.2f} {y:.2f}) scale({k:.4f})">{mark}</g>'


def frame(t):
    """One picture of the animation (for the video)."""
    s = dot.fr("C", t); x, y, k = place(t); s = s[:s.index("<text")]
    s = re.sub(r'^<g transform="[^"]*"', f'<g transform="translate({x:.2f} {y:.2f}) scale({k:.4f})"', s)
    word = "".join(f'<g opacity="{shown(i, t):.3f}">{L.letter(i, INK)}</g>' for i in range(len(L.LETTERS)))
    return f'<g transform="translate({LEFT:.2f} {BASE}) scale({SIZE})">{word}</g>{s}'


def moving():
    """The animated SVG."""
    s = dot.svg("C"); s = s[:s.index("<text")] + s[s.index("</text>") + 7:]
    count = round(dot.D * 30); times = [q / 30 for q in range(count + 1)]; way = [place(t) for t in times]; x, y, k = way[-1]

    def play(name, values, tag="animate", more=""):
        return f'<{tag} attributeName="{name}" {more} dur="{count / 30:.3f}s" fill="freeze" values="{";".join(values)}"/>'
    group = (f'<g transform="translate({x:.2f} {y:.2f}) scale({k:.4f})">'
             + play("transform", [f"{a:.2f} {b:.2f}" for a, b, _ in way], "animateTransform", 'type="translate"')
             + play("transform", [f"{c:.4f}" for _, _, c in way], "animateTransform", 'type="scale" additive="sum"'))
    s, found = re.subn(r'<g transform="translate\(20 60\) scale\(\.9\)"><animateTransform.*?/><animateTransform.*?/>', lambda _: group, s)
    assert found == 1
    word = letters(INK, lambda i: play("opacity", [f"{shown(i, t):.2f}" for t in times])); j = s.index("/>") + 2
    return s[:j] + word + s[j:]
