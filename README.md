# Perecix

Brand files of the Perecix app family (working name). Magyarul: [README.hu.md](README.hu.md)

Website: https://gyorgyreti.github.io/perecix/ (`index.html`)

| Folder | Content |
|---|---|
| `logo/` | the mark and the logo with lettering, for light and dark (`-dark`) backgrounds, transparent |
| `icon/` | app icon: rounded, and square for stores that round it themselves |
| `animation/` | the logo animation as SVG (plays once) and MP4 (no sound) |
| `source/` | the code that draws all of it: `python3 build.py`, with the video: `python3 build.py video` |

## Rules

- **Two or three colours:** ink `#141414`, green `#1FA971`, background. On dark: `#F2F2EF`, `#3CCB8B`, `#17191C`.
- **The dot is the sign.** An app icon is one simple line drawing and one dot.
- **The dot shows status by colour and shape together:** filled circle = fine, empty ring = offline, arc = loading,
  amber triangle = warning, red diamond = error.
- **The x of the lettering is the mark itself.** The mark never stands beside the word, only alone or as its last letter.
- **The lettering is our own,** drawn from the same round-ended lines as the mark (`source/lettering.py`). No font is used.
- No gradients, no neon colours.

## Open points

- No search for similar logos has been made yet.
