# Perecix

A Perecix appcsalád (munkanév) arculati fájljai. In English: [README.md](README.md)

Weboldal: https://perecix.hu/ (`index.html`), dizájn oldal: https://perecix.hu/design/ (`design/`), appok: `home/`, `safe/`, `notes/`, `capture/`, `scripts/` (a `python3 source/pages.py` készíti; az oldal tetején futó néma mozgókép a `clip-hu.mp4` és a `clip-en.mp4`, a letöltőgomb a látogató gépéhez való fájlt a GitHub kiadásaiból veszi; más termékről csak ott megadott forrással állítunk bármit)

| Mappa | Tartalom |
|---|---|
| `logo/` | a jel és a feliratos logó, világos és sötét (`-dark`) háttérre, átlátszó |
| `icon/` | appikonok (Perecix App, Home, Safe, Notes, Capture, Scripts, Deploy): lekerekített, és szögletes azokhoz az áruházakhoz, amelyek maguk kerekítik le |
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
| `variant` | `logo` (alapérték), `mark` (csak a jel), vagy egy app: `app`, `home`, `safe`, `notes`, `capture`, `scripts`, `deploy` |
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
  variant?: "logo" | "mark" | "app" | "home" | "safe" | "notes" | "capture" | "scripts" | "deploy"; status?: PerecixStatus; theme?: "auto" | "light" | "dark"; intro?: boolean | "";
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
- **A felirat x-e maga a jel.** Az x jel sosem áll a Perecix szó mellett, csak önmagában vagy a szó utolsó betűjeként.
- **A felirat saját rajz,** ugyanazokból a kerek végű vonalakból, mint a jel (`source/lettering.py`). Betűtípus nincs benne. (Az appok neve az appban az app saját betűtípusával áll, lásd lent.)
- Nincs színátmenet, nincs neonszín.

## Logó és appnév

A **Perecix App** (`variant="app"`) a hivatalos X-jelet (`mark`) használja, önálló alkalmazásnévvel.
A **Perecix Deploy** (`variant="deploy"`) folyamatábrájának forrása a `source/build.py` fájlban a `DEPLOY_LINE` és az `APPS["deploy"]`.
A generátor ebből készíti a webkomponenst és az ikonokat. A háttér nélküli jelek a `logo/` mappában
`perecix-mark.svg` és `perecix-deploy.svg` néven találhatók, sötét háttérhez a `-dark.svg` végű változatot használd.
A rendszerikonok fájlneve az `icon/` mappában `perecix-icon`, illetve `perecix-deploy` előtaggal kezdődik.

Minden app ugyanúgy írja ki a nevét: az app jele és a „Perecix Safe” felirat együtt egy
logó. Először a Perecix Safe 0.7.1-ben készült el (`perecix-safe`, `app/src/lib/Logo.svelte`).

- **A jel mögött nincs tábla.** A jel színe a mellette álló névé, csak a pont zöld (`#1FA971`, sötétben `#3CCB8B`).
- **Függőlegesen középen áll:** a jel közepe a nagybetűk magasságának közepén van, így fent és lent egyformán nyúlik túl
  rajtuk. Szemre is ellenőrizni kell.
- **A jel magassága:** a nagybetűk 1,5-szerese (rendszerbetűtípusnál 1,094em).
- **A jel vonala:** olyan vastag, mint a félkövér betűk szára (a lakat 200 egységes rajzán 16 egység).
- **Hézag** a jel (a pontjával együtt) és a név között: 0,4em, nagyjából fél nagybetűnyi.
- **Betűsúly:** a „Perecix” félkövér (700), az app neve normál (400).
- Minden méret `em`-ben legyen, így a logó bármekkora méretben ugyanolyan.
- A rendszer ikonjai (tálca, asztal, telefon, böngésző, áruház) megtartják a táblát: ezek önmagukban, ismeretlen háttéren állnak.

## A rendszer ikonjai

Minden app ugyanúgy rajzolja a tálca, az asztal, a telefon és a böngésző ikonját, hogy egymás mellett egy családnak látszódjanak.

- **Tábla:** fekete `#141414`, 200 egység, 46-os lekerekítés. Windowson kitölti a képet, macOS-en és a 128 képpontos
  böngészőikonon nagyjából 5% szegélye van.
- **A zárt alakzat áll középen, a pontja nélkül.** A pont jobbra kilóg. Ha a jel a ponttal együtt kerül középre, balra
  csúszottnak látszik.
- **A jel a 200 egységes rajz 1,25-szöröse,** minden méretben, a kis ikonokhoz nincs külön rajz. Nagyítás előtt a vonal 13 egység
  vastag, a pont sugara 13.
- **Telefon (Android):** a látható részen 1,15-szörös, hogy a kerek maszkba is beleférjen.
- Az `icon/` fájljait a `source/build.py`, az asztali appok `.ico`, `.icns` és PNG fájljait a `source/desktop_icons.py` rajzolja.

## Az appok felületének színei

A gombok és a kijelölések nem a logó zöldjével vagy feketével készülnek, hanem lágyabb zsályazölddel. A Safe a 0.7.1 óta használja.

| Mire | Világos | Sötét |
|---|---|---|
| fő gomb, a szöveg rajta | `#4E7364`, `#FFFFFF` | `#3F5E52`, `#E8F2ED` |
| fő gomb az egérmutató alatt | `#436557` | `#4A6D5F` |
| kijelölt elem, halvány gomb, a szöveg rajta | `#DFEAE4`, `#3A5A4D` | `#2B3D36`, `#A9CDBE` |
| kijelölt sor | `#EFF5F2` | `#232E2A` |
| fókusz, keret, jelölővonal | `#4E7364` | `#7FA997` |
| oldalsáv, a vonala | `#F6F6F4`, `#E6E6E3` | `#17191C`, `#2C3036` |
| szöveg | `#26282B` | `#F2F2EF` |

Minden appnak van világos és sötét témája.

## Az oldal lapjai

A `python3 source/pages.py` készíti a `home/`, `safe/`, `notes/`, `capture/`, `scripts/` oldalt és a `home/` alatti lapokat; az `index.html` és a `design/index.html` kézzel készül, de minden oldal felső menüje a `source/nav.py`-ból jön: egy új appot annak a listájába kell felvenni.
Az eszközlista a Home repójából jön: `python3 source/devices.py ../perecix-home`, aztán `pages.py`.
A fejlesztői oldal és a szerkesztő (`home/dev/`) a Home repójából épül, minden Home-kiadás után: `python3 source/dev_site.py ../perecix-home`.
A `capture/` képeit az app saját szerkesztője készíti egy kitalált boltról: `node source/capture_pictures.mjs` (az első sorai leírják, hogyan).

## Nyitott kérdések

- Hasonló logókra még nem volt keresés.
