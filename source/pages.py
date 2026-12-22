"""Makes the pages of the three apps (home/, safe/, notes/) from the texts below: python3 source/pages.py"""
import os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
two = lambda hu, en: f"<span data-hu>{hu}</span><span data-en>{en}</span>"

MADE = ("Készül", "In the making")
US = "Perecix "
APPS = {
 "home": dict(
  claim=("Egy app. Az egész ház.", "One app. The whole house."),
  about=("Klíma, lámpa, kamera, konnektor, hőmérő. Gree, Philips Hue, Shelly, Tapo, Xiaomi, végre egy helyen. A saját gépeden fut, így a villany net nélkül is felkapcsol.",
         "Air conditioners, lights, cameras, plugs, thermometers. Gree, Philips Hue, Shelly, Tapo, Xiaomi, together at last. It runs on your own machine, so the lights come on even when the internet is down."),
  story=[("default", "Minden rendben. Pihenj.", "All is well. Relax."), ("warning", "Nyitva maradt a nappali ablaka.", "The living room window is still open."), ("ok", "Becsuktad. Pihenj tovább.", "You closed it. Back to relaxing.")],
  fine=("Ingyenes. Raspberry Pi, Windows, Mac, Linux. Telefonról is, böngészőből.", "Free. Raspberry Pi, Windows, Mac, Linux. From your phone too, in the browser."),
  demo=("Kiesik a központ? Jön a következő.", "The hub goes down? The next one steps up.",
        "Bosszantó, ha az egész otthonod egyetlen dobozon múlik. Itt három géptől kezdve egy másik pár másodperc alatt átveszi a központ szerepét. Csak a kiesett géphez kötött eszközök várják meg, amíg visszatér. Próbáld ki: kapcsold ki azt, amelyiken a pont van.",
        "It is maddening when your whole home hangs on a single box. Here, with three or more machines, another takes over as the hub within seconds. Only the devices tied to the failed machine wait for its return. Try it: switch off the one with the dot."),
  why_title=("Amiért szeretni fogod", "Why you will love it"),
  why=[(("Ingyen a tiéd", "Yours for free"), ("Nincs próbaidő, és az apphoz nem kell előfizetés. A pénzed maradhat az eszközökre.", "No trial period, and no subscription for the app. Keep your money for the devices.")),
       (("Net nélkül is működik", "Works without the internet"), ("Az eszközeidet közvetlenül éri el, a saját hálózatodon, ahol csak lehet. Nem kell hozzá egy távoli szerver engedélye, hogy felkapcsold a villanyt.", "It reaches your devices directly, on your own network, wherever it can. You don’t need a distant server’s permission to turn on a light.")),
       (("Magától teszi a dolgát", "Does its job by itself"), ("Napnyugtakor felkapcsolja a lámpát, reggel hétkor felhúzza a redőnyt. Egyszer beállítod, aztán elfelejtheted.", "Lights on at sunset, blinds up at seven. Set it once, then forget about it.")),
       (("Szól, ha baj van", "Tells you when something is wrong"), ("Víz a mosógép alatt? Nyitva maradt az ajtó? Értesítést kapsz a telefonodra vagy e-mailben.", "Water under the washing machine? A door left open? You get a notification on your phone or by email.")),
       (("Mindenkinek épp annyi, amennyi kell", "Everyone gets just what they need"), ("A gyerek kapcsolhatja a saját lámpáját, a kaput már nem. Te döntöd el, ki mihez fér hozzá.", "The kids can switch their own lamp, but not the gate. You decide who can touch what.")),
       (("Vezérlőpult a falra", "A control panel for the wall"), ("Egy tablet, pár csempe, és kész. Éjszakára magától elsötétül.", "One tablet, a few tiles, done. It dims itself for the night.")),
       (("Előbb próbáld ki, aztán vedd meg", "Try it before you buy it"), ("Adj hozzá szimulált klímát, kamerát vagy lámpát, és élőben látod, mit kapnál. Egy forint kiadás nélkül.", "Add a simulated air conditioner, camera or lamp and see live what you would get. Without spending a penny on devices.")),
       (("Hamarosan bárhonnan", "Soon from anywhere"), ("Ránézhetsz majd a nyaralásból is. A routeren nem kell állítanod semmit, a titkosított forgalmadat pedig a közvetítő szerver sem tudja elolvasni.", "You will be able to check in from your holiday. Nothing to set on the router, and not even the relay server can read your encrypted traffic."))],
  cols=["Home Assistant", "Apple Home"],
  rows=[(("Ár", "Price"), ("Ingyenes; a távoli elérés részletei még készülnek", "Free; the details of remote access are still in the making"), [("Ingyenes, nyílt forráskódú; a kényelmi távoli elérés (Link) előfizetéses", "Free and open source; the easy remote access (Link) is a subscription"), ("Az Apple-eszközökkel jár", "Comes with Apple devices")], {0, 1, 2}),
        (("Min fut", "Runs on"), ("Raspberry Pi, Windows, Mac, Linux", "Raspberry Pi, Windows, Mac, Linux"), [("Raspberry Pi vagy mini PC saját rendszerrel, vagy konténerben, virtuális gépben", "A Raspberry Pi or mini PC with its own system, or in a container or virtual machine"), ("Apple-eszközök; távoli eléréshez és automatizáláshoz otthoni központ (HomePod, HomeView, Apple TV)", "Apple devices; a home hub (HomePod, HomeView, Apple TV) for remote access and automations")], set()),
        (("Ha a központ kiesik", "If the hub fails"), ("Három géptől egy másik magától átveszi", "With three machines another takes over by itself"), [("Beépített átvételt nem találtunk, a közösség évek óta kéri", "We found no built-in takeover; the community has asked for it for years"), ("Az aktív központot magától választja ki, ha több van", "Picks the active hub by itself if there are several")], {0}),
        (("Érti a magyart", "Hungarian and English"), ("Mindkettőt, írva és kimondva", "Both, typed or spoken"), [("Igen, sok más nyelvvel együtt", "Yes, along with many other languages"), ("A Siri nyelvei között nincs magyar", "Siri’s language list has no Hungarian")], {0, 1}),
        (("Saját AI beköthető", "Bring your own AI"), ("Claude, OpenAI, Gemini, Copilot vagy helyi modell", "Claude, OpenAI, Gemini, Copilot or a local model"), [("OpenAI, Google, Anthropic vagy helyi modell", "OpenAI, Google, Anthropic or a local model"), ("Nem találtunk róla leírást", "We found no description of it")], {0, 1}),
        (("Eszközkínálat", "Devices"), ("20 meghajtó, a többségük még kísérleti", "20 drivers, most of them still experimental"), [("Több mint 1600 integráció", "More than 1,600 integrations"), ("HomeKit- és Matter-eszközök", "HomeKit and Matter accessories")], {1}),
        (("Matter", "Matter"), ("Még nincs", "Not yet"), [("Van", "Yes"), ("Van", "Yes")], {1, 2}),
        (("Telefonon", "On your phone"), ("Böngészőből", "In the browser"), [("Saját app Androidra és iOS-re", "Its own app for Android and iOS"), ("Beépítve az iPhone-ba", "Built into the iPhone")], {1, 2})],
  other=[(("Home Assistant", "már ma kész rendszert szeretnél, és szeretsz bütykölni. A legtöbb eszközt messze ő ismeri."), ("Home Assistant", "you want a finished system today and enjoy tinkering. It knows by far the most devices.")),
         (("Apple Home", "a családban mindenkinek iPhone-ja van, és minden eszközöd ismeri a HomeKitet vagy a Mattert."), ("Apple Home", "everyone in the family has an iPhone and all your devices know HomeKit or Matter."))],
  src=[("Home Assistant", "https://www.home-assistant.io/"), ("Home Assistant: ár", "https://www.home-assistant.io/faq/"), ("Home Assistant Link", "https://www.home-assistant.io/cloud/"), ("Home Assistant: telepítés", "https://www.home-assistant.io/installation/"), ("Home Assistant: kérés az átvételre", "https://github.com/orgs/home-assistant/discussions/3291"), ("Home Assistant: hangvezérlés", "https://www.home-assistant.io/voice_control/"), ("Home Assistant: magyar mondatok", "https://github.com/home-assistant/intents/tree/main/sentences/hu"), ("Home Assistant: AI", "https://www.home-assistant.io/blog/2025/09/11/ai-in-home-assistant/"), ("Home Assistant Companion", "https://companion.home-assistant.io/"), ("Apple: otthoni központ", "https://support.apple.com/en-us/102557"), ("Apple: a Siri nyelvei", "https://www.apple.com/ios/feature-availability/")]),
 "safe": dict(
  claim=("Soha többé „elfelejtett jelszó”.", "Never click “Forgot password” again."),
  about=("Egyetlen mesterjelszót jegyzel meg. A többi ott vár a képernyő szélén, titkosítva, egyetlen mozdulatra tőled.", "You remember one master password. The rest wait at the edge of your screen, encrypted, one move away."),
  story=[("default", "Zárva. Csak neked nyílik.", "Locked. It opens only for you."), ("error", "Az egyik jelszavad kiszivárgott.", "One of your passwords has leaked."), ("ok", "Lecserélted. Alhatsz nyugodtan.", "You changed it. Sleep well.")],
  fine=("Ingyenes. Windows, macOS, Android.", "Free. Windows, macOS, Android."),
  demo=("Egér oda. Kattintás. Kész.", "Hover. Click. Done.",
        "Nem nyitsz meg semmit, nem keresgélsz. Próbáld ki: vidd az egeret a jobb szélen lévő fülre, vagy koppints rá. (A fiókok kitaláltak, a gombok itt nem másolnak.)",
        "Nothing to open, nothing to look for. Try it: move the mouse to the tab on the right edge, or tap it. (The accounts are made up and the buttons here copy nothing.)"),
  why_title=("Amiért rábízhatod", "Why you can trust it"),
  why=[(("Biztonság, ingyen", "Safety, for free"), ("A jó jelszó ne legyen pénzkérdés. A kétlépcsős kódok és a kiszivárgás-ellenőrzés is benne van.", "Good passwords shouldn’t be a matter of money. Two-step codes and the leak check are included.")),
       (("Be is lép helyetted", "Signs in for you"), ("A Chrome-bővítmény kitölti a nevet, a jelszót és a kétlépcsős kódot. Ha kéred, a belépés gombot is megnyomja.", "The Chrome extension fills in the name, the password and the two-step code. If you ask it to, it presses the sign-in button too.")),
       (("Az adathalásznak nem ad semmit", "Gives phishers nothing"), ("Csak azon a címen tölt ki, amelyet megadtál. A megtévesztésig hasonló hamis oldalon üresen marad a mező.", "It fills in only at the address you gave. On a fake page that looks just like the real one, the box stays empty.")),
       (("Mi sem látjuk", "Not even we can see it"), ("Nálunk nincs fiókod, és nincs szerverünk, ahol a jelszavaid lennének. A széfed titkosítva utazik a gépeid között, a saját Google Drive-odon át.", "You have no account with us, and we have no server holding your passwords. Your vault travels between your machines encrypted, through your own Google Drive.")),
       (("Megmutatja a gyenge pontokat", "Shows your weak spots"), ("Pillanatok alatt látod, melyik jelszavad gyenge, ismétlődő, lejárt vagy kiszivárgott. Az új, erős jelszót meg is írja helyetted.", "See at a glance which passwords are weak, repeated, expired or leaked. It writes the strong new one for you as well.")),
       (("Ujjlenyomat, és nyitva", "Fingerprint, and it is open"), ("Windows Hello, Touch ID vagy az androidos ujjlenyomatod. A mesterjelszót csak időnként kéri el.", "Windows Hello, Touch ID or your fingerprint on Android. It asks for the master password only now and then.")),
       (("Nem kell elölről kezdened", "No starting from scratch"), ("KeePass, Bitwarden, 1Password, LastPass, Chrome, Edge, Firefox: a régi jelszavaid jönnek veled.", "KeePass, Bitwarden, 1Password, LastPass, Chrome, Edge, Firefox: your old passwords come with you.")),
       (("Komoly zár van rajta", "A serious lock"), ("Argon2id és XChaCha20-Poly1305. Ha ez nem mond semmit, elég ennyi: a kulcsod nélkül a széf olvashatatlan.", "Argon2id and XChaCha20-Poly1305. If that means nothing to you, this is enough: without your key, the vault is unreadable."))],
  cols=["Bitwarden", "1Password", "KeePassXC"],
  rows=[(("Ár", "Price"), ("Ingyenes", "Free"), [("Az alap ingyenes, a többi fizetős", "The core is free, the rest is paid"), ("Előfizetés, 14 napos próbával", "Subscription, with a 14-day trial"), ("Ingyenes", "Free")], {0, 1, 3}),
        (("Hol van a széf", "Where the vault is"), ("A gépeiden és a saját Google Drive-odon", "On your machines and your own Google Drive"), [("A Bitwarden szerverein, vagy a sajátodon", "On Bitwarden’s servers, or your own"), ("Az 1Password szerverein", "On 1Password’s servers"), ("Egy fájlban, ahová te teszed", "In a file, wherever you put it")], set()),
        (("Szinkron", "Sync"), ("Beépítve", "Built in"), [("Beépítve", "Built in"), ("Beépítve", "Built in"), ("Nincs beépítve, felhős mappával megoldható", "Not built in; works through a cloud folder")], {0, 1, 2}),
        (("Gyors elérés", "Quick access"), ("Fül a képernyő szélén", "A tab at the edge of the screen"), [("App és böngészőbővítmény", "App and browser extension"), ("Quick Access ablak és bővítmény", "Quick Access window and extension"), ("App és bővítmény", "App and extension")], {0, 2}),
        (("2FA-kódok", "2FA codes"), ("Igen", "Yes"), [("Prémium csomagban", "In the premium plan"), ("Igen", "Yes"), ("Igen", "Yes")], {0, 2, 3}),
        (("Passkey", "Passkeys"), ("Még nincs", "Not yet"), [("Igen", "Yes"), ("Igen", "Yes"), ("Igen, a bővítménnyel", "Yes, with the extension")], {1, 2, 3}),
        (("iPhone", "iPhone"), ("Még nincs", "Not yet"), [("Igen", "Yes"), ("Igen", "Yes"), ("Saját app nincs, mást ajánl", "No app of its own; recommends others")], {1, 2}),
        (("Független biztonsági vizsgálat", "Independent security audit"), ("Még nem volt", "None yet"), [("Rendszeres", "Regular"), ("Rendszeres", "Regular"), ("Volt", "Has been done")], {1, 2, 3})],
  other=[(("Bitwarden", "iPhone-od van, passkeyt használsz, vagy fontos, hogy független szakértők már átvizsgálták."), ("Bitwarden", "you have an iPhone, use passkeys, or want something independent experts have already checked.")),
         (("1Password", "kész, mindenhol elérhető megoldást szeretnél, és nem gond az előfizetés."), ("1Password", "you want something finished that works everywhere and don’t mind a subscription.")),
         (("KeePassXC", "semmilyen felhőt nem akarsz, és szívesen intézed magad a másolást a gépek között."), ("KeePassXC", "you want no cloud at all and are happy to move the file between machines yourself."))],
  src=[("Bitwarden: csomagok", "https://bitwarden.com/help/password-manager-plans/"), ("Bitwarden: 2FA-kódok", "https://bitwarden.com/help/integrated-authenticator/"), ("Bitwarden: vizsgálatok", "https://bitwarden.com/compliance/"), ("1Password: csomagok", "https://1password.com/pricing/personal"), ("1Password: Quick Access", "https://support.1password.com/quick-access/"), ("1Password: vizsgálatok", "https://support.1password.com/security-assessments/"), ("KeePassXC: dokumentáció", "https://keepassxc.org/docs/"), ("KeePassXC: vizsgálat", "https://keepassxc.org/assets/pdf/Synacktiv-ANSSI-CSPN-KeePassXC-RTE-v1.3.pdf")]),
 "notes": dict(
  claim=("Nem felejted el. Ott van előtted.", "You won’t forget. It’s right in front of you."),
  about=("Cetlik a képernyődön, minden ablak felett. Nem kell megnyitni, nem kell keresni, és nem lehet nem észrevenni.", "Notes on your screen, above every window. Nothing to open, nothing to look for, and impossible to miss."),
  story=[("default", "Ott van, ahol hagytad.", "Right where you left it."), ("updating", "Ráírtál. Már megy is a másik gépedre.", "You added a line. It’s already on its way to your other machine."), ("ok", "Mindkettőn ugyanaz vár.", "The same note waits on both.")],
  fine=("Ingyenes. Windows, macOS.", "Free. Windows, macOS."),
  demo=("Fogd meg. Írj rá. Ennyi.", "Grab it. Write on it. That’s it.",
        "Húzd arrébb a csíkjánál fogva, kattints bele, és írj. Az asztalodon is ilyen egyszerű. (Itt semmi nem mentődik.)",
        "Drag it by the strip, click into it and write. It’s just as easy on your desktop. (Nothing is saved here.)"),
  why_title=("Amiért nem engeded el", "Why you’ll keep it"),
  why=[(("Ingyenes, reklám nélkül", "Free, with no ads"), ("Egy cetliért ne kelljen előfizetni. Felteszed, és a tiéd.", "Nobody should need a subscription for a sticky note. Install it and it’s yours.")),
       (("Mindig felül", "Always on top"), ("Nyithatsz bármennyi ablakot, a cetli nem bújik el alájuk.", "Open as many windows as you like. The note won’t hide behind them.")),
       (("Átlátszik, ha útban van", "See-through when it’s in the way"), ("Átkattintható módban az egér átmegy rajta. A cetli marad, te pedig dolgozol alatta tovább.", "In click-through mode the mouse goes right through. The note stays, and you keep working underneath.")),
       (("Jön a főnök? Eltűnt.", "Boss coming? Gone."), ("Egy billentyűkombináció, és az összes cetli elrejtőzik. Még egy, és mind ott van, ahol volt. Képernyőmegosztás előtt aranyat ér.", "One shortcut hides every note. Press it again and they are all back where they were. Priceless before you share your screen.")),
       (("Az irodában írod, otthon olvasod", "Write it at work, read it at home"), ("A cetlik másodpercek alatt átérnek a másik gépedre, a saját Google Drive-odon át. A helyüket minden gépen külön megjegyzik.", "Notes reach your other machine in seconds, through your own Google Drive. They remember their place on each one.")),
       (("Pipa, és kész", "Tick, and done"), ("Megcsináltad? Kipipálod, kizöldül, eltűnik. Ha elsietted, visszahozod.", "Finished? Tick it, it turns green and disappears. Too soon? Bring it back.")),
       (("Rend egyetlen gombbal", "Tidy with one button"), ("Szétszaladtak? Rácsba, oszlopba vagy parafatáblára rendezed őket.", "All over the place? Line them up in a grid, a column or on a cork board.")),
       (("Pont olyan, amilyennek szereted", "Just the way you like it"), ("Szín, méret, betű, átlátszóság. Ferdén is felteheted, mint az igazit.", "Colour, size, text, transparency. You can even stick it on crooked, like a real one."))],
  cols=["Sticky Notes (Windows)", "Stickies (Mac)", "Google Keep"],
  rows=[(("Minden ablak felett", "Above every window"), ("Igen, cetlinként állítható", "Yes, set for each note"), [("Nem", "No"), ("Igen, cetlinként állítható", "Yes, set for each note"), ("Nem, böngészőben vagy telefonon fut", "No, it runs in the browser or on the phone")], {0, 2}),
        (("Windowson és Macen", "On Windows and Mac"), ("Mindkettőn, ugyanúgy", "On both, the same way"), [("Windowson; máshol a OneNote-ban vagy a weben", "On Windows; elsewhere in OneNote or on the web"), ("Csak Macen", "Mac only"), ("Böngészőben mindkettőn", "On both, in the browser")], {0, 3}),
        (("Szinkron a gépek között", "Sync between machines"), ("A saját Google Drive-odon át", "Through your own Google Drive"), [("Microsoft-fiókkal", "With a Microsoft account"), ("A leírása nem említi", "Its guide does not mention it"), ("Google-fiókkal", "With a Google account")], {0, 1, 3}),
        (("Telefonon", "On your phone"), ("Még nincs", "Not yet"), [("A OneNote appban", "In the OneNote app"), ("Nincs", "No"), ("Saját app", "Its own app")], {1, 3}),
        (("Emlékeztető", "Reminders"), ("Tervezzük", "Planned"), [("A leírása nem említi", "Its guide does not mention it"), ("A leírása nem említi", "Its guide does not mention it"), ("Van", "Yes")], {3}),
        (("Közös cetli másokkal", "Sharing with others"), ("Nincs", "No"), [("Telefonról elküldhető", "Can be sent from a phone"), ("A leírása nem említi", "Its guide does not mention it"), ("Közösen szerkeszthető", "Can be edited together")], {3})],
  other=[(("Sticky Notes", "csak Windowst használsz, és nem baj, ha egy másik ablak eltakarja."), ("Sticky Notes", "you only use Windows and don’t mind another window covering it.")),
         (("Stickies", "egyetlen Maced van. Ott van rajta, és lebegni is tud."), ("Stickies", "you have a single Mac. It is already there, and it can float.")),
         (("Google Keep", "a telefonodon is kell, emlékeztetőt kérsz, vagy másokkal közösen írnátok."), ("Google Keep", "you need it on your phone, want reminders, or write notes together with others."))],
  src=[("Microsoft: Sticky Notes", "https://support.microsoft.com/en-us/windows/apps/stickynotes/get-started-with-sticky-notes"), ("Microsoft: más eszközökön", "https://support.microsoft.com/en-us/windows/apps/stickynotes/see-your-sticky-notes-on-other-devices-and-the-web"), ("Apple: Stickies", "https://support.apple.com/guide/stickies/welcome/mac"), ("Google Keep", "https://support.google.com/keep/answer/2888240"), ("Google Keep: emlékeztetők", "https://support.google.com/keep/answer/3187168"), ("Google Keep: megosztás", "https://support.google.com/keep/answer/6101196")]),
}
SRC_EN = {"ár": "price", "hangvezérlés": "voice control", "magyar mondatok": "Hungarian sentences", "a Siri nyelvei": "Siri languages", "telepítés": "installation", "kérés az átvételre": "request for takeover", "otthoni központ": "home hub", "csomagok": "plans", "vizsgálatok": "audits", "vizsgálat": "audit", "dokumentáció": "documentation", "más eszközökön": "on other devices", "emlékeztetők": "reminders", "megosztás": "sharing", "2FA-kódok": "2FA codes"}

DEMO = {
 "home": '''<div class="demo"><div class="nodes" id="nodes">''' + "".join(f'<button type="button" class="node{" lead" if i == 0 else ""}" aria-pressed="true"><b>{two(h, e)}</b><small></small><i></i></button>' for i, (h, e) in enumerate((("Nappali", "Living room"), ("Padlás", "Attic"), ("Műhely", "Workshop")))) + '''</div><p class="say" id="say" role="status"></p></div>
<script>addEventListener('DOMContentLoaded',()=>{const N=[...$('nodes').children],L={hu:{lead:'Ez most a központ',on:'Készen áll',off:'Kikapcsolva',calm:'Minden a helyén.',move:'Kiesett a központ. A többiek választanak…',took:n=>'A '+n+' átvette. A szabályok, a jelenetek és a család hozzáférése megmaradt.',low:'Egyetlen gép maradt. Átvenni már nincs kinek, kapcsolj vissza egyet.'},en:{lead:'This is the central now',on:'Standing by',off:'Switched off',calm:'Everything in its place.',move:'The central is gone. The others are choosing…',took:n=>'The '+n.toLowerCase()+' took over. Your rules, scenes and the family’s access are all still there.',low:'Only one machine is left. No one can take over, so switch one back on.'}};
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

TALK = [(("Kapcsold le az összes lámpát.", "Turn off all the lights."), ("Kikapcsoltam: Nappali lámpa, Állólámpa és Konyhai lámpa.", "Turned off: Living room lamp, Floor lamp and Kitchen lamp.")),
        (("Hány fok van a nappaliban?", "What is the temperature in the living room?"), ("Nappali: 23,5 °C.", "Living room: 23.5 °C.")),
        (("Húzd le a redőnyt.", "Close the living room blind."), ("Zárom: Nappali redőny.", "Closing: Living room blind.")),
        (("Mennyit fogyaszt a mosógép?", "How much power does the washing machine use?"), ("Mosógép: 1850,5 W.", "Washing machine: 1850.5 W.")),
        (("Indítsd el a Mozi jelenetet.", "Start the Movie scene."), ("Elindítottam a jelenetet: Mozi.", "Started the scene: Movie."))]
MORE = {"home": f'''<section class="block">
  <h3>{two("Mondd magyarul. Érti.", "Just say it.")}</h3>
  <p>{two("Írd be vagy mondd ki, ahogy a családban mondanád. A mindennapi kérésekhez AI sem kell. Ha többre vágysz, bekötheted a saját AI-dat, és te döntöd el, mihez nyúlhat.", "Type it or say it the way you would to your family. Everyday requests don’t even need AI. Want more? Connect your own AI, and decide what it may touch.")}</p>
  <div class="demo talk"><ul>{"".join(f'<li><button type="button" aria-pressed="{str(i == 0).lower()}">{two(*q)}</button></li>' for i, (q, _) in enumerate(TALK))}</ul>
  <div role="status">{"".join(f'<p{" hidden" if i else ""}>{two(*a)}</p>' for i, (_, a) in enumerate(TALK))}</div></div>
  <script>document.querySelectorAll('.talk button').forEach((b,i,all)=>b.onclick=()=>{{all.forEach((x,k)=>x.setAttribute('aria-pressed',k===i));document.querySelectorAll('.talk p').forEach((p,k)=>p.hidden=k!==i)}})</script>
</section>'''}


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
<meta property="og:image" content="https://perecix.hu/icon/perecix-{key}-512.png">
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
{MORE.get(key, "")}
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
  <h3>{two("Nézd meg a többiek mellett.", "See it next to the others.")}</h3>
  <p>{two("Nem szépítünk. A pont azé, aki az adott sorban erős, akkor is, ha nem mi vagyunk azok. A mi oszlopunk a most készülő változat.", "No sugar-coating. The dot goes to whoever is strong in that row, even when it isn’t us. Our column is the version in the making.")}</p>
  <p class="key">{two("Ebben erős.", "Strong at this.")}</p>
  <div class="cmp"><table role="table"><thead role="rowgroup"><tr role="row">{head}</tr></thead><tbody role="rowgroup">
{rows}</tbody></table></div>
  <p class="src">{two("Források, 2026. december 22-i állapot:", "Sources, as of 22 December 2026:")} {", ".join(source(*s) for s in a["src"])}. {two("A terméknevek a tulajdonosaikéi.", "Product names belong to their owners.")}</p>
</section>
<section class="block">
  <h3>{two("Őszintén: mikor válassz mást?", "Honestly: when to pick something else")}</h3>
  <ul class="other">
{other}
  </ul>
</section>
<section class="next"><div><h3>{two("És ez csak az egyik.", "And that’s just one of them.")}</h3><nav>{others}<a data-in href="../">Perecix</a></nav></div></section>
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

# a changed style or script gets a new address, so no browser goes on with the old one
import hashlib
for page_file in ["index.html"] + [f"{k}/index.html" for k in APPS]:
    path = os.path.join(ROOT, page_file)
    text = open(path).read()
    for name in ("site.css", "site.js", "web/perecix-logo.js"):
        version = hashlib.sha256(open(os.path.join(ROOT, name), "rb").read()).hexdigest()[:8]
        text = re.sub(r'((?:href|src)="(?:\.\./)?' + re.escape(name) + r')(?:\?v=\w+)?"', rf'\1?v={version}"', text)
    with open(path, "w") as f:
        f.write(text)
