# Perecix

A Perecix appcsalád (munkanév) arculati fájljai. In English: [README.md](README.md)

Weboldal: https://gyorgyreti.github.io/perecix/ (`index.html`), dizájn oldal: https://gyorgyreti.github.io/perecix/design/ (`design/`), appok: `home/`, `safe/`, `notes/` (a `python3 source/pages.py` készíti; más termékről csak ott megadott forrással állítunk bármit)

| Mappa | Tartalom |
|---|---|
| `logo/` | a jel és a feliratos logó, világos és sötét (`-dark`) háttérre, átlátszó |
| `icon/` | appikonok (Perecix, Home, Safe, Notes): lekerekített, és szögletes azokhoz az áruházakhoz, amelyek maguk kerekítik le |
| `animation/` | a logó animációja SVG-ben (egyszer játszódik le) és MP4-ben (hang nélkül) |
| `web/` | a logó bármely frontendbe beépíthető elemként, lásd lent |
| `source/` | a kód, amely mindezt megrajzolja: `python3 build.py`, videóval együtt: `python3 build.py video` |

## Egy appban

A `web/perecix-logo.js` egyetlen fájl, függőség nélkül. A `<perecix-logo>` elemet adja, amely sima HTML-ben, Svelte-ben,
Reactben és bármi másban ugyanúgy működik. Másold be az appba (TypeScripthez a `perecix-logo.d.ts` fájlt is).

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

| Attribútum | Érték |
|---|---|
| `variant` | `logo` (alapérték), `mark` (csak a jel), vagy egy app: `home`, `safe`, `notes` |
| `status` | `default` (alapérték, a pont a résben), `ok`, `offline`, `loading`, `updating`, `warning`, `error`, `paused`: a pont átalakul |
| `theme` | `auto` (alapérték, a rendszert követi), `light`, `dark` |
| `intro` | egyszer lejátssza az animációt (`logo` és `mark`); a végén `introend` esemény jön, a `replay()` újra lejátssza |

- **Méret:** a `width` értékét add meg, a magasság követi. **Színek:** `--perecix-ink` és `--perecix-dot` a CSS-ben.
- A háttér átlátszó. Csökkentett mozgásnál a kész logó látszik, és az `introend` akkor is megjön.
- Szigorú tartalombiztonsági szabállyal is fut (`script-src 'self'; style-src 'self'`).
- A képernyőolvasó neve „Perecix”. Ahol az állapot is fontos, adj meg `aria-label` értéket.
- A React 18 nem ismeri az `onintroend`-et: `ref` és `addEventListener("introend", ...)` kell. A típusaihoz ez kell egyszer:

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

## Szabályok

- **Két-három szín:** fekete `#141414`, zöld `#1FA971`, háttér. Sötétben: `#F2F2EF`, `#3CCB8B`, `#17191C`.
- **A résben ülő pont az ismertetőjelünk.** Minden logóban jobbra fent megszakad a vonal, és a résben ül a pont: az x-ben és
  minden appikonban. Az új ikonok is ezt követik. A rés nem változtathatja meg a jelentést (a lakat zárva marad).
- **A pont bemegy, a vonal bezárul.** Ha az appnak van mondanivalója, a pont becsúszik, állapottá alakul, és a vonal ugyanolyan
  gyorsan bezárul mögötte, mint ahogy nyílik. Ha nincs, a vonal kinyílik, és a pont visszaül a résbe.
  Az állapot sosem kicserélődik, hanem átalakul a következővé.
- **A pont a színével és az alakjával együtt jelzi az állapotot:** teli kör = rendben, üres karika = nincs kapcsolat,
  ív = töltés, borostyánsárga háromszög = figyelmeztetés, piros rombusz = hiba.
- **A felirat x-e maga a jel.** A jel sosem áll a szó mellett, csak önmagában vagy a szó utolsó betűjeként.
- **A felirat saját rajz,** ugyanazokból a kerek végű vonalakból, mint a jel (`source/lettering.py`). Betűtípus nincs benne.
- Nincs színátmenet, nincs neonszín.

## Nyitott kérdések

- Hasonló logókra még nem volt keresés.
