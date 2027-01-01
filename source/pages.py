"""Makes the pages of the apps (home/, safe/, notes/, capture/, scripts/) from the texts below: python3 source/pages.py"""
import os, re
import nav
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
two = lambda hu, en: f"<span data-hu>{hu}</span><span data-en>{en}</span>"

ORDER = ["safe", "notes", "capture", "scripts", "home"]
MADE = {"home": ("Utána ez jön", "Up next")}      # what can be downloaded has no such mark
GET = {"safe": "perecix-safe", "notes": "perecix-notes", "capture": "perecix-capture", "scripts": "perecix-scripts"}      # the app's repository, once its installers are out; the button offers the one for the visitor's machine
PHONE = ["safe", "notes"]      # these have a version for phones too
US = "Perecix "
APPS = {
 "home": dict(
  claim=("Egy app. Az egész ház.", "One app. The whole house."),
  about=("Klíma, lámpa, kamera, konnektor, hőmérő. Gree, Philips Hue, Shelly, Tapo, Xiaomi, végre egy helyen. A saját gépeden fut, így a villany net nélkül is felkapcsol.",
         "Air conditioners, lights, cameras, plugs, thermometers. Gree, Philips Hue, Shelly, Tapo, Xiaomi, together at last. It runs on your own machine, so the lights come on even when the internet is down."),
  story=[("default", "Filmezni készülsz?", "Movie night?"), ("updating", "Lekapcsolja a lámpát, leengedi a redőnyt.", "Lights off, blinds down."), ("ok", "Kezdődhet a film.", "On with the film.")],
  fine=("Raspberry Pi, Windows, Mac, Linux. Telefonról is, böngészőből.", "Raspberry Pi, Windows, Mac, Linux. From your phone too, in the browser."),
  demo=("Kiesik a központ? Jön a következő.", "The hub goes down? The next one steps up.",
        "Bosszantó, ha az egész otthonod egyetlen dobozon múlik. Itt három géptől kezdve egy másik pár másodperc alatt átveszi a központ szerepét. Csak a kiesett géphez kötött eszközök várják meg, amíg visszatér. Próbáld ki: kapcsold ki azt, amelyiken a pont van.",
        "It is maddening when your whole home hangs on a single box. Here, with three or more machines, another takes over as the hub within seconds. Only the devices tied to the failed machine wait for its return. Try it: switch off the one with the dot."),
  end=("Neked való, ha unod, hogy minden lámpához más app kell.", "For you, if you are tired of a different app for every lamp."),
  why_title=("Amiért szeretni fogod", "Why you will love it"),
  why=[(("Nem jár le", "It doesn’t expire"), ("Nincs próbaidő, és az apphoz nem kell előfizetés. A pénzed maradhat az eszközökre.", "No trial period, and no subscription for the app. Keep your money for the devices.")),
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
  story=[("default", "Kell egy jó jelszó?", "Need a good password?"), ("updating", "Kitalál egy erőset, és el is menti.", "It makes up a strong one and saves it."), ("ok", "Neked már nem kell megjegyezned.", "You never have to remember it.")],
  fine=("Windows, macOS, Android.", "Windows, macOS, Android."),
  demo=("Egér oda. Kattintás. Kész.", "Hover. Click. Done.",
        "Nem nyitsz meg semmit, nem keresgélsz. A jelszó már a vágólapon van.",
        "Nothing to open, nothing to look for. The password is already on the clipboard."),
  end=("Neked való, ha eleged van a jelszókeresgélésből.", "For you, if you are done hunting for passwords."),
  why_title=("Amiért rábízhatod", "Why you can trust it"),
  why=[(("Minden benne van", "Everything included"), ("A jó jelszó ne legyen pénzkérdés. A kétlépcsős kódok és a jelszógenerátor is benne van.", "Good passwords shouldn’t be a matter of money. Two-step codes and the password generator are included.")),
       (("Be is lép helyetted", "Signs in for you"), ("A Chrome-bővítmény kitölti a nevet, a jelszót és a kétlépcsős kódot. Ha kéred, a belépés gombot is megnyomja.", "The Chrome extension fills in the name, the password and the two-step code. If you ask it to, it presses the sign-in button too.")),
       (("Tudja, hol kell kitölteni", "Knows where to fill in"), ("Pontosan azon az oldalon írja be a jelszavad, amelyikhez tartozik. Máshol nem.", "It enters your password on exactly the site it belongs to. Nowhere else.")),
       (("Mi sem látjuk", "Not even we can see it"), ("Nálunk nincs fiókod, és nincs szerverünk, ahol a jelszavaid lennének. A széfed titkosítva utazik a gépeid között, a saját Google Drive-odon át.", "You have no account with us, and we have no server holding your passwords. Your vault travels between your machines encrypted, through your own Google Drive.")),
       (("Rendben tartja a jelszavaidat", "Keeps your passwords in shape"), ("Egy helyen látod, melyiket érdemes frissíteni, és rögtön ad helyette egy erőset.", "See in one place which ones are worth refreshing, and get a strong new one right away.")),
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
  fine=("Windows, macOS, Android.", "Windows, macOS, Android."),
  demo=("Fogd meg. Írj rá. Ennyi.", "Grab it. Write on it. That’s it.",
        "Odahúzod, ahol jó helyen van, kattintasz, és már írod is.",
        "Drag it where it belongs, click, and write."),
  end=("Neked való, ha amit nem látsz, azt elfelejted.", "For you, if out of sight means out of mind."),
  why_title=("Amiért nem engeded el", "Why you’ll keep it"),
  why=[(("Felteszed, és a tiéd", "Install it and it’s yours"), ("Ingyenes, és reklám sincs benne. Egy cetliért ne kelljen előfizetni.", "It is free and has no ads. Nobody should need a subscription for a sticky note.")),
       (("Mindig felül", "Always on top"), ("Nyithatsz bármennyi ablakot, a cetli nem bújik el alájuk.", "Open as many windows as you like. The note won’t hide behind them.")),
       (("Átlátszik, ha útban van", "See-through when it’s in the way"), ("Átkattintható módban az egér átmegy rajta. A cetli marad, te pedig dolgozol alatta tovább.", "In click-through mode the mouse goes right through. The note stays, and you keep working underneath.")),
       (("Jön a főnök? Eltűnt.", "Boss coming? Gone."), ("Egy billentyűkombináció, vagy egy kattintás a képernyő szélén lévő fülön, és az összes cetli elrejtőzik. Még egy, és mind ott van, ahol volt. Képernyőmegosztás előtt aranyat ér.", "One shortcut, or one click on the tab at the edge of the screen, hides every note. Once more and they are all back where they were. Priceless before you share your screen.")),
       (("Az irodában írod, otthon olvasod", "Write it at work, read it at home"), ("A cetlik másodpercek alatt átérnek a másik gépedre, a saját Google Drive-odon át. A helyüket minden gépen külön megjegyzik.", "Notes reach your other machine in seconds, through your own Google Drive. They remember their place on each one.")),
       (("A telefonodon is ott vannak", "On your phone too"), ("Ugyanazok a cetlik az androidos kezdőképernyődön. Ott is kipipálhatod őket.", "The same notes on your Android home screen. You can tick them off there as well.")),
       (("Pipa, és kész", "Tick, and done"), ("Megcsináltad? Kipipálod, kizöldül, eltűnik. Ha elsietted, visszahozod.", "Finished? Tick it, it turns green and disappears. Too soon? Bring it back.")),
       (("Rend egyetlen gombbal", "Tidy with one button"), ("Szétszaladtak? Rácsba, oszlopba vagy parafatáblára rendezed őket.", "All over the place? Line them up in a grid, a column or on a cork board.")),
       (("Pont olyan, amilyennek szereted", "Just the way you like it"), ("Szín, méret, betű, átlátszóság. Ferdén is felteheted, mint az igazit.", "Colour, size, text, transparency. You can even stick it on crooked, like a real one."))],
  cols=["Sticky Notes (Windows)", "Stickies (Mac)", "Google Keep"],
  rows=[(("Minden ablak felett", "Above every window"), ("Igen, cetlinként állítható", "Yes, set for each note"), [("Nem", "No"), ("Igen, cetlinként állítható", "Yes, set for each note"), ("Nem, böngészőben vagy telefonon fut", "No, it runs in the browser or on the phone")], {0, 2}),
        (("Windowson és Macen", "On Windows and Mac"), ("Mindkettőn, ugyanúgy", "On both, the same way"), [("Windowson; máshol a OneNote-ban vagy a weben", "On Windows; elsewhere in OneNote or on the web"), ("Csak Macen", "Mac only"), ("Böngészőben mindkettőn", "On both, in the browser")], {0, 3}),
        (("Szinkron a gépek között", "Sync between machines"), ("A saját Google Drive-odon át", "Through your own Google Drive"), [("Microsoft-fiókkal", "With a Microsoft account"), ("A leírása nem említi", "Its guide does not mention it"), ("Google-fiókkal", "With a Google account")], {0, 1, 3}),
        (("Telefonon", "On your phone"), ("Androidon", "On Android"), [("A OneNote appban", "In the OneNote app"), ("Nincs", "No"), ("Saját app", "Its own app")], {0, 1, 3}),
        (("Emlékeztető", "Reminders"), ("Tervezzük", "Planned"), [("A leírása nem említi", "Its guide does not mention it"), ("A leírása nem említi", "Its guide does not mention it"), ("Van", "Yes")], {3}),
        (("Közös cetli másokkal", "Sharing with others"), ("Nincs", "No"), [("Telefonról elküldhető", "Can be sent from a phone"), ("A leírása nem említi", "Its guide does not mention it"), ("Közösen szerkeszthető", "Can be edited together")], {3})],
  other=[(("Sticky Notes", "csak Windowst használsz, és nem baj, ha egy másik ablak eltakarja."), ("Sticky Notes", "you only use Windows and don’t mind another window covering it.")),
         (("Stickies", "egyetlen Maced van. Ott van rajta, és lebegni is tud."), ("Stickies", "you have a single Mac. It is already there, and it can float.")),
         (("Google Keep", "iPhone-od van, emlékeztetőt kérsz, vagy másokkal közösen írnátok."), ("Google Keep", "you have an iPhone, want reminders, or write notes together with others."))],
  src=[("Microsoft: Sticky Notes", "https://support.microsoft.com/en-us/windows/apps/stickynotes/get-started-with-sticky-notes"), ("Microsoft: más eszközökön", "https://support.microsoft.com/en-us/windows/apps/stickynotes/see-your-sticky-notes-on-other-devices-and-the-web"), ("Apple: Stickies", "https://support.apple.com/guide/stickies/welcome/mac"), ("Google Keep", "https://support.google.com/keep/answer/2888240"), ("Google Keep: emlékeztetők", "https://support.google.com/keep/answer/3187168"), ("Google Keep: megosztás", "https://support.google.com/keep/answer/6101196")]),
 "capture": dict(
  claim=("Megmutatni gyorsabb, mint leírni.", "Showing is faster than explaining."),
  about=("Lefotózol bármit a képernyődön, rányilazol, és már küldheted is. Ami nem tartozik másra, letakarod. Ami felesleges, kiveszed a közepéből. Ha mozog, felveszed videóra, hanggal.", "Take a picture of anything on your screen, point an arrow at it, and send it. Cover what is nobody else’s business. Cut the dull part out of the middle. If it moves, record it as a video, with sound."),
  story=[("default", "Meg kell mutatnod valamit?", "Something to show?"), ("updating", "Kijelölöd, rányilazol, letakarod, ami titkos.", "Select it, add an arrow, cover the secrets."), ("ok", "Másolás, beillesztés. Kész.", "Copy, paste. Done.")],
  fine=("Windows, macOS 14-től. A Mac az első képnél engedélyt kér, hogy az app láthassa a képernyőt, a mikrofonhoz pedig külön is.", "Windows, macOS 14 or newer. At the first picture your Mac asks whether the app may see the screen, and separately for the microphone."),
  film=("Nézd meg működés közben.", "Watch it at work.",
        "Két perc az első képtől a videó vágásáig: kijelölés, nyíl, kitakarás, effektek, felvétel, mentés.",
        "Two minutes from the first picture to cutting a video: selecting, an arrow, covering, effects, recording, saving."),
  more=("draw-en", "Rajzolj a videóidra.", "Draw on your videos.",
        "Nyíl, felirat, keret és kitakarás a kész felvételen, pont addig, ameddig kell. Mozogni is tudnak: a kitakarás együtt megy a görgetett listával. Nem egészen két perc, angolul.",
        "An arrow, a text, a frame and a cover on a finished recording, for just as long as you need them. They can move too: a cover goes along with a scrolling list. Just under two minutes."),
  demo=("Ezt látod. Ezt küldöd.", "What you see. What you send.",
        "Ugyanaz a kép, fél perc különbséggel. Nyíl, bekarikázás, letakart kártyaszám, és két felesleges sor kitépve a közepéből.",
        "The same picture, half a minute apart. An arrow, a circle, a covered card number, and two dull rows torn out of the middle."),
  end=("Neked való, ha gyakran írod azt, hogy „nézd, itt”.", "For you, if you often write “look, here”."),
  why_title=("Amiért ez lesz a kedvenced", "Why it will be your favourite"),
  why=[(("Megállítja a képernyőt", "Freezes the screen"), ("Amíg kijelölsz, minden mozdulatlan. A lenyíló menü sem csukódik be, mire odaérsz.", "Everything stands still while you select. The open menu won’t close before you get there.")),
       (("Pontosan ott vágja el", "Cuts exactly there"), ("Nagyító mutatja, hol jársz. Elengeded az egeret, és már a szerkesztőben vagy. Ha előtte még igazítanál rajta, a beállításokban kérheted. Egy ablakhoz elég rákattintani.", "A loupe shows where you are. Let go of the mouse and you are in the editor. If you would rather adjust it first, there is a setting for that. For a window, one click is enough.")),
       (("Tépett szél, mintha papír volna", "Torn edges, like paper"), ("Hosszú a kép? Kiveszel belőle egy sávot, és tépett, hullámos vagy egyenes széllel illeszti össze. Rögtön látszik, hogy ott hiányzik valami.", "Is the picture long? Take a band out of it, and it joins the rest with a torn, wavy or straight edge. Everyone sees that something was left out.")),
       (("Ami letakart, az letakart", "Covered means covered"), ("A teli kitakarás alól a mentett képben semmi nem marad meg. Az eredeti csak nálad van meg. Az elmosás és a mozaik szép, de titokhoz ezt válaszd.", "Nothing of what is under a solid cover stays in the saved picture. Only you have the original. Blur and mosaic look nice, but for secrets choose this one.")),
       (("Meggondoltad? Átírod.", "Changed your mind? Change it."), ("A nyíl holnap is nyíl. Mentés után is elhúzhatod, átszínezheted vagy kitörölheted.", "Tomorrow the arrow is still an arrow. Move it, recolour it or delete it, even after saving.")),
       (("Arrébb teszed, ami rossz helyen van", "Move what is in the wrong place"), ("Kijelölöd a kép egy részét, és elhúzod. Vagy csak lemásolod, és beilleszted máshová.", "Select a part of the picture and drag it away. Or just copy it and paste it somewhere else.")),
       (("Két képből egy", "Two pictures into one"), ("A korábbi képeid ott sorakoznak a szerkesztő alján. Ráhúzod az egyiket a másikra, és ott marad, ahová tetted, vagy szépen mellé áll. Ha kilóg, a vászon vele nő.", "Your earlier pictures wait at the bottom of the editor. Drag one onto the other: it stays where you drop it, or stands neatly beside it. If it hangs over the edge, the canvas grows with it.")),
       (("Ráírod, ahogy szeretnéd", "Write on it your way"), ("A géped bármelyik betűtípusával, vastagon vagy dőlten, körvonallal és árnyékkal. A szövegdobozt nyújthatod és el is forgathatod.", "In any font on your machine, bold or italic, with an outline and a shadow. Stretch the text box, or turn it.")),
       (("Ott van a képernyő szélén", "Right at the edge of the screen"), ("Egy kis fül: ráviszed az egeret, és választasz, mit fotózol le. A többi Perecix app füle mellé áll, sosem takarja el.", "A small tab: move the mouse over it and choose what to capture. It stands beside the tabs of the other Perecix apps and never covers them.")),
       (("A cetlijeid nem látszanak", "Your notes stay out of it"), ("Ha a Perecix Notes is fut, a cetlijei kimaradnak a képből és a videóból. Ha mégis kellenek, egy kapcsoló, és látszanak.", "If Perecix Notes is running too, its notes are left out of the picture and the video. If you want them in, there is a switch for that.")),
       (("Szép is lehet", "It can look good too"), ("Árnyék, keret, lekerekített sarok, színes háttér, telefon- vagy laptopkeret.", "Shadow, outline, round corners, a coloured background, a phone or laptop frame.")),
       (("Nálad marad", "Stays with you"), ("A képeid és a videóid a gépeden vannak, egy mappában. Nincs fiók, és nem töltjük fel őket sehová.", "Your pictures and videos are on your machine, in a folder. There is no account, and we don’t upload them anywhere."))],
  asof=("2026. december 26-i", "26 December 2026"),
  cols=["Snipping Tool (Windows)", "Screenshot (Mac)", "Snagit"],
  rows=[(("Ár", "Price"), ("Ingyenes", "Free"), [("A Windows része", "Part of Windows"), ("A macOS része", "Part of macOS"), ("Előfizetés, évi 40 euró körül; ingyen kipróbálható", "Subscription, around 40 euros a year; free to try")], {0, 1, 2}),
        (("Windowson és Macen", "On Windows and Mac"), ("Mindkettőn, ugyanúgy", "On both, the same way"), [("Csak Windowson", "Windows only"), ("Csak Macen", "Mac only"), ("Mindkettőn", "On both")], {0, 3}),
        (("Teljes weboldal egy képen", "A whole web page in one picture"), ("Chrome-ban, a bővítménnyel", "In Chrome, with the extension"), [("A leírása nem említi", "Its guide does not mention it"), ("A leírása nem említi", "Its guide does not mention it"), ("Igen, görgetve", "Yes, by scrolling")], {0, 3}),
        (("Sáv kivétele a kép közepéből", "Taking a band out of the middle"), ("Egyenes, tépett vagy hullámos széllel", "With a straight, torn or wavy edge"), [("A leírása nem említi", "Its guide does not mention it"), ("A leírása nem említi", "Its guide does not mention it"), ("Igen, tépett vagy hullámos széllel is", "Yes, with torn or wavy edges too")], {0, 3}),
        (("Kitakarás", "Hiding details"), ("Teli szín, elmosás, mozaik, kézzel", "Solid colour, blur, mosaic, by hand"), [("Az e-mail-címet és a telefonszámot magától megtalálja", "Finds e-mail addresses and phone numbers by itself"), ("A leírása nem említi", "Its guide does not mention it"), ("Elmosás, és magától is megtalálja, ami érzékeny", "Blur, and it finds sensitive details by itself")], {1, 3}),
        (("Mentés után is átírható", "Can be changed after saving"), ("Igen", "Yes"), [("A leírása nem említi", "Its guide does not mention it"), ("A rajz mentés után már nem módosítható", "Drawings can’t be changed once saved"), ("Igen, a saját fájlformátumában", "Yes, in its own file format")], {0, 3}),
        (("Szöveg kimásolása a képből", "Copying text out of a picture"), ("Nincs", "No"), [("Van", "Yes"), ("Van, a Megtekintő appban", "Yes, in the Preview app"), ("Van", "Yes")], {1, 2, 3}),
        (("Videófelvétel", "Video recording"), ("Hanggal és vágóval, MP4 vagy GIF", "With sound and a cutter, MP4 or GIF"), [("Van", "Yes"), ("Van", "Yes"), ("Van", "Yes")], {0, 1, 2, 3})],
  other=[(("Snipping Tool", "csak Windowst használsz, és elég egy gyors kivágás. Már ott van a gépeden, és a szöveget is kimásolja a képből."), ("Snipping Tool", "you only use Windows and a quick snip is enough. It is already on your computer, and it copies the text out of a picture too.")),
         (("A Mac saját képernyőképe", "egyetlen Maced van, és ritkán rajzolsz a képre. Telepíteni sem kell hozzá semmit."), ("Your Mac’s own screenshot", "you have a single Mac and rarely draw on a picture. There is nothing to install.")),
         (("Snagit", "naponta készítesz útmutatókat, és nem gond az előfizetés. Többet tud nálunk."), ("Snagit", "you write guides every day and don’t mind a subscription. It can do more than we can."))],
  src=[("Microsoft: Snipping Tool", "https://support.microsoft.com/en-us/windows/use-snipping-tool-to-capture-screenshots-00246869-1843-655f-f220-97299b865f6b"), ("Apple: képernyőkép", "https://support.apple.com/guide/mac-help/mh26782/mac"), ("Apple: rajzolás a képre", "https://support.apple.com/guide/preview/annotate-an-image-prvw1501/mac"), ("Apple: szöveg a képen", "https://support.apple.com/guide/preview/prvw625a5b2c/mac"), ("Snagit: ár", "https://www.techsmith.com/store/snagit"), ("Snagit: funkciók", "https://www.techsmith.com/snagit/features/"), ("Snagit: fájlformátum", "https://www.techsmith.com/learn/tutorials/snagit/file-save-tips/")]),
 "scripts": dict(
  claim=("Add át, ami mindig ugyanaz.", "Hand over what is always the same."),
  about=("Belép, letölt, kattint, kitölt, elment. A gép megcsinálja helyetted, lépésről lépésre, és szól, ha te következel. Ahol gondolkodni kell, átadja az AI-dnak.", "Signing in, downloading, clicking, filling in, saving. Your computer does it for you, step by step, and tells you when it is your turn. Where some thinking is needed, it hands over to your AI."),
  story=[("default", "Megint ugyanaz a tíz kattintás?", "The same ten clicks again?"), ("updating", "Csinálja. Te közben mást csinálsz.", "It is on it. You do something else."), ("ok", "Kész. Csak rá kell nézned.", "Done. Just take a look.")],
  fine=("Windows, macOS. Windowson rendszergazdaként fut, ezért indításkor engedélyt kér.", "Windows, macOS. On Windows it runs as administrator, so it asks for permission when it starts."),
  demo=("Látod, hol tart.", "You see where it is.",
        "Minden script egy kép: mi van kész, mi fut, és kire vár. Itt épp az AI-n a sor.",
        "Every script is a picture: what is done, what is running, and who it waits for. Here it is the AI’s turn."),
  end=("Neked való, ha hétfőnként ugyanazt kattintod végig.", "For you, if every Monday is the same round of clicks."),
  why_title=("Amiért megéri", "Why it is worth it"),
  why=[(("A gép nem unja meg", "Computers don’t get bored"), ("Programot indít, ablakban kattint, mezőt tölt ki, webes szolgáltatást hív. Századszorra is ugyanúgy.", "It starts programs, clicks in windows, fills in fields, calls web services. The hundredth time just like the first.")),
       (("Nem az AI csinál mindent", "The AI doesn’t do everything"), ("Ami mindig ugyanúgy megy, az script. Gyors, és nem fogyaszt AI-keretet. Az AI csak azt kapja, amihez ész kell.", "What always goes the same way is a script. It is quick, and uses none of your AI allowance. The AI gets only what needs a mind.")),
       (("Te is lehetsz egy lépés", "You can be a step too"), ("Átnézed, megnyomod, hogy mehet, és folytatja onnan, ahol megállt.", "You read it through, press go, and it carries on from where it stopped.")),
       (("Hiba? Nem kezdi elölről.", "An error? It doesn’t start over."), ("A hibás lépést újrapróbálhatod, befejezheted te, vagy átadhatod az AI-nak. A többi megmarad.", "Try the failed step again, finish it yourself, or give it to the AI. The rest is kept.")),
       (("A jelszavad a Safe-ben marad", "Your password stays in Safe"), ("A script a Perecix Safe másolás gombját nyomja meg, és beilleszt. A jelszó nem kerül a naplóba, és az AI sem kapja meg.", "The script presses the copy button of Perecix Safe, and pastes. The password does not go into the log, and the AI never gets it.")),
       (("Az AI-d is elindíthatja", "Your AI can start it"), ("Claude Code, Codex vagy más, MCP-t ismerő program. Csak azt a scriptet, amelyiknél megengedted.", "Claude Code, Codex, or any other program that knows MCP. Only the scripts you have allowed.")),
       (("Űrlap magától", "Forms by themselves"), ("Ha egy scriptnek adat kell, űrlapot kapsz hozzá. Szól, ha valami kimaradt vagy hibás.", "If a script needs something from you, you get a form. It tells you if anything is missing or wrong.")),
       (("Egy gomb mindent megállít", "One shortcut stops it all"), ("Ctrl+Alt+Esc, Macen ⌃⌥Esc, és minden leáll, azzal együtt, amit elindított.", "Ctrl+Alt+Esc, or ⌃⌥Esc on a Mac, and everything stops, along with whatever it has started.")),
       (("Nálad marad", "Stays with you"), ("Nálunk nincs fiókod. A scriptjeid a saját mappádban vannak, sima fájlokként.", "You have no account with us. Your scripts are plain files in a folder of your own.")),
       (("Windowson és Macen is", "On Windows and Mac"), ("Ha kéred, a scriptjeid titkosítva, a saját Google Drive-odon át minden gépeden ott vannak. Mindegyiknél látod, melyik rendszeren fut, és minden gépen te hagyod jóvá.", "If you want, your scripts are on all your computers, encrypted, through your own Google Drive. You see which system each one runs on, and you approve it on every computer yourself."))],
  asof=("2026. december 31-i", "31 December 2026"),
  cols=["Power Automate for desktop", "AutoHotkey"],
  rows=[(("Ár", "Price"), ("Ingyenes", "Free"), [("Saját gépen futtatva ingyenes; a Premium havi 15 dollár", "Free for running on your own computer; Premium is 15 dollars a month"), ("Ingyenes", "Free")], {0, 1, 2}),
        (("Fiók nélkül", "Without an account"), ("Igen", "Yes"), [("Nem, be kell lépni", "No, you have to sign in"), ("A leírása nem kér fiókot", "Its guide asks for none")], {0, 2}),
        (("Így készül", "How you make one"), ("Rövid Python-fájl. Megírod, vagy megíratod az AI-ddal.", "A short Python file. Write it, or have your AI write it."), [("Lépésekből rakod össze", "You put it together from steps"), ("Saját scriptnyelven írod", "You write it in its own language")], {0, 1}),
        (("Felveszi, amit kattintasz", "Records your clicks"), ("Nincs", "No"), [("Van", "Yes"), ("A leírása nem említi", "Its guide does not mention it")], {1}),
        (("AI", "AI"), ("A sajátod, MCP-n: indít, és elvégzi a maga lépését", "Your own, over MCP: it starts scripts and does its own step"), [("Copilot segít megírni; csak munkahelyi vagy iskolai fiókkal, angolul", "Copilot helps you write one; only with a work or school account, in English"), ("A leírása nem említi", "Its guide does not mention it")], {0}),
        (("Rendszergazdai ablakok", "Administrator windows"), ("Windowson mindig rendszergazdaként fut", "On Windows it always runs as administrator"), [("Ha rendszergazdaként indítod", "If you start it as administrator"), ("Ha rendszergazdaként vagy külön beállítással indítod", "If you start it as administrator, or with a special setting")], {0, 1, 2})],
  other=[(("Power Automate for desktop", "nem akarsz kódot látni, inkább felvennéd, amit kattintasz."), ("Power Automate for desktop", "you would rather not see any code, and record your clicks instead.")),
         (("AutoHotkey", "gyorsbillentyűket és szövegrövidítéseket szeretnél, kicsi és régóta bevált eszközzel."), ("AutoHotkey", "you want hotkeys and text shortcuts from a small tool that has proved itself for years."))],
  src=[("Power Automate: árak", "https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing"), ("Power Automate: csomagok", "https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/types"), ("Power Automate: bejelentkezés", "https://learn.microsoft.com/en-us/power-automate/desktop-flows/requirements"), ("Power Automate: felvétel", "https://learn.microsoft.com/en-us/power-automate/desktop-flows/recording-flow"), ("Power Automate: Copilot", "https://learn.microsoft.com/en-us/power-automate/desktop-flows/copilot-in-power-automate-for-desktop"), ("Power Automate: rendszergazdaként", "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/run-power-automate-elevated-rights"), ("AutoHotkey", "https://www.autohotkey.com/"), ("AutoHotkey: dokumentáció", "https://www.autohotkey.com/docs/v2/"), ("AutoHotkey: rendszergazdai ablakok", "https://www.autohotkey.com/docs/v2/FAQ.htm")]),
}
SRC_EN = {"árak": "prices", "bejelentkezés": "signing in", "felvétel": "recording", "rendszergazdaként": "as administrator", "rendszergazdai ablakok": "administrator windows", "képernyőkép": "screenshots", "rajzolás a képre": "drawing on a picture", "szöveg a képen": "text in a picture", "funkciók": "features", "fájlformátum": "file format", "ár": "price", "hangvezérlés": "voice control", "magyar mondatok": "Hungarian sentences", "a Siri nyelvei": "Siri languages", "telepítés": "installation", "kérés az átvételre": "request for takeover", "otthoni központ": "home hub", "csomagok": "plans", "vizsgálatok": "audits", "vizsgálat": "audit", "dokumentáció": "documentation", "más eszközökön": "on other devices", "emlékeztetők": "reminders", "megosztás": "sharing", "2FA-kódok": "2FA codes"}

def pictures(name, hu, en):
    """The same window in both languages (scripts/, made by scripts_pictures.py)."""
    return '<div class="demo window">' + "".join(f'<img data-{l} src="{name}-{l}.webp" alt="{alt}" width="2560" height="1600" loading="lazy">' for l, alt in (("hu", hu), ("en", en))) + "</div>"


DEMO = {
 "scripts": pictures("run", "Egy futás képe a Perecix Scriptsben: két lépés kész, az AI következik.", "A run in Perecix Scripts: two steps are done, and it is the AI’s turn."),
 "home": '''<div class="demo"><div class="nodes" id="nodes">''' + "".join(f'<button type="button" class="node{" lead" if i == 0 else ""}" aria-pressed="true"><b>{two(h, e)}</b><small></small><i></i></button>' for i, (h, e) in enumerate((("Nappali", "Living room"), ("Padlás", "Attic"), ("Műhely", "Workshop")))) + '''</div><p class="say" id="say" role="status"></p></div>
<script>addEventListener('DOMContentLoaded',()=>{const N=[...$('nodes').children],L={hu:{lead:'Ez most a központ',on:'Készen áll',off:'Kikapcsolva',calm:'Minden a helyén.',move:'Kiesett a központ. A többiek választanak…',took:n=>'A '+n+' átvette. A szabályok, a jelenetek és a család hozzáférése megmaradt.',low:'Egyetlen gép maradt. Átvenni már nincs kinek, kapcsolj vissza egyet.'},en:{lead:'This is the central now',on:'Standing by',off:'Switched off',calm:'Everything in its place.',move:'The central is gone. The others are choosing…',took:n=>'The '+n.toLowerCase()+' took over. Your rules, scenes and the family’s access are all still there.',low:'Only one machine is left. No one can take over, so switch one back on.'}};
let on=[1,1,1],lead=0,msg='calm',timer;const name=i=>N[i].querySelector('b [data-'+root.lang+']').textContent;
const show=()=>{const t=L[root.lang];N.forEach((n,i)=>{n.classList.toggle('off',!on[i]);n.classList.toggle('lead',i===lead);n.setAttribute('aria-pressed',!!on[i]);n.querySelector('small').textContent=!on[i]?t.off:i===lead?t.lead:t.on});$('say').textContent=msg==='took'?t.took(name(lead)):t[msg]};
N.forEach((n,i)=>n.onclick=()=>{on[i]=on[i]?0:1;const up=on.filter(Boolean).length;
 if(lead<0||!on[lead]){lead=-1;clearTimeout(timer);if(up>=2){msg='move';timer=setTimeout(()=>{lead=on.findIndex(Boolean);msg='took';show()},1100)}else msg='low'}else msg=up<2?'low':'calm';show()});
addEventListener('language',show);show()})</script>''',
 "capture": '<div class="demo pair"><div class="switch">' + "".join(f'<button type="button" aria-pressed="{str(i == 1).lower()}">{two(*t)}</button>' for i, t in enumerate((("Ezt látod", "What you see"), ("Ezt küldöd", "What you send")))) + '</div><div class="pics">'
   + "".join(f'<div aria-hidden="{str(i == 0).lower()}">' + "".join(f'<img data-{l} src="{name}-{l}.webp" alt="{alt[l]}" width="{w}" height="{h}" loading="lazy">' for l in ("hu", "en")) + "</div>" for i, (name, w, h, alt) in enumerate((
     ("before", 1800, 1040, {"hu": "Egy mintabolt rendeléseinek listája, benne egy kártyaszám.", "en": "The list of orders of a sample shop, with a card number in it."}),
     ("after", 1976, 1042, {"hu": "Ugyanaz a lista színes háttéren: egy nyíl és az „Ez miért vár?” felirat egy bekarikázott állapotra mutat, a kártyaszám le van takarva, két sor ki van tépve.", "en": "The same list on a coloured background: an arrow with “Why is this waiting?” points at a circled state, the card number is covered, two rows are torn out."}))))
   + """</div></div>
<script>document.querySelectorAll('.pair .switch button').forEach((b,i,all)=>b.onclick=()=>{all.forEach((x,k)=>x.setAttribute('aria-pressed',k===i));document.querySelectorAll('.pair .pics>div').forEach((d,k)=>d.setAttribute('aria-hidden',k!==i))})</script>""",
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

TRAP = [
    (('Kicsi és független', 'Small and independent'), ('Magyar projekt, nem egy nagy cég. Nincs benne reklám, és nem gyűjt rólad semmit, amit el lehetne adni.', 'A project from Hungary, not a big company. It has no ads, and collects nothing about you that could be sold.')),
    (('Nincs mögötte szerverpark', 'No server farm behind it'), ('Az appok a te gépeden futnak, a szinkron a saját Google Drive-odon át megy. Nincs drága szerver, amelynek az árát valakinek meg kellene fizetnie.', 'The apps run on your machine and sync through your own Google Drive. There is no costly server that somebody has to pay for.')),
    (('Ezt bárki mondhatja', 'Anyone can say that'), ('Ezért nyilvános a kód. Megnézheted, vagy megnézetheted valakivel, akiben megbízol: <a href="https://github.com/gyorgyreti/perecix-safe">a Safe forráskódja</a>.', 'That is why the code is public. Look for yourself, or ask someone you trust to look: <a href="https://github.com/gyorgyreti/perecix-safe">the source of Safe</a>.')),
    (('És ha meggondolod magad?', 'And if you change your mind?'), ('Viszed, ami a tiéd. A jelszavaidat egy fájlba mented, és már mehetsz is velük bárhová.', 'Take what is yours. Save your passwords to a file and go anywhere with them.')),
]
MORE_END = {"safe": f'''<section class="block">
  <h3>{two("Ki áll mögötte?", "Who is behind&nbsp;it?")}</h3>
  <dl>
{"".join(f"    <div><dt>{two(*t)}</dt><dd>{two(*d)}</dd></div>" + chr(10) for t, d in TRAP)}  </dl>
</section>''',
 "scripts": f'''<section class="block">
  <h3>{two("Semmi nem fut a tudtod nélkül.", "Nothing runs behind your back.")}</h3>
  <p>{two("Egy script bármelyik ablakban dolgozhat; Windowson rendszergazdaként fut, Macen a te engedélyeddel. Ezért minden új és minden megváltozott script megáll nálad: látod, mi változott, és mihez nyúlna. Jóváhagyni csak te tudsz, az AI nem.", "A script can work in any window: on Windows it runs as administrator, on a Mac with your permission. That is why every new and every changed script stops at you: you see what has changed, and what it would touch. Only you can approve it. An AI can’t.")}</p>
  {pictures("approve", "Egy módosított script jóváhagyása: zöld és piros sorok, mellette, hogy mit használ.", "Approving a changed script: green and red lines, and beside them what it uses.")}
</section>''',
 "capture": f'''<section class="block">
  <h3>{two("Minden eszköz egy ablakban.", "Every tool in one window.")}</h3>
  <p>{two("Balra, amivel rajzolsz. Jobbra, amitől szép lesz. Alul a korábbi képeid.", "On the left, what you draw with. On the right, what makes it look good. At the bottom, your earlier pictures.")}</p>
  <div class="demo window">{"".join(f'<img data-{l} src="editor-{l}.webp" alt="{alt}" width="2560" height="1600" loading="lazy">' for l, alt in (("hu", "A Perecix Capture szerkesztője egy mintaképpel."), ("en", "The editor of Perecix Capture with a sample picture.")))}</div>
</section>
<section class="block">
  <h3>{two("Ha mozog, vedd fel.", "If it moves, record it.")}</h3>
  <p>{two("Egy terület, egy ablak vagy a képernyő, a mikrofonnal és a gép hangjával. Utána végighúzod az egeret azon, ami nem kell, és kiveszed. Meggondoltad? Kattints a csíkos részre, és visszakerül, mert az eredeti felvétel megmarad. A végén MP4 vagy GIF lesz belőle.", "An area, a window or the screen, with the microphone and the sound of your computer. Then drag along what you don’t need and take it out. Changed your mind? Click the striped part and it comes back, because the original recording stays. In the end it becomes an MP4 or a GIF.")}</p>
  <div class="demo window">{"".join(f'<img data-{l} src="cutter-{l}.webp" alt="{alt}" width="2560" height="1600" loading="lazy">' for l, alt in (("hu", "A Perecix Capture vágója egy mintavideóval."), ("en", "The cutter of Perecix Capture with a sample video.")))}</div>
</section>
<section class="block">
  <h3>{two("Egész weboldal? Egyetlen kép.", "A whole web page? One picture.")}</h3>
  <p>{two("A Chrome-bővítmény végiggörgeti az oldalt, és egy képpé vagy PDF-fé rakja össze. Egyetlen elemet is kijelölhetsz rajta. Csak azt a lapot látja, amelyiken rákattintasz.", "The Chrome extension scrolls through the page and puts it together as one picture or a PDF. You can pick a single element too. It sees only the tab you click it on.")}</p>
  <dl class="steps">
    <div><dt>{two("Töltsd le", "Download it")}</dt><dd>{two('A <a href="https://github.com/gyorgyreti/perecix-capture/releases/latest">kiadások oldalán</a> a perecix-capture-extension kezdetű zip az. Csomagold ki egy mappába, amely ott is marad.', 'On the <a href="https://github.com/gyorgyreti/perecix-capture/releases/latest">releases page</a> it is the zip that starts with perecix-capture-extension. Unpack it into a folder that stays there.')}</dd></div>
    <div><dt>{two("Nyisd meg a bővítményeket", "Open the extensions")}</dt><dd>{two("Írd a Chrome címsorába: chrome://extensions, és kapcsold be a Fejlesztői módot.", "Type chrome://extensions into Chrome’s address bar, and turn on Developer mode.")}</dd></div>
    <div><dt>{two("Töltsd be", "Load it")}</dt><dd>{two("Kicsomagolt bővítmény betöltése, majd válaszd ki a mappát. Az új változatot később is így kell feltenni, mert a Chrome áruházában még nincs bent.", "Click Load unpacked and choose the folder. New versions are added the same way, because it is not in the Chrome Web Store yet.")}</dd></div>
  </dl>
</section>'''}


def button(repo, label, note, more=""):
    return f'''<div class="get" data-repo="{repo}"{more}>
      <a class="btn" href="https://github.com/gyorgyreti/{repo}/releases/latest"><b>{two(*label)}</b><small></small></a>
      <p>{two(*note)}</p>
    </div>'''


def phone(root):
    """Perecix itself is for computers: a phone gets the apps that run on it, side by side. index.html has the same by hand."""
    for_what = {"safe": ("A jelszavaidnak", "Your passwords"), "notes": ("A teendőidnek", "Your to-dos")}
    cards = "".join(f'''
      <div class="get" data-repo="{GET[k]}">
        <img src="{root}icon/perecix-{k}.svg" alt="" width="72" height="72">
        <strong>{k.capitalize()}</strong>
        <p>{two(*for_what[k])}</p>
        <a class="btn" href="https://github.com/gyorgyreti/{GET[k]}/releases/latest"><b>{two("Letöltés", "Download")}<span class="hid">: {k.capitalize()}</span></b><small></small></a>
      </div>''' for k in PHONE)
    return f'''<div class="phone" data-on="phone" hidden>{cards}
    </div>'''


def get(key):
    """The download of the app; for Home, Perecix, which shows how to install it (on a phone: the apps for phones)."""
    own = lambda k, more="": button(GET[k], (k.capitalize() + " letöltése", "Download " + k.capitalize()), APPS[k]["fine"], more)
    if key in GET:
        return own(key, "" if key in PHONE else ' data-for="computer"')
    later = {"home": ("Innen éred el a többi Perecix appot, és itt a Home telepítési útmutatója is. Windows, macOS.", "Your way to the other Perecix apps, and to the guide for installing Home. Windows, macOS.")}[key]
    return button("perecix-app", ("Telepítsd a Perecixet", "Install Perecix"), later, ' data-on="computer"') + phone("../")


PAGES = {"home": [("devices", "Mit ismer már?", "What it knows already"), ("install", "Mi kell hozzá?", "What it needs"), ("install/#video", "A telepítés videón", "Watch the installation"), ("dev", "Fejlesztőknek", "For developers")]}


def tile(key):
    """The move itself, silent and over and over, when it was filmed (<app>/clip-hu.mp4, clip-en.mp4); else the logo."""
    if not os.path.exists(os.path.join(ROOT, key, "clip-hu.mp4")):
        return f'<div class="tile"><perecix-logo variant="{key}"></perecix-logo></div>'
    clips = "".join(f'<video data-{l} src="clip-{l}.mp4" poster="clip-{l}.jpg" width="800" height="800" preload="none" muted loop playsinline></video>' for l in ("hu", "en"))
    return f'<button type="button" class="tile clip">{clips}<span class="hid">{two("Mozgókép: megállítás, indítás", "Clip: pause, play")}</span></button>'


def show(key, a):
    """What the app does, seen: its demo, or its video once <app>/video-hu.mp4 and video-en.mp4 are there; nothing until then. With texts of its own ("film") the video comes first and the demo stays. "more": one more video after it, the same one in both languages."""
    if "film" in a:
        more = "\n" + block(a["more"][1:], f'<video class="demo" src="{a["more"][0]}.mp4" poster="{a["more"][0]}.jpg" preload="none" playsinline controls></video>') if "more" in a else ""
        return film(key, a["film"]) + more + "\n" + block(a["demo"], DEMO[key])
    return film(key, a["demo"])


def block(text, seen):
    return f'''<section class="block">
  <h3>{two(text[0], text[1])}</h3>
  <p>{two(text[2], text[3])}</p>
  {seen}
</section>'''


def film(key, text):
    seen = DEMO.get(key)
    if all(os.path.exists(os.path.join(ROOT, key, f"video-{l}.mp4")) for l in ("hu", "en")):
        seen = "\n  ".join(f'<video class="demo" data-{l} src="video-{l}.mp4" poster="video-{l}.jpg" preload="none" playsinline controls></video>' for l in ("hu", "en"))
        seen += "\n  <script>addEventListener('language',()=>document.querySelectorAll('video.demo').forEach(v=>v.pause()))</script>"
    return block(text, seen) if seen else ""


def page(key, a):
    name = key.capitalize()
    story = "\n".join(f'      <li><button type="button" data-s="{s}">{two(h, e)}</button></li>' for s, h, e in a["story"])
    why = "\n".join(f"    <div><dt>{two(*t)}</dt><dd>{two(*d)}</dd></div>" for t, d in a["why"])
    head = f'<th scope="col" role="columnheader"><span hidden>-</span></th><th scope="col" role="columnheader" class="us">{US}{name}</th>' + "".join(f'<th scope="col" role="columnheader">{c}</th>' for c in a["cols"])
    rows = ""
    names = [US + name] + a["cols"]
    ours = ("A mi oszlopunk a mostani változat.", "Our column is the version you can download today.") if key in GET else ("A mi oszlopunk a most készülő változat.", "Our column is the version in the making.")
    filmed = 'class="tile clip"' in tile(key)
    asof = a.get("asof", ("2026. december 22-i", "22 December 2026"))
    for title, us, others, strong in a["rows"]:      # strong: who is good at this, 0 is us
        rows += f'<tr role="row"><th scope="row" role="rowheader">{two(*title)}</th>' + "".join(
            f'<td role="cell" data-name="{names[i]}" class="{"us " if i == 0 else ""}{"best" if i in strong else ""}">{two(*c)}</td>' for i, c in enumerate([us] + others)) + "</tr>\n"
    other = "\n".join(f"    <li><span data-hu><b>{h[0]}</b>, ha {h[1]}</span><span data-en><b>{e[0]}</b> if {e[1]}</span></li>" for h, e in a["other"])

    def source(t, u):
        base, _, rest = t.partition(": "); en = f"{base}: {SRC_EN.get(rest, rest)}" if rest else t
        return f'<a href="{u}">{two(t, en)}</a>'
    others = "".join(f'<a data-in href="../{k}/">{k.capitalize()}</a>' for k in ORDER if k != key)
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
<link rel="stylesheet" href="../bar.css">
</head>
<body class="product">
{nav.bar("../", key)}
<main>
<section class="app">
  {tile(key)}
  <div>
    {f'<span class="soon">{two(*MADE[key])}</span>' if key in MADE else ""}
    <h1>{name}</h1>
    <p>{two(*a["claim"])}</p>
    <p class="d">{two(*a["about"])}</p>
    {"" if filmed else f'<ol class="story">{chr(10)}{story}{chr(10)}    </ol>'}
    {get(key) if key in GET else f'<p class="fine">{two(*a["fine"])}</p>'}{"".join(f'<a class="more" data-in href="{u if "#" in u else u + "/"}">{two(h, e)}</a> ' for u, h, e in PAGES.get(key, []))}
  </div>
</section>
{MORE.get(key, "")}
{show(key, a)}
<section class="block">
  <h3>{two(*a["why_title"])}</h3>
  <dl>
{why}
  </dl>
</section>
{MORE_END.get(key, "")}
<section class="block">
  <h3>{two("Nézd meg a többiek mellett.", "See it next to the others.")}</h3>
  <p>{two(f"Nem szépítünk. A pont azé, aki az adott sorban erős, akkor is, ha nem mi vagyunk azok. {ours[0]}", f"No sugar-coating. The dot goes to whoever is strong in that row, even when it isn’t us. {ours[1]}")}</p>
  <p class="key">{two("Ebben erős.", "Strong at this.")}</p>
  <div class="cmp"><table role="table"><thead role="rowgroup"><tr role="row">{head}</tr></thead><tbody role="rowgroup">
{rows}</tbody></table></div>
  <p class="src">{two(f"Források, {asof[0]} állapot:", f"Sources, as of {asof[1]}:")} {", ".join(source(*s) for s in a["src"])}. {two("A terméknevek a tulajdonosaikéi.", "Product names belong to their owners.")}</p>
</section>
<section class="block">
  <h3>{two("Őszintén: mikor válassz mást?", "Honestly: when to pick something else")}</h3>
  <ul class="other">
{other}
  </ul>
</section>
<section class="next"><div><h3>{two(*a["end"])}</h3>{get(key)}<nav>{others}<a data-in href="../">Perecix</a></nav></div></section>
</main>
<script type="module" src="../web/perecix-logo.js"></script>
<script src="../bar.js"></script>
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
import home_pages
for page_file, here in (("index.html", ""), ("design/index.html", "design")):      # written by hand, but for the bar
    path = os.path.join(ROOT, page_file)
    text = nav.put(open(path).read(), nav.bar("../" if here else "", here))
    with open(path, "w") as f:
        f.write(text)
for page_file in ["index.html", "design/index.html"] + [f"{k}/index.html" for k in APPS] + home_pages.make():
    path = os.path.join(ROOT, page_file)
    text = open(path).read()
    for name in ("site.css", "site.js", "bar.css", "bar.js", "web/perecix-logo.js"):
        version = hashlib.sha256(open(os.path.join(ROOT, name), "rb").read()).hexdigest()[:8]
        text = re.sub(r'((?:href|src)="(?:\.\./)*' + re.escape(name) + r')(?:\?v=\w+)?"', rf'\1?v={version}"', text)
    with open(path, "w") as f:
        f.write(text)
