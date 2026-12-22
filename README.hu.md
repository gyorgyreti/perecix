# Perecix

A Perecix appcsalád (munkanév) arculati fájljai. In English: [README.md](README.md)

Weboldal: https://gyorgyreti.github.io/perecix/ (`index.html`)

| Mappa | Tartalom |
|---|---|
| `logo/` | a jel és a feliratos logó, világos és sötét (`-dark`) háttérre, átlátszó |
| `icon/` | appikon: lekerekített, és szögletes azokhoz az áruházakhoz, amelyek maguk kerekítik le |
| `animation/` | a logó animációja SVG-ben (egyszer játszódik le) és MP4-ben (hang nélkül) |
| `source/` | a kód, amely mindezt megrajzolja: `python3 build.py`, videóval együtt: `python3 build.py video` |

## Szabályok

- **Két-három szín:** fekete `#141414`, zöld `#1FA971`, háttér. Sötétben: `#F2F2EF`, `#3CCB8B`, `#17191C`.
- **A pont a márkajel.** Egy appikon egy egyszerű vonalrajz és egy pont.
- **A pont a színével és az alakjával együtt jelzi az állapotot:** teli kör = rendben, üres karika = nincs kapcsolat,
  ív = töltés, borostyánsárga háromszög = figyelmeztetés, piros rombusz = hiba.
- **A felirat x-e maga a jel.** A jel sosem áll a szó mellett, csak önmagában vagy a szó utolsó betűjeként.
- **A felirat saját rajz,** ugyanazokból a kerek végű vonalakból, mint a jel (`source/lettering.py`). Betűtípus nincs benne.
- Nincs színátmenet, nincs neonszín.

## Nyitott kérdések

- Hasonló logókra még nem volt keresés.
