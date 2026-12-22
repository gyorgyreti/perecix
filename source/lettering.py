"""The letters "pereci", drawn for this logo from the same round-ended lines as the mark. No font is involved.
The last letter, the x, is the mark itself: see ending.py.

Baseline at y = 0, y grows downwards. Everything is a centre line, STROKE wide.
"""
import math

STROKE = 9.5
R = 18.5                      # radius of the round letters
MID = -(R + STROKE / 2)       # their centre
TOP, FOOT = MID - R, -STROKE / 2
HALF = STROKE / 2


def _on(cx, deg):
    a = math.radians(deg)
    return f"{cx + R * math.cos(a):.2f} {MID + R * math.sin(a):.2f}"


def _p(x):
    return f"M{x:.2f} {TOP} V18 M{x:.2f} {MID} A{R} {R} 0 1 1 {x + 2 * R:.2f} {MID} A{R} {R} 0 1 1 {x:.2f} {MID}"


def _e(x):
    c = x + R
    return f"M{x:.2f} {MID} H{x + 2 * R:.2f} A{R} {R} 0 1 0 {_on(c, 56)}"


def _r(x):
    return f"M{x:.2f} {TOP} V{FOOT} M{x:.2f} {MID} A{R} {R} 0 0 1 {x + R:.2f} {TOP}"


def _c(x):
    c = x + R
    return f"M{_on(c, -47)} A{R} {R} 0 1 0 {_on(c, 47)}"


def _i(x):
    return f"M{x:.2f} {TOP} V{FOOT}"


# letter, its centre-line width, optical gap to the next one
_WORD = [(_p, 2 * R, 7.5), (_e, 2 * R, 9.5), (_r, R, 4), (_e, 2 * R, 6.5), (_c, R + R * math.cos(math.radians(47)), 8), (_i, 0, 11)]

LETTERS, END = [], HALF       # (path, x of the i-dot or None); END: where the left line end of the x is
for _draw, _width, _gap in _WORD:
    LETTERS.append((_draw(END), END if _draw is _i else None))
    END += _width + STROKE + _gap


def letter(i, colour, inside=""):
    """One letter of "pereci" as SVG, on the baseline."""
    d, dot = LETTERS[i]
    point = f'<circle cx="{dot:.2f}" cy="-60.5" r="6.6" fill="{colour}"/>' if dot else ""
    return (f'<g>{inside}<path d="{d}" fill="none" stroke="{colour}" stroke-width="{STROKE}" '
            f'stroke-linecap="round" stroke-linejoin="round"/>{point}</g>')
