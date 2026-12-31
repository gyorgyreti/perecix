"""The bar at the top of every page: the apps, the other pages, the language; under it the pages of Home. Used by pages.py
and home_pages.py; pages written by hand hold it between <!-- bar --> and <!-- /bar -->."""
import re
two = lambda hu, en: f"<span data-hu>{hu}</span><span data-en>{en}</span>"
APPS = [("safe", "Safe", ("Jelszavak a képernyő szélén", "Passwords at the edge of the screen"), None),
        ("notes", "Notes", ("Cetlik minden ablak felett", "Notes above every window"), None),
        ("capture", "Capture", ("Képernyőkép és videó, nyíllal, vágással", "Screenshots and video, with arrows and cuts"), None),
        ("scripts", "Scripts", ("A gép elvégzi, ami mindig ugyanaz", "Your computer does what is always the same"), ("Hamarosan", "Coming soon")),
        ("home", "Home", ("Az egész ház egy helyen", "The whole house in one place"), ("Készül", "In the making"))]
# Every address is in English (George, 2026-12-24); the texts are in both languages.
HOME = [("", "Áttekintés", "Overview"), ("devices", "Eszközök", "Devices"), ("install", "Telepítés", "Installing"), ("dev", "Fejlesztőknek", "Developers")]
MARK = '<perecix-logo variant="mark" aria-hidden="true"></perecix-logo>'


def bar(up, here="", sub=None):
    """`up`: the way to the front page; `here`: the app (or "design") the page is about; `sub`: which page of Home."""
    front = up or "./"
    name = {key: title for key, title, *_ in APPS}.get(here) or (two("Dizájn", "Design") if here == "design" else "")
    now = ' aria-current="page"'
    crumb = f'\n  <a class="here" data-in href="{up}{here}/">{name}</a>' if name else ""
    apps = "\n".join(f'''        <li><a data-in href="{up}{key}/"{now if key == here and not sub else ""}><span class="ic"><perecix-logo variant="{key}" aria-hidden="true"></perecix-logo></span><span><b>{title}</b>{f'<em>{two(*soon)}</em>' if soon else ""}<small>{two(*about)}</small></span></a></li>''' for key, title, about, soon in APPS)
    tabs = "" if here != "home" else '\n<nav class="tabs" aria-label="Home">' + "".join(
        f'<a data-in href="{up}home/{slug + "/" if slug else ""}"{now if slug == (sub or "") else ""}>{two(hu, en)}</a>' for slug, hu, en in HOME) + "</nav>"
    return f'''<!-- bar -->
<div class="bar">
<header>
  <a class="m" data-in href="{front}" aria-label="Perecix"{now if not here else ""}>{MARK}</a>{crumb}
  <button type="button" class="open" id="open" aria-expanded="false" aria-controls="menu"><span>{two("Menü", "Menu")}</span><i aria-hidden="true"></i></button>
  <nav id="menu" aria-label="Perecix">
    <div class="pick">
      <button type="button" id="pick" aria-expanded="false" aria-controls="apps-list">{two("Appok", "Apps")}<svg viewBox="0 0 12 8" width="12" height="8" aria-hidden="true"><path d="M1.5 1.5 6 6l4.5-4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <ul id="apps-list">
{apps}
      </ul>
    </div>
    <a data-in href="{front}#why">{two("Miért Perecix?", "Why Perecix?")}</a>
    <a data-in href="{up}design/"{now if here == "design" else ""}>{two("Dizájn", "Design")}</a>
  </nav>
  <div class="lang"><button type="button" id="hu" lang="hu" aria-label="Magyar" aria-pressed="true">HU</button><button type="button" id="en" lang="en" aria-label="English" aria-pressed="false">EN</button></div>
</header>{tabs}
</div>
<!-- /bar -->'''


def put(text, made):
    """The page with the bar made anew."""
    new, n = re.subn(r"(?s)<!-- bar -->.*?<!-- /bar -->", lambda _: made, text)
    assert n == 1, "the page holds no bar"
    return new
