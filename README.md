# Perecix

Brand files of the Perecix app family (working name). Magyarul: [README.hu.md](README.hu.md)

Website: https://perecix.hu/ (`index.html`), design page: https://perecix.hu/design/ (`design/`), apps: `home/`, `safe/`, `notes/`, `capture/`, `scripts/` (made by `python3 source/pages.py`; the silent clip at the top of a page is `clip-hu.mp4` and `clip-en.mp4`, and the download button takes the file for the visitor’s machine from the GitHub releases; every claim about another product needs a source there)

| Folder | Content |
|---|---|
| `logo/` | the mark and the logo with lettering, for light and dark (`-dark`) backgrounds, transparent |
| `icon/` | app icons (Perecix App, Home, Safe, Notes, Capture, Scripts, Deploy): rounded, and square for stores that round it themselves |
| `animation/` | the logo animation as SVG (plays once) and MP4 (no sound) |
| `web/` | the logo as an element for any front end, see below |
| `source/` | the code that draws all of it: `python3 build.py`, with the video: `python3 build.py video` |

## In an app

`web/perecix-logo.js` is one file without dependencies. It adds the `<perecix-logo>` element, which works the same in
plain HTML, Svelte, React or anything else. Copy it into the app (with `perecix-logo.d.ts` for TypeScript).

```html
<script type="module" src="perecix-logo.js"></script>
<perecix-logo intro></perecix-logo>
<perecix-logo variant="mark" status="offline"></perecix-logo>
```

```svelte
<script>
  import "./perecix-logo.js";
  let { status, onready } = $props();
</script>
<perecix-logo intro onintroend={onready}></perecix-logo>
<perecix-logo variant="mark" {status}></perecix-logo>
```

```tsx
import "./perecix-logo.js";
<perecix-logo variant="mark" status={status} style={{ width: 32 }} />
```

| Attribute | Value |
|---|---|
| `variant` | `logo` (default), `mark`, or an app: `app`, `home`, `safe`, `notes`, `capture`, `scripts`, `deploy` |
| `status` | `default` (the dot in its gap), `ok`, `offline`, `loading`, `updating`, `warning`, `error`, `paused`: the dot turns into it |
| `theme` | `auto` (default, follows the system), `light`, `dark` |
| `intro` | plays the animation once (`logo` and `mark`); `introend` is sent at its end, `replay()` plays it again |

- **Size:** set the `width`, the height follows. **Colours:** `--perecix-ink` and `--perecix-dot` in CSS.
- The background is transparent. With "reduce motion" the finished logo is shown, and `introend` still comes.
- It runs under a strict content security policy (`script-src 'self'; style-src 'self'`).
- The name for screen readers is "Perecix". Give an `aria-label` where the status matters too.
- React 18 has no `onintroend`: use a `ref` and `addEventListener("introend", ...)`. Its types need this once:

```ts
import type { DetailedHTMLProps, HTMLAttributes } from "react";
import type { PerecixLogo, PerecixStatus } from "./perecix-logo.js";
type Props = DetailedHTMLProps<HTMLAttributes<PerecixLogo>, PerecixLogo> & {
  variant?: "logo" | "mark" | "app" | "home" | "safe" | "notes" | "capture" | "scripts" | "deploy"; status?: PerecixStatus; theme?: "auto" | "light" | "dark"; intro?: boolean | "";
};
declare module "react" {
  namespace JSX { interface IntrinsicElements { "perecix-logo": Props } }
}
```

## Rules

- **Two or three colours:** ink `#141414`, green `#1FA971`, background. On dark: `#F2F2EF`, `#3CCB8B`, `#17191C`.
- **The dot in the gap is our signature.** In every logo the line is broken at the upper right, and the dot sits in the gap:
  in the x and in every app icon. A new icon follows this too. The gap must not change the meaning (a lock stays locked).
- **The dot goes in, the line closes.** When an app has something to say, the dot slides inside and becomes the status,
  and the line closes behind it as fast as it opens. With nothing to say the line opens and the dot goes back to its gap.
  A status never just swaps: it turns into the next one.
- **The dot shows status by colour and shape together:** filled circle = fine, empty ring = offline, arc = loading,
  amber triangle = warning, red diamond = error.
- **The x of the lettering is the mark itself.** The x mark never stands beside the word Perecix, only alone or as its last letter.
- **The lettering is our own,** drawn from the same round-ended lines as the mark (`source/lettering.py`). No font is used. (An app's name inside the app is set in the app's own font, see below.)
- No gradients, no neon colours.

## Logo and app name

**Perecix App** (`variant="app"`) uses the official X (`mark`) with its own accessible app name.
The **Perecix Deploy** flowchart (`variant="deploy"`) is defined by `DEPLOY_LINE` and `APPS["deploy"]` in `source/build.py`.
The generator uses this geometry for both the web component and the icons. The transparent marks in `logo/`
are `perecix-mark.svg` and `perecix-deploy.svg`. Use the `-dark.svg` files on dark backgrounds.
System icons in `icon/` use the prefixes `perecix-icon` and `perecix-deploy` respectively.

Every app shows its name the same way: the app's mark and "Perecix Safe" together
are one logo. First made in Perecix Safe 0.7.1 (`app/src/lib/Logo.svelte` in `perecix-safe`).

- **No tile behind the mark.** The mark has the colour of the name beside it, only the dot is green
  (`#1FA971`, on dark `#3CCB8B`).
- **Vertically centred:** the middle of the mark is at the middle of the capital letters, so it reaches over them equally
  at the top and at the bottom. Check it by eye too.
- **Height of the mark:** 1.5 times the capital letters (1.094em in a system font).
- **Line of the mark:** as thick as the stems of the bold letters (16 units on the 200 unit drawing of the lock).
- **Gap** between the mark (with its dot) and the name: 0.4em, about half a capital letter.
- **Weights:** "Perecix" bold (700), the app's name regular (400).
- Give every size in `em`, so the logo stays the same at any size.
- The system's icons (taskbar, desktop, phone, browser, store) keep the tile: they stand alone, on unknown backgrounds.

## Icons of the system

Every app draws its taskbar, desktop, phone and browser icon the same way, so they look like one family side by side.

- **Tile:** ink `#141414`, 200 units, corner radius 46. On Windows it fills the picture; on macOS and in the 128 pixel browser
  icon it has a margin of about 5%.
- **The closed shape is in the middle, without its dot.** The dot hangs out to the right. A mark centred together with its dot looks
  pushed to the left.
- **The mark is 1.25 times the 200 unit drawing,** at every size, with no separate drawing for small icons. Before scaling, the line is
  13 units wide and the dot has a radius of 13.
- **Phone (Android):** 1.15 times on the visible part, so that it fits in a round mask too.
- `source/build.py` draws the files in `icon/`, `source/desktop_icons.py` the `.ico`, `.icns` and PNG files of a desktop app.

## Colours of the app interfaces

Buttons and selections are not in the logo's green or in black, but in a softer sage green. Safe uses it since 0.7.1.

| Use | Light | Dark |
|---|---|---|
| main button, text on it | `#4E7364`, `#FFFFFF` | `#3F5E52`, `#E8F2ED` |
| main button under the pointer | `#436557` | `#4A6D5F` |
| selected item, soft button, text on it | `#DFEAE4`, `#3A5A4D` | `#2B3D36`, `#A9CDBE` |
| selected row | `#EFF5F2` | `#232E2A` |
| focus, frame, marker line | `#4E7364` | `#7FA997` |
| side bar, its line | `#F6F6F4`, `#E6E6E3` | `#17191C`, `#2C3036` |
| text | `#26282B` | `#F2F2EF` |

Every app has both a light and a dark theme.

## The site's pages

`python3 source/pages.py` makes `home/`, `safe/`, `notes/`, `capture/`, `scripts/` and the pages under `home/`; `index.html` and `design/index.html` are written by hand, but the bar at the top of every page comes from `source/nav.py`: a new app goes into its list.
The device list comes from the Home repository: `python3 source/devices.py ../perecix-home`, then `pages.py`.
The developer pages and the editor (`home/dev/`) are built from the Home repository, after every Home release: `python3 source/dev_site.py ../perecix-home`.
The pictures of `capture/` are made by the app's own editor from a made up shop: `node source/capture_pictures.mjs` (its first lines tell how).

## Open points

- No search for similar logos has been made yet.
