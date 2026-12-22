"""Makes the pages of the three apps (home/, safe/, notes/) from the texts below: python3 source/pages.py"""
import os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
two = lambda hu, en: f"<span data-hu>{hu}</span><span data-en>{en}</span>"

MADE = ("Készül", "In the making")
US = "Perecix "
APPS = {
 "home": dict(
  claim=("Az egész otthonod egy helyen. A te gépeden.", "Your whole home in one place. On your machine."),
  about=("Klíma, lámpa, konnektor, kamera, időjárás-állomás, több gyártótól, egy felületen.", "Air conditioners, lights, plugs, cameras and weather stations from different makers, on one screen."),
  story=[("default", "Minden csendes.", "All quiet."), ("warning", "Nyitva maradt egy ablak.", "A window was left open."), ("ok", "Becsuktad. Rendben.", "You closed it. All fine.")],
  fine=("Raspberry Pi, Mac, Linux. Böngészőből, telefonról is.", "Raspberry Pi, Mac, Linux. From any browser, your phone too."),
  demo=("Ha az egyik gép leáll, egy másik folytatja.", "If one machine stops, another carries on.",
        "A központ nem egy doboz, hanem egy szerep. Három géptől kezdve magától átkerül egy másikra, ha a mostani kiesik. Kapcsold ki azt, amelyiken a pont van.",
        "The central is not a box but a role. With three or more machines it moves to another by itself when the current one fails. Switch off the one with the dot."),
  why_title=("Amiben erős", "What it is good at"),
  why=[(("Helyben vezérel", "Controls locally"), ("Minden eszközt a saját helyi nyelvén szólít meg, ahol lehet. Felhőt csak ott használ, ahol nincs más út.", "It talks to every device in its own local language wherever possible. It uses a cloud only where there is no other way.")),
       (("Nem egyetlen gépen múlik", "Does not hang on one machine"), ("A felhasználók, a jelenetek és a szabályok több gépen is megvannak.", "Users, scenes and rules are kept on several machines.")),
       (("Eszköz nélkül is kipróbálható", "Try it without devices"), ("Szimulált lámpát, klímát vagy kamerát is hozzáadhatsz, és megnézheted, tetszik-e.", "Add a simulated lamp, air conditioner or camera and see whether you like it.")),
       (("Az egész családé", "For the whole family"), ("Megadhatod, ki melyik eszközt láthatja és kapcsolhatja.", "Decide who can see and switch which device.")),
       (("Falra is való", "At home on the wall"), ("Tableten vagy tévén saját képernyőket rendezhetsz el, éjszakai sötétítéssel.", "Arrange your own screens on a tablet or a TV, dimmed at night."))],
  cols=["Home Assistant", "Apple Home"],
  rows=[(("Min fut", "Runs on"), ("Raspberry Pi, Mac, Linux", "Raspberry Pi, Mac, Linux"), [("Raspberry Pi vagy mini PC saját rendszerrel, vagy konténerben, virtuális gépben", "A Raspberry Pi or mini PC with its own system, or in a container or virtual machine"), ("Apple-eszközök; távoli eléréshez és automatizáláshoz otthoni központ (HomePod, HomeView, Apple TV)", "Apple devices; a home hub (HomePod, HomeView, Apple TV) for remote access and automations")], set()),
        (("Ha a központ kiesik", "If the central fails"), ("Három géptől egy másik magától átveszi", "With three machines another takes over by itself"), [("Beépített átvételt nem találtunk, a közösség évek óta kéri", "We found no built-in takeover; the community has asked for it for years"), ("Az aktív központot magától választja ki, ha több van", "Picks the active hub by itself if there are several")], {0}),
        (("Eszközkínálat", "Devices"), ("20 meghajtó, a többségük még kísérleti", "20 drivers, most of them still experimental"), [("Több mint 1600 integráció", "More than 1,600 integrations"), ("HomeKit- és Matter-eszközök", "HomeKit and Matter accessories")], {1}),
        (("Matter", "Matter"), ("Még nincs", "Not yet"), [("Van", "Yes"), ("Van", "Yes")], {1, 2}),
        (("Telefonon", "On your phone"), ("Böngészőből", "In the browser"), [("Saját app Androidra és iOS-re", "Its own app for Android and iOS"), ("Beépítve az iPhone-ba", "Built into the iPhone")], {1, 2})],
  other=[(("Home Assistant", "sok és sokféle eszközöd van, vagy Zigbee- és Matter-eszközöket használsz. A kínálata messze a legnagyobb, és ma is kész termék."), ("Home Assistant", "you have many different devices, or use Zigbee and Matter. Its range is by far the largest, and it is a finished product today.")),
         (("Apple Home", "a családban mindenkinek iPhone-ja van, és minden eszközöd ismeri a HomeKitet vagy a Mattert."), ("Apple Home", "everyone in the family has an iPhone and all your devices know HomeKit or Matter."))],
  src=[("Home Assistant", "https://www.home-assistant.io/"), ("Home Assistant: telepítés", "https://www.home-assistant.io/installation/"), ("Home Assistant: kérés az átvételre", "https://github.com/orgs/home-assistant/discussions/3291"), ("Home Assistant Companion", "https://companion.home-assistant.io/"), ("Apple: otthoni központ", "https://support.apple.com/en-us/102557")]),
 "safe": dict(
  claim=("A jelszavaid kéznél. Lezárva.", "Your passwords at hand. Locked."),
  about=("Jelszókezelő, amely a képernyő szélén vár. Egy mozdulat, és nálad van a jelszó.", "A password manager that waits at the edge of your screen. One move and you have the password."),
  story=[("default", "Zárva, a helyén.", "Locked, in its place."), ("error", "Az egyik jelszavad kiszivárgott.", "One of your passwords has leaked."), ("ok", "Lecserélted. Újra biztonságos.", "You changed it. Safe again.")],
  fine=("Windows, macOS, Android.", "Windows, macOS, Android."),
  demo=("Ott van a szélén. Ennyi.", "It is right there at the edge. That is all.",
        "Vidd az egeret a jobb szélen lévő fülre, vagy koppints rá. Ezek kitalált fiókok, a gombok itt nem másolnak semmit.",
        "Move the mouse to the tab on the right edge, or tap it. These accounts are made up and the buttons here copy nothing."),
  why_title=("Amiben erős", "What it is good at"),
  why=[(("Mindig egy mozdulatra", "Always one move away"), ("Nem kell ablakot keresned vagy appot váltanod. A fül bármelyik monitor bármelyik szélén ülhet.", "No window to find, no app to switch to. The tab can sit on any edge of any monitor.")),
       (("Nálunk nincs belőle semmi", "We hold none of it"), ("Nincs Perecix-fiók és nincs Perecix-szerver. A széf titkosítva megy a saját Google Drive-od rejtett mappájába.", "There is no Perecix account and no Perecix server. The vault goes encrypted into a hidden folder of your own Google Drive.")),
       (("Komoly titkosítás", "Serious encryption"), ("Argon2id a mesterjelszóhoz, XChaCha20-Poly1305 a tartalomhoz. A mesterjelszó nem hagyja el a gépedet.", "Argon2id for the master password, XChaCha20-Poly1305 for the content. The master password never leaves your machine.")),
       (("Szól, ha baj van", "Tells you when something is wrong"), ("Megmutatja a gyenge, ismételt, lejárt és kiszivárgott jelszavakat.", "It shows weak, repeated, expired and leaked passwords.")),
       (("Nem felejti ott a vágólapon", "Leaves nothing in the clipboard history"), ("A másolt jelszó kimarad a Windows vágólap-előzményeiből, és kérésre magától törlődik.", "A copied password stays out of the Windows clipboard history, and can clear itself.")),
       (("Könnyű átköltözni", "Easy to move in"), ("KeePass, Bitwarden, 1Password, LastPass, Chrome, Edge és Firefox jelszavait is beolvassa.", "It reads passwords from KeePass, Bitwarden, 1Password, LastPass, Chrome, Edge and Firefox."))],
  cols=["Bitwarden", "1Password", "KeePassXC"],
  rows=[(("Hol van a széf", "Where the vault is"), ("A gépeiden és a saját Google Drive-odon", "On your machines and your own Google Drive"), [("A Bitwarden szerverein, vagy a sajátodon", "On Bitwarden’s servers, or your own"), ("Az 1Password szerverein", "On 1Password’s servers"), ("Egy fájlban, ahová te teszed", "In a file, wherever you put it")], set()),
        (("Szinkron", "Sync"), ("Beépítve", "Built in"), [("Beépítve", "Built in"), ("Beépítve", "Built in"), ("Nincs beépítve, felhős mappával megoldható", "Not built in; works through a cloud folder")], {0, 1, 2}),
        (("Gyors elérés", "Quick access"), ("Fül a képernyő szélén", "A tab at the edge of the screen"), [("App és böngészőbővítmény", "App and browser extension"), ("Quick Access ablak és bővítmény", "Quick Access window and extension"), ("App és bővítmény", "App and extension")], {0, 2}),
        (("2FA-kódok", "2FA codes"), ("Igen", "Yes"), [("Prémium csomagban", "In the premium plan"), ("Igen", "Yes"), ("Igen", "Yes")], {0, 2, 3}),
        (("Passkey", "Passkeys"), ("Még nincs", "Not yet"), [("Igen", "Yes"), ("Igen", "Yes"), ("Igen, a bővítménnyel", "Yes, with the extension")], {1, 2, 3}),
        (("iPhone", "iPhone"), ("Még nincs", "Not yet"), [("Igen", "Yes"), ("Igen", "Yes"), ("Saját app nincs, mást ajánl", "No app of its own; recommends others")], {1, 2}),
        (("Független biztonsági vizsgálat", "Independent security audit"), ("Még nem volt", "None yet"), [("Rendszeres", "Regular"), ("Rendszeres", "Regular"), ("Volt", "Has been done")], {1, 2, 3})],
  other=[(("Bitwarden", "iPhone-od is van, passkeyt használsz, vagy fontos, hogy független szakértők már átvizsgálták."), ("Bitwarden", "you also have an iPhone, use passkeys, or want something independent experts have already checked.")),
         (("1Password", "kész, mindenhol elérhető megoldást szeretnél, és nem gond az előfizetés."), ("1Password", "you want something finished that works everywhere and don’t mind a subscription.")),
         (("KeePassXC", "semmilyen felhőt nem akarsz, és szívesen intézed magad a másolást a gépek között."), ("KeePassXC", "you want no cloud at all and are happy to move the file between machines yourself."))],
  src=[("Bitwarden: csomagok", "https://bitwarden.com/help/password-manager-plans/"), ("Bitwarden: 2FA-kódok", "https://bitwarden.com/help/integrated-authenticator/"), ("Bitwarden: vizsgálatok", "https://bitwarden.com/compliance/"), ("1Password: csomagok", "https://1password.com/pricing/personal"), ("1Password: Quick Access", "https://support.1password.com/quick-access/"), ("1Password: vizsgálatok", "https://support.1password.com/security-assessments/"), ("KeePassXC: dokumentáció", "https://keepassxc.org/docs/"), ("KeePassXC: vizsgálat", "https://keepassxc.org/assets/pdf/Synacktiv-ANSSI-CSPN-KeePassXC-RTE-v1.3.pdf")]),
 "notes": dict(
  claim=("Cetlik, amik szem előtt maradnak.", "Notes that stay in sight."),
  about=("Nem egy app, amit meg kell nyitni. Ott van a képernyődön, minden ablak felett.", "Not an app you have to open. It is on your screen, above every window."),
  story=[("default", "Ott van, ahol hagytad.", "Right where you left it."), ("updating", "Írtál rá. Megy a másik gépedre.", "You wrote on it. On its way to your other machine."), ("ok", "Mindenhol ugyanaz.", "The same everywhere.")],
  fine=("Windows, macOS.", "Windows, macOS."),
  demo=("Fogd meg. Írj rá.", "Grab one. Write on it.",
        "Pont így működik az asztalodon is. A csíkjánál fogva húzhatod, a szövegébe beleírhatsz. Itt semmi nem mentődik.",
        "It works just like this on your desktop. Drag it by the strip, type into the text. Nothing is saved here."),
  why_title=("Amiben erős", "What it is good at"),
  why=[(("Mindig felül", "Always on top"), ("Bármit nyitsz meg, a cetli ott marad előtted. Amelyiknél nem kell, ott kikapcsolod.", "Whatever you open, the note stays in front of you. Turn it off for the ones that don’t need it.")),
       (("Nincs útban", "Never in the way"), ("Átkattintható módban az egér átmegy rajta, és a cetli átlátszóvá válik.", "In click-through mode the mouse passes through and the note turns transparent.")),
       (("Egy gombbal eltűnik", "Gone with one shortcut"), ("Képernyőmegosztás előtt mindet elrejted, aztán pontosan ugyanúgy visszajönnek.", "Hide them all before sharing your screen, and bring them back exactly as they were.")),
       (("Minden gépen a maga helyén", "In its own place on every machine"), ("A szöveg közös, a hely gépenként külön. Négy monitoron máshol ül, mint a laptopon.", "The text is shared, the place is kept per machine. It sits elsewhere on four monitors than on a laptop.")),
       (("Úgy néz ki, ahogy szeretnéd", "Looks the way you like"), ("Szín, méret, betűméret, átlátszóság, sőt el is forgathatod. Ha szétszaladtak, egy gombbal rendbe rakod.", "Colour, size, text size, transparency, and you can even tilt it. If they are all over the place, one button tidies them."))],
  cols=["Sticky Notes (Windows)", "Stickies (Mac)", "Google Keep"],
  rows=[(("Minden ablak felett", "Above every window"), ("Igen, cetlinként állítható", "Yes, set for each note"), [("Nem", "No"), ("Igen, cetlinként állítható", "Yes, set for each note"), ("Nem, böngészőben vagy telefonon fut", "No, it runs in the browser or on the phone")], {0, 2}),
        (("Windowson és Macen", "On Windows and Mac"), ("Mindkettőn, ugyanúgy", "On both, the same way"), [("Windowson; máshol a OneNote-ban vagy a weben", "On Windows; elsewhere in OneNote or on the web"), ("Csak Macen", "Mac only"), ("Böngészőben mindkettőn", "On both, in the browser")], {0, 3}),
        (("Szinkron a gépek között", "Sync between machines"), ("A saját Google Drive-odon át", "Through your own Google Drive"), [("Microsoft-fiókkal", "With a Microsoft account"), ("A leírása nem említi", "Its guide does not mention it"), ("Google-fiókkal", "With a Google account")], {0, 1, 3}),
        (("Telefonon", "On your phone"), ("Még nincs", "Not yet"), [("A OneNote appban", "In the OneNote app"), ("Nincs", "No"), ("Saját app", "Its own app")], {1, 3}),
        (("Emlékeztető", "Reminders"), ("Tervezzük", "Planned"), [("A leírása nem említi", "Its guide does not mention it"), ("A leírása nem említi", "Its guide does not mention it"), ("Van", "Yes")], {3}),
        (("Közös cetli másokkal", "Sharing with others"), ("Nincs", "No"), [("Telefonról elküldhető", "Can be sent from a phone"), ("A leírása nem említi", "Its guide does not mention it"), ("Közösen szerkeszthető", "Can be edited together")], {3})],
  other=[(("Sticky Notes", "csak Windowst használsz, és nem baj, ha egy másik ablak eltakarja."), ("Sticky Notes", "you only use Windows and don’t mind another window covering it.")),
         (("Stickies", "egyetlen Maced van. Ott van rajta, és lebegni is tud."), ("Stickies", "you have a single Mac. It is already there, and it can float.")),
         (("Google Keep", "telefonon is kell, emlékeztetőt kérsz, vagy másokkal közösen írnátok."), ("Google Keep", "you need it on your phone, want reminders, or write notes together with others."))],
  src=[("Microsoft: Sticky Notes", "https://support.microsoft.com/en-us/windows/apps/stickynotes/get-started-with-sticky-notes"), ("Microsoft: más eszközökön", "https://support.microsoft.com/en-us/windows/apps/stickynotes/see-your-sticky-notes-on-other-devices-and-the-web"), ("Apple: Stickies", "https://support.apple.com/guide/stickies/welcome/mac"), ("Google Keep", "https://support.google.com/keep/answer/2888240"), ("Google Keep: emlékeztetők", "https://support.google.com/keep/answer/3187168"), ("Google Keep: megosztás", "https://support.google.com/keep/answer/6101196")]),
}
SRC_EN = {"telepítés": "installation", "kérés az átvételre": "request for takeover", "otthoni központ": "home hub", "csomagok": "plans", "vizsgálatok": "audits", "vizsgálat": "audit", "dokumentáció": "documentation", "más eszközökön": "on other devices", "emlékeztetők": "reminders", "megosztás": "sharing", "2FA-kódok": "2FA codes"}

DEMO = {
 "home": '''<div class="demo"><div class="nodes" id="nodes">''' + "".join(f'<button type="button" class="node{" lead" if i == 0 else ""}" aria-pressed="true"><b>{two(h, e)}</b><small></small><i></i></button>' for i, (h, e) in enumerate((("Nappali", "Living room"), ("Padlás", "Attic"), ("Műhely", "Workshop")))) + '''</div><p class="say" id="say" role="status"></p></div>
<script>addEventListener('DOMContentLoaded',()=>{const N=[...$('nodes').children],L={hu:{lead:'Ez most a központ',on:'Készen áll',off:'Kikapcsolva',calm:'Minden rendben, az otthonod működik.',move:'Kiesett a központ. A többiek választanak…',took:n=>'A '+n+' vette át. Minden megy tovább.',low:'Egyetlen gép maradt. Átvenni már nincs kinek, kapcsolj vissza egyet.'},en:{lead:'This is the central now',on:'Standing by',off:'Switched off',calm:'All fine, your home is working.',move:'The central is gone. The others are choosing…',took:n=>'The '+n.toLowerCase()+' took over. Everything carries on.',low:'Only one machine is left. No one can take over, so switch one back on.'}};
let on=[1,1,1],lead=0,msg='calm',timer;const name=i=>N[i].querySelector('b [data-'+root.lang+']').textContent;
const show=()=>{const t=L[root.lang];N.forEach((n,i)=>{n.classList.toggle('off',!on[i]);n.classList.toggle('lead',i===lead);n.setAttribute('aria-pressed',!!on[i]);n.querySelector('small').textContent=!on[i]?t.off:i===lead?t.lead:t.on});$('say').textContent=msg==='took'?t.took(name(lead)):t[msg]};
N.forEach((n,i)=>n.onclick=()=>{on[i]=on[i]?0:1;const up=on.filter(Boolean).length;
 if(lead<0||!on[lead]){lead=-1;clearTimeout(timer);if(up>=2){msg='move';timer=setTimeout(()=>{lead=on.findIndex(Boolean);msg='took';show()},1100)}else msg='low'}else msg=up<2?'low':'calm';show()});
addEventListener('language',show);show()})</script>''',
 "safe": '''<div class="demo screen" id="screen"><div class="win">''' + two("Épp dolgozol valamin.", "You are in the middle of something.") + '''</div><button type="button" class="tab" id="tab" aria-expanded="false" aria-controls="panel" aria-label="Safe"></button><div class="panel" id="panel">''' + "".join(f'<div><span>{two(h, e)}<small>{u}</small></span><button type="button" data-copy>{two("Másolás", "Copy")}</button></div>' for h, e, u in (("Levelezés", "Mail", "anna@example.com"), ("Bank", "Bank", "anna.minta"), ("Filmek", "Movies", "anna@example.com"), ("Könyvtár", "Library", "10482"))) + '''</div></div>
<script>addEventListener('DOMContentLoaded',()=>{const s=$('screen'),t=$('tab'),p=$('panel');let timer,pinned=false;const open=o=>{clearTimeout(timer);s.classList.toggle('open',o);t.setAttribute('aria-expanded',o)};
[t,p].forEach(e=>{e.addEventListener('pointerenter',v=>v.pointerType==='mouse'&&open(true));e.addEventListener('pointerleave',v=>{if(v.pointerType==='mouse'&&!pinned)timer=setTimeout(()=>open(false),250)})});
t.onclick=()=>{pinned=!pinned;open(pinned)};s.addEventListener('keydown',e=>{if(e.key==='Escape'){pinned=false;open(false);t.focus()}});
p.querySelectorAll('[data-copy]').forEach(b=>{const h=b.innerHTML;b.onclick=()=>{b.classList.add('done');b.innerHTML='<span data-hu>Kész</span><span data-en>Done</span>';setTimeout(()=>{b.classList.remove('done');b.innerHTML=h},1500)}})})</script>''',
 "notes": '''<div class="demo board" id="board">''' + "".join(f'<div class="note n{i + 1}"><div class="bar"></div><div contenteditable="true" role="textbox" aria-multiline="true" spellcheck="false" data-text-hu="{h}" data-text-en="{e}">{h}</div></div>' for i, (h, e) in enumerate((("Kenyér, tej, elem", "Bread, milk, batteries"), ("Péntekig visszahívni a szerelőt", "Call the plumber back by Friday"), ("Ide írj valamit", "Write something here")))) + '''</div>
<script>addEventListener('DOMContentLoaded',()=>{const b=$('board');let top=3;b.querySelectorAll('.note').forEach(n=>{const bar=n.firstChild,text=n.lastChild;let d;text.addEventListener('input',()=>text.dataset.own=1);
text.addEventListener('paste',e=>{e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain'))});
n.addEventListener('pointerdown',()=>n.style.zIndex=++top);
bar.onpointerdown=e=>{e.preventDefault();bar.setPointerCapture(e.pointerId);d=[e.clientX-n.offsetLeft,e.clientY-n.offsetTop]};
bar.onpointermove=e=>{if(!d)return;n.style.left=Math.max(0,Math.min(b.clientWidth-n.offsetWidth,e.clientX-d[0]))+'px';n.style.top=Math.max(0,Math.min(b.clientHeight-n.offsetHeight,e.clientY-d[1]))+'px'};bar.onpointerup=bar.onpointercancel=()=>d=null});
const tell=()=>b.querySelectorAll('[contenteditable]').forEach(t=>{if(!t.dataset.own)t.textContent=t.getAttribute('data-text-'+root.lang)});addEventListener('language',tell);tell()})</script>''',
}


def page(key, a):
    name = key.capitalize()
    story = "\n".join(f'      <li><button type="button" data-s="{s}">{two(h, e)}</button></li>' for s, h, e in a["story"])
    why = "\n".join(f"    <div><dt>{two(*t)}</dt><dd>{two(*d)}</dd></div>" for t, d in a["why"])
    head = f'<th scope="col" role="columnheader"><span hidden>-</span></th><th scope="col" role="columnheader" class="us">{US}{name}</th>' + "".join(f'<th scope="col" role="columnheader">{c}</th>' for c in a["cols"])
    rows = ""
    names = [US + name] + a["cols"]
    for title, us, others, strong in a["rows"]:      # strong: who is good at this, 0 is us
        rows += f'<tr role="row"><th scope="row" role="rowheader">{two(*title)}</th>' + "".join(
            f'<td role="cell" data-name="{names[i]}" class="{"us " if i == 0 else ""}{"best" if i in strong else ""}">{two(*c)}</td>' for i, c in enumerate([us] + others)) + "</tr>\n"
    other = "\n".join(f"    <li><span data-hu><b>{h[0]}</b>, ha {h[1]}</span><span data-en><b>{e[0]}</b> if {e[1]}</span></li>" for h, e in a["other"])

    def source(t, u):
        base, _, rest = t.partition(": "); en = f"{base}: {SRC_EN.get(rest, rest)}" if rest else t
        return f'<a href="{u}">{two(t, en)}</a>'
    others = "".join(f'<a data-in href="../{k}/">{k.capitalize()}</a>' for k in APPS if k != key)
    return f'''<!DOCTYPE html>
<!-- made by source/pages.py -->
<html lang="hu">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title data-title-en="Perecix {name}: {a["claim"][1]}">Perecix {name}: {a["claim"][0]}</title>
<meta name="description" content="{a["claim"][0]} {a["about"][0]}">
<meta property="og:title" content="Perecix {name}">
<meta property="og:description" content="{a["claim"][0]}">
<meta property="og:image" content="https://gyorgyreti.github.io/perecix/icon/perecix-{key}-512.png">
<link rel="icon" href="../icon/perecix-{key}.svg" type="image/svg+xml">
<link rel="stylesheet" href="../site.css">
</head>
<body class="product">
<header>
  <a class="m" data-in href="../" aria-label="Perecix"><perecix-logo variant="mark" aria-hidden="true"></perecix-logo></a>
  {"".join(f'<a class="x" data-in href="../{k}/"{" aria-current=page" if k == key else ""}>{k.capitalize()}</a>' for k in APPS)}
  <div class="lang"><button type="button" id="hu" lang="hu" aria-label="Magyar" aria-pressed="true">HU</button><button type="button" id="en" lang="en" aria-label="English" aria-pressed="false">EN</button></div>
</header>
<main>
<section class="app">
  <div class="tile"><perecix-logo variant="{key}"></perecix-logo></div>
  <div>
    <span class="soon">{two(*MADE)}</span>
    <h1>{name}</h1>
    <p>{two(*a["claim"])}</p>
    <p class="d">{two(*a["about"])}</p>
    <ol class="story">
{story}
    </ol>
    <p class="fine">{two(*a["fine"])}</p>
  </div>
</section>
<section class="block">
  <h3>{two(a["demo"][0], a["demo"][1])}</h3>
  <p>{two(a["demo"][2], a["demo"][3])}</p>
  {DEMO[key]}
</section>
<section class="block">
  <h3>{two(*a["why_title"])}</h3>
  <dl>
{why}
  </dl>
</section>
<section class="block">
  <h3>{two("Mások mellett", "Next to the others")}</h3>
  <p>{two("A saját oszlopunk a mostani, készülő változatot írja le.", "Our own column describes the version in the making.")}</p>
  <p class="key">{two("Ebben erős.", "Strong at this.")}</p>
  <div class="cmp"><table role="table"><thead role="rowgroup"><tr role="row">{head}</tr></thead><tbody role="rowgroup">
{rows}</tbody></table></div>
  <p class="src">{two("Források, 2026. december 22-i állapot:", "Sources, as of 22 December 2026:")} {", ".join(source(*s) for s in a["src"])}. {two("A terméknevek a tulajdonosaikéi.", "Product names belong to their owners.")}</p>
</section>
<section class="block">
  <h3>{two("Válassz inkább mást, ha", "Choose something else if")}</h3>
  <ul class="other">
{other}
  </ul>
</section>
<section class="next"><div><h3>{two("Nézd meg a többit is.", "See the others too.")}</h3><nav>{others}<a data-in href="../">Perecix</a></nav></div></section>
</main>
<script type="module" src="../web/perecix-logo.js"></script>
<script src="../site.js"></script>
</body>
</html>
'''


for key, a in APPS.items():
    os.makedirs(os.path.join(ROOT, key), exist_ok=True)
    with open(os.path.join(ROOT, key, "index.html"), "w") as f:
        f.write(page(key, a))
