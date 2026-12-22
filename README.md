# Perecix

Brand files of the Perecix app family (working name). Magyarul: [README.hu.md](README.hu.md)

Website: https://gyorgyreti.github.io/perecix/ (`index.html`), design page: https://gyorgyreti.github.io/perecix/design/ (`design/`), apps: `home/`, `safe/`, `notes/` (made by `python3 source/pages.py`; every claim about another product needs a source there)

| Folder | Content |
|---|---|
| `logo/` | the mark and the logo with lettering, for light and dark (`-dark`) backgrounds, transparent |
| `icon/` | app icons (Perecix, Home, Safe, Notes): rounded, and square for stores that round it themselves |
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
| `variant` | `logo` (default), `mark`, or an app: `home`, `safe`, `notes` |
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
  variant?: "logo" | "mark" | "home" | "safe" | "notes"; status?: PerecixStatus; theme?: "auto" | "light" | "dark"; intro?: boolean | "";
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
- **The x of the lettering is the mark itself.** The mark never stands beside the word, only alone or as its last letter.
- **The lettering is our own,** drawn from the same round-ended lines as the mark (`source/lettering.py`). No font is used.
- No gradients, no neon colours.

## Open points

- No search for similar logos has been made yet.
