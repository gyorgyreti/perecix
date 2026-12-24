"""The pages under home/: the devices (from devices.json, see devices.py) and the installation. Made by pages.py."""
import json, os
import nav
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
two = lambda hu, en: f"<span data-hu>{hu}</span><span data-en>{en}</span>"


def shell(slug, title, about, body, up="../../", script=""):
    return f'''<!DOCTYPE html>
<!-- made by source/pages.py -->
<html lang="hu">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title data-title-en="{title[1]}: Perecix Home">{title[0]}: Perecix Home</title>
<meta name="description" content="{about[0]}">
<meta property="og:title" content="{title[0]}: Perecix Home">
<meta property="og:description" content="{about[0]}">
<meta property="og:image" content="https://perecix.hu/icon/perecix-home-512.png">
<link rel="icon" href="{up}icon/perecix-home.svg" type="image/svg+xml">
<link rel="stylesheet" href="{up}site.css">
<link rel="stylesheet" href="{up}bar.css">
</head>
<body class="product sub">
{nav.bar(up, "home", slug)}
<main>
<section class="block top">
  <h1>{two(*title)}</h1>
  <p>{two(*about)}</p>
</section>
{body}
</main>
<script type="module" src="{up}web/perecix-logo.js"></script>
<script src="{up}bar.js"></script>
<script src="{up}site.js"></script>
{script}
</body>
</html>
'''


KINDS = [("light", "Világítás és konnektor", "Lights and plugs"), ("climate", "Klíma és fűtés", "Climate"), ("camera", "Kamera", "Cameras"),
         ("media", "TV és hangszóró", "TV and speakers"), ("energy", "Napelem és áram", "Solar and power"), ("sensor", "Érzékelő", "Sensors"), ("more", "Minden más", "Everything else")]
# driver: name, what it is good for, what it needs, the kinds it is found under
FAMILIES = [
 ("hue", "Philips Hue", ("Lámpák színnel és fényerővel, szobák, jelenetek, mozgásérzékelők és kapcsolók, a Hue Bridge-en át.", "Lights with colour and brightness, rooms, scenes, motion sensors and switches, through the Hue Bridge."), ("Megnyomod a Bridge gombját, és kész.", "Press the button on the Bridge, and that’s it."), "light sensor"),
 ("shelly", "Shelly", ("Relék, konnektorok, dimmerek, redőnyök, fogyasztásmérők és érzékelők, az elsőtől a negyedik generációig.", "Relays, plugs, dimmers, blinds, power meters and sensors, from the first generation to the fourth."), ("Magától megtalálja a hálózaton.", "Found on your network by itself."), "light sensor energy more"),
 ("tapo", "TP-Link Tapo és Kasa|TP-Link Tapo and Kasa", ("Konnektorok, kapcsolók, izzók, LED-csíkok, érzékelők, radiátorszelepek, robotporszívók és kamerák.", "Plugs, switches, bulbs, light strips, sensors, radiator valves, robot vacuums and cameras."), ("A legtöbbhöz a TP-Link-fiókod kell.", "Most need your TP-Link account."), "light climate camera sensor more"),
 ("tuya", "Tuya, Smart Life", ("Konnektorok, lámpák, érzékelők, redőnyök, termosztátok, párásítók és még sok minden, bármilyen márkanév van a dobozon.", "Plugs, lights, sensors, blinds, thermostats, humidifiers and plenty more, whatever brand is on the box."), ("Egyszer kell a Tuya-fiókod a kulcshoz, utána helyben megy.", "Your Tuya account is needed once for the key; after that it works locally."), "light climate sensor more"),
 ("triones", "LED-szalag Bluetooth-szal|Bluetooth LED strips", ("Szín, fényerő és effektek a Triones, HappyLighting és hasonló vezérlőkön. Egy igazi szalagon már próbáltuk.", "Colour, brightness and effects on Triones, HappyLighting and similar controllers. Already tried on a real strip."), ("Nem kell párosítani.", "No pairing."), "light"),
 ("gree", "Gree, Cooper&amp;Hunter", ("Mód, hőfok, ventilátor, lamellák és a szoba hőmérséklete.", "Mode, temperature, fan, louvres and the temperature of the room."), ("Magától megtalálja a hálózaton, fiók nélkül.", "Found on your network by itself, with no account."), "climate"),
 ("midea", "Midea, Comfee, Toshiba, Electrolux", ("Klímák és páramentesítők a Midea wifis moduljával.", "Air conditioners and dehumidifiers with Midea’s Wi-Fi module."), ("Az újabbakhoz egyszer kell a gyári app fiókja.", "Newer ones need the maker’s app account once."), "climate"),
 ("xiaomi", "Xiaomi kamerák|Xiaomi cameras", ("Élőkép, felvétel a saját gépedre, forgatás, éjjellátás, és beszélni is lehet rajta. Felhős előfizetés nem kell hozzá.", "Live picture, recording on your own machine, pan and tilt, night vision, and you can talk through it. No cloud plan needed."), ("A Xiaomi-fiókod kell hozzá.", "Needs your Xiaomi account."), "camera"),
 ("onvif", "ONVIF-kamerák és kapucsengők|ONVIF cameras and doorbells", ("Reolink, Hikvision, Dahua, TP-Link VIGI, Amcrest, Axis és sok más: kép, mozgásjelzés, forgatás, zoom.", "Reolink, Hikvision, Dahua, TP-Link VIGI, Amcrest, Axis and many more: picture, motion alerts, pan, tilt and zoom."), ("A kamera neve és jelszava kell hozzá.", "Needs the camera’s user name and password."), "camera"),
 ("androidtv", "Android TV, Google TV", ("Bekapcsolás, hangerő, csatorna, alkalmazások. A távirányító, ami sosem csúszik a kanapé alá.", "Power, volume, channels, apps. The remote that never slips under the sofa."), ("Beírod a TV-n megjelenő kódot.", "Type in the code the TV shows."), "media"),
 ("cast", "Google Cast", ("Mi szól, milyen hangosan, és megállítás: Nest hangszórón, Chromecaston, Nest Hubon. Be is mondhat valamit az egész háznak.", "What is playing, how loud, and pause: on Nest speakers, Chromecast and Nest Hub. It can make an announcement to the whole house too."), ("Magától megtalálja a hálózaton.", "Found on your network by itself."), "media"),
 ("huawei", "Huawei SUN2000", ("Termelés, fogyasztás, hálózat és a LUNA2000 akkumulátor töltöttsége.", "Production, consumption, the grid and the charge of the LUNA2000 battery."), ("A Smart Dongle-on vagy kábelen át.", "Through the Smart Dongle or a cable."), "energy"),
 ("deye", "Deye", ("Hibrid, hálózati és mikroinverterek: napelem, akkumulátor, a ház fogyasztása.", "Hybrid, string and microinverters: solar, battery, the consumption of the house."), ("A wifis adatgyűjtőn vagy kábelen át.", "Through the Wi-Fi logger or a cable."), "energy"),
 ("fronius", "Fronius", ("Termelés, hálózat, akkumulátor és önellátás a Gen24, Tauro, Symo, Primo, Galvo és Eco inverterekről.", "Production, grid, battery and self-sufficiency from Gen24, Tauro, Symo, Primo, Galvo and Eco inverters."), ("Az inverter címe kell hozzá.", "Needs the inverter’s address."), "energy"),
 ("goodwe", "GoodWe", ("Napelem, akkumulátor, hálózat és a ház fogyasztása.", "Solar, battery, the grid and the consumption of the house."), ("A wifis vagy vezetékes adapterén át.", "Through its Wi-Fi or LAN adapter."), "energy"),
 ("p1", "Okosmérő P1-porttal|Smart meters with a P1 port", ("Mennyi áramot veszel fel és mennyit adsz vissza, közvetlenül a villanyóráról. Az E.ON magyar mérőjét is ismeri.", "How much power you use and return, straight from the electricity meter. It knows E.ON’s Hungarian meter too."), ("P1-kábel vagy hálózati P1-olvasó kell hozzá.", "Needs a P1 cable or a network P1 reader."), "energy"),
 ("ecowitt", "Ecowitt", ("Kinti és benti hőmérséklet, pára, szél, eső a saját időjárás-állomásodról.", "Temperature indoors and out, humidity, wind and rain from your own weather station."), ("Az állomás címe kell hozzá.", "Needs the station’s address."), "sensor"),
 ("itag", "iTag kulcskereső|iTag key finder", ("Megszólaltatod, ha nem találod a kulcsot, és a gombja is elindíthat bármit otthon.", "Make it beep when you can’t find your keys; its button can start anything at home too."), ("Nem kell párosítani.", "No pairing."), "more"),
 ("mamaroo", "4moms mamaRoo", ("A babahinta mozgása, sebessége, hangja és időzítője. Elindítani biztonságból csak ember tudja, automatizmus nem.", "The motion, speed, sound and timer of the baby swing. For safety only a person can start it, never an automation."), ("Nem kell párosítani.", "No pairing."), "more"),
 ("esphome_proxy", "ESPHome Bluetooth-proxy|ESPHome Bluetooth proxy", ("Egy kis ESP32, amellyel a távolabbi bluetoothos LED-szalag is elérhető.", "A small ESP32 that brings distant Bluetooth LED strips within reach."), ("Az ESPHome-kulcsa kell hozzá, ha van.", "Needs its ESPHome key, if it has one."), "more"),
]
TRIED = {"yes": ("Valódi eszközön kipróbálva", "Tried on a real device"), "part": ("Részben kipróbálva", "Partly tried"), "no": ("Eddig csak szimulátoron", "Simulator only so far")}


def family(key, name, good, need, kinds, models):
    hu, _, en = name.partition("|")
    best = "yes" if all(m[2] == "yes" for m in models) else "part" if any(m[2] != "no" for m in models) or key == "triones" else "no"      # the strip's own model name was not written down
    rows = "".join(f'<li{f""" class="{t}" """.rstrip() if t != "no" else ""}>{two(h, e) if h != e else h}{"" if t == "no" else f"""<span class="hid"> ({two(*TRIED[t])})</span>"""}</li>' for h, e, t in models)
    count = two(f"{len(models)} típus", f"{len(models)} models")
    more = f"<details><summary>{count}</summary><ul>{rows}</ul></details>" if len(models) > 1 else ""
    return f'''    <div data-kinds="{kinds}"><dt>{two(hu, en or hu)}<small class="{best}">{two(*TRIED[best])}</small></dt><dd><p>{two(*good)}</p><p>{two(*need)}</p>{more}</dd></div>'''


SEARCH = '''<script>
{const rows=[...document.querySelectorAll('.devices dl>div')],box=document.getElementById('find'),kinds=[...document.querySelectorAll('.kinds button')],none=document.getElementById('none');
const plain=s=>s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');const text=rows.map(r=>plain(r.textContent));let kind='';
const look=()=>{const words=plain(box.value).split(/\\s+/).filter(Boolean);let n=0;
 rows.forEach((r,i)=>{const on=(!kind||r.dataset.kinds.split(' ').includes(kind))&&words.every(w=>text[i].includes(w));r.hidden=!on;n+=on;
  const d=r.querySelector('details');if(d){const li=[...d.querySelectorAll('li')],hit=li.filter(l=>words.length&&words.every(w=>plain(l.textContent).includes(w)));li.forEach(l=>l.classList.toggle('hit',hit.includes(l)));d.open=hit.length>0}});
 none.hidden=n>0};
box.oninput=look;kinds.forEach(b=>b.onclick=()=>{kind=b.dataset.k;kinds.forEach(x=>x.setAttribute('aria-pressed',x===b));look()});
const hint=()=>box.placeholder=box.getAttribute("data-hint-"+root.lang);addEventListener('language',hint);hint();look()}
</script>'''


def devices():
    with open(os.path.join(HERE, "devices.json"), encoding="utf-8") as f:
        models = json.load(f)
    known = [f[0] for f in FAMILIES]
    assert sorted(known) == sorted(models), f"home_pages.FAMILIES and devices.json differ: {set(known) ^ set(models)}"
    kinds = f'<button type="button" data-k="" aria-pressed="true">{two("Mind", "All")}</button>' + "".join(f'<button type="button" data-k="{k}" aria-pressed="false">{two(h, e)}</button>' for k, h, e in KINDS)
    body = f'''<section class="block devices">
  <label class="find"><span class="hid">{two("Keresés", "Search")}</span><input id="find" type="search" autocomplete="off" data-hint-hu="Márka vagy típus" data-hint-en="Brand or model"></label>
  <div class="kinds">{kinds}</div>
  <dl>
{chr(10).join(family(*f, models[f[0]]) for f in FAMILIES)}
  </dl>
  <p id="none" hidden>{two("Ez még nincs a listán. Folyamatosan bővül, nézz vissza később.", "Not on the list yet. It keeps growing, so do come back.")} <a data-in href="../dev/">{two("Programozol? Bekötheted te is.", "Do you code? You can add it yourself.")}</a></p>
  <p class="src">{two("A Home még készül. Minden típust szimulátoron próbálunk végig, és a listán jelöljük, mit láttunk már igazi eszközön is működni. A terméknevek a tulajdonosaikéi.", "Home is still in the making. Every model is tried on a simulator, and the list marks what we have seen working on a real device too. Product names belong to their owners.")}</p>
</section>
<section class="next"><div><h3>{two("Megvan a tiéd?", "Found yours?")}</h3><p>{two("Nézd meg, mi kell a Home-hoz, és hogyan kerül majd a gépedre.", "See what Home needs, and how it will get onto your machine.")}</p><nav><a data-in href="../install/">{two("Telepítés", "Installing")}</a><a data-in href="../">Home</a><a data-in href="../../">Perecix</a></nav></div></section>'''
    return shell("devices", ("Eszközök", "Devices"), ("Ami már otthon van, azzal kezdd. Írd be, mid van, és kiderül, mit kezd vele a Home.", "Start with what you already have. Type it in and see what Home can do with it."), body, script=SEARCH)


NEED = [
 (("Egy gép, ami mindig megy", "A machine that is always on"), ("Raspberry Pi, vagy egy windowsos, maces vagy linuxos számítógép. Ez viszi az otthonodat, ezért ne legyen kikapcsolva.", "A Raspberry Pi, or a Windows, Mac or Linux computer. It runs your home, so it should stay on.")),
 (("Az otthoni hálózatod", "Your home network"), ("A gép ugyanazon a hálózaton legyen, mint az eszközeid. A routeren nem kell semmit átállítani.", "The machine should be on the same network as your devices. Nothing to change on the router.")),
 (("Egy böngésző", "A browser"), ("Telefonon, tableten vagy számítógépen. Külön app nem kell hozzá.", "On a phone, a tablet or a computer. No separate app needed.")),
]
STEPS = [
 (("Kiválasztod a gépet", "Pick the machine"), ("Az első gép lesz az otthonod központja. Ha később többet is beállítasz, bármelyik átveheti ezt a szerepet.", "The first machine becomes the hub of your home. Add more later, and any of them can take over that role.")),
 (("Létrehozod a fiókodat", "Create your account"), ("Böngészőben, a saját gépeden. A fiók is ott marad, nem nálunk.", "In the browser, on your own machine. The account stays there, not with us.")),
 (("Megkeresi az eszközeidet", "It finds your devices"), ("Sok eszközt magától megtalál a hálózaton. A többihez egy cím, egy kód vagy a gyári fiókod kell.", "It finds many devices on the network by itself. The rest need an address, a code or the maker’s account.")),
 (("Meghívod a családot", "Invite the family"), ("Mindenki saját belépést kap, és te döntöd el, ki mihez nyúlhat.", "Everyone gets their own sign-in, and you decide who can touch what.")),
]
CARE = [
 (("Hogyan tehetek hozzá még egy gépet?", "How do I add another machine?"), ("A felületen kérsz egy párosító kódot, és az új gépen lefuttatod a megjelenő parancsot. A kód 15 percig él. A gép saját Pythont kap, a rendszeredhez nem nyúl.", "Ask for a pairing code on the screen and run the command it shows on the new machine. The code lives for 15 minutes. The machine gets its own Python; your system is left alone.")),
 (("Mi történik, ha leáll a központ?", "What if the hub stops?"), ("Három géptől egy másik magától átveszi a szerepét, pár másodperc alatt. Ha csak egy vagy két géped van, neked kell újraindítani, vagy a másikat központtá tenni.", "With three machines or more, another takes over by itself within seconds. With only one or two, you restart it yourself, or make the other one the hub.")),
 (("Ki frissíti?", "Who updates it?"), ("A további gépek maguktól követik a központ verzióját. Ha az új változat nem indul el, visszaállnak az előzőre.", "The other machines follow the hub’s version by themselves. If a new version does not start, they go back to the previous one.")),
 (("Van biztonsági mentés?", "Is there a backup?"), ("Igen, egyetlen fájlba letöltheted a központ adatait. Titkok is vannak benne, ezért tedd biztos helyre.", "Yes, you can download the hub’s data in a single file. It holds secrets too, so keep it somewhere safe.")),
 (("Elérem az utcáról is?", "Can I reach it from outside?"), ("Ez még készül. A titkosítás a böngésződ és az otthoni géped között lesz, a közvetítő szerver nem lát bele.", "That is still in the making. The encryption will run between your browser and your machine at home; the relay server cannot look inside.")),
 (("Eszköz nélkül is kipróbálhatom?", "Can I try it without devices?"), ("Igen. Felvehetsz szimulált lámpát, klímát vagy kamerát, és mindent úgy kapcsolhatsz, mintha igazi lenne.", "Yes. Add a simulated lamp, air conditioner or camera, and use everything as if it were real.")),
]


def installing():
    dl = lambda items: "\n".join(f"    <div><dt>{two(*t)}</dt><dd>{two(*d)}</dd></div>" for t, d in items)
    films = "\n  ".join(f'<video class="demo" data-{l} src="video-{l}.mp4" poster="video-{l}.jpg" preload="none" playsinline controls></video>' for l in ("hu", "en"))
    body = f'''<section class="block first">
  <p class="note"><b>{two("Még nem tölthető le.", "Not available for download yet.")}</b> {two("A Home most készül. Ezen az oldalon megnézheted, mire lesz szükséged, és ha kész, a telepítője is ide kerül.", "Home is in the making. This page shows what you will need, and its installer will be here once it is ready.")}</p>
  <h3>{two("Ami kell hozzá", "What you need")}</h3>
  <dl>
{dl(NEED)}
  </dl>
</section>
<section class="block" id="video">
  <h3>{two("Nézd végig videón.", "Watch it from start to finish.")}</h3>
  <p>{two("Így kerül majd a Home egy Raspberry Pi-re, lépésről lépésre. A képfájl, amelyet a videó letölt, még nincs kint. Ha kész, itt találod.", "How Home will get onto a Raspberry Pi, step by step. The image the video downloads is not out yet. Once it is ready, you will find it here.")}</p>
  {films}
  <script>addEventListener('language',()=>document.querySelectorAll('video.demo').forEach(v=>v.pause()))</script>
</section>
<section class="block">
  <h3>{two("Így megy majd", "How it will go")}</h3>
  <dl class="steps">
{dl(STEPS)}
  </dl>
</section>
<section class="block">
  <h3>{two("Jó tudni", "Good to know")}</h3>
  <dl>
{dl(CARE)}
  </dl>
</section>
<section class="next"><div><h3>{two("Mivel kezdenéd?", "What would you start with?")}</h3><p>{two("Nézd meg, melyik eszközeidet ismeri már a Home.", "See which of your devices Home already knows.")}</p><nav><a data-in href="../devices/">{two("Eszközök", "Devices")}</a><a data-in href="../">Home</a><a data-in href="../../">Perecix</a></nav></div></section>'''
    return shell("install", ("Telepítés", "Installing"), ("Egyetlen gép viszi az egész házat. A többihez elég egy böngésző.", "One machine runs the whole house. For the rest, a browser is enough."), body)


# The old Hungarian addresses lead to the new ones, with the language and the place on the page kept.
MOVED = {"home/eszkozok": "../devices/", "home/telepites": "../install/"}


def moved(to):
    return f'''<!DOCTYPE html>
<!-- made by source/pages.py -->
<html lang="hu"><head><meta charset="utf-8"><title>Perecix Home</title><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><script>location.replace('{to}' + location.search + location.hash)</script><meta http-equiv="refresh" content="1;url={to}"></head>
<body><a href="{to}">Perecix Home</a></body></html>
'''


def make():
    """Writes the pages, gives back their paths."""
    pages = {"home/devices/index.html": devices(), "home/install/index.html": installing()}
    for path, text in pages.items():
        os.makedirs(os.path.join(ROOT, os.path.dirname(path)), exist_ok=True)
        with open(os.path.join(ROOT, path), "w", encoding="utf-8") as f:
            f.write(text)
    for path, to in MOVED.items():
        os.makedirs(os.path.join(ROOT, path), exist_ok=True)
        with open(os.path.join(ROOT, path, "index.html"), "w", encoding="utf-8") as f:
            f.write(moved(to))
    return list(pages)
