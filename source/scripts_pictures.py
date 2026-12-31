"""The pictures of scripts/, made by the app itself with made-up scripts: run-hu.webp, approve-hu.webp and the same in English.

python scripts_pictures.py <perecix-scripts repository> <perecix-scripts.exe built with "drive"> <python 3.13>     (needs Pillow)

It opens the app's window: run it where that does not disturb.
"""
import base64, io, json, pathlib, sys, tempfile

REPO, EXE, PYTHON = sys.argv[1:4]
OUT = pathlib.Path(__file__).resolve().parent.parent / "scripts"
sys.argv = [sys.argv[0], EXE, PYTHON]
sys.path.insert(0, str(pathlib.Path(REPO, "app", "test")))
import drive
drive.NAME = "AI"
from PIL import Image

T = {
    "hu": dict(name="Heti összefoglaló", about="Összegyűjti a hét számait, és elküldi a csapatnak.", sales="Eladások letöltése", stock="Készlet letöltése", text="Szöveg megírása",
               task="Írd le négy mondatban, mi változott a múlt héthez képest.", back="az összefoglaló", save="Jelentés mentése", look="Átnézés", see="Nézd át, és ha jó, mehet.", send="Kiküldés",
               got="Megjött 7 nap adata", stored="Beolvasva 214 tétel", tidy="Letöltések rendezése", tidied="A régi letöltéseket mappákba teszi.", find="Régi fájlok keresése", move="Áthelyezés mappákba",
               note="A képeket mostantól külön mappába teszi.", other="Próbaszerver", others="Elindítja a próbaszervert.", start="Indítás", week="Hét", last="Számok mentése", lasts="Minden este elmenti a számokat."),
    "en": dict(name="Weekly summary", about="Collects the numbers of the week and sends them to the team.", sales="Download sales", stock="Download stock", text="Write the text",
               task="Say in four sentences what has changed since last week.", back="the summary", save="Save the report", look="Check it", see="Read it, and let it go if it is fine.", send="Send it",
               got="7 days of data received", stored="214 items read", tidy="Tidy the downloads", tidied="Puts old downloads into folders.", find="Find old files", move="Move them into folders",
               note="Pictures now go into a folder of their own.", other="Test server", others="Starts the test server.", start="Start", week="Week", last="Save the numbers", lasts="Saves the numbers every evening."),
}


def scripts(t):
    summary = drive.script(t["name"], t["about"], f'''from perecix import ai, http, log, result, step, together, wait, you

with together():
    with step("{t["sales"]}"):
        wait(0.4)
        log("{t["got"]}")
    with step("{t["stock"]}"):
        wait(0.9)
        log("{t["stored"]}")

text = ai.turn("{t["text"]}", "{t["task"]}", returns={{"text": "{t["back"]}"}})

with step("{t["save"]}"):
    wait(0.1)

you.turn("{t["look"]}", "{t["see"]}")

with step("{t["send"]}"):
    wait(0.1)

result(text=text.text)
''', version=4, uses='"net:reports.example.com"')
    tidy = lambda more, version: drive.script(t["tidy"], t["tidied"], f'''from pathlib import Path
from perecix import log, step

downloads = Path.home() / "Downloads"

with step("{t["find"]}"):
    old = [f for f in downloads.iterdir() if f.is_file()]
    log(len(old))

with step("{t["move"]}"):
    for f in old:
{more}''', version=version)
    before = '''        folder = downloads / f.suffix.strip(".")
        folder.mkdir(exist_ok=True)
        f.rename(folder / f.name)
'''
    after = '''        kind = "pictures" if f.suffix in (".png", ".jpg") else f.suffix.strip(".")
        folder = downloads / kind
        folder.mkdir(exist_ok=True)
        f.rename(folder / f.name)
'''
    plain = lambda name, about: drive.script(name, about, f'from perecix import step\n\nwith step("{t["start"]}"):\n    pass\n')
    return {"weekly-summary": summary, "tidy-downloads": tidy(before, 1), "test-server": plain(t["other"], t["others"]), "save-numbers": plain(t["last"], t["lasts"])}, tidy(after, 2)


def picture(app, name, language):
    app.pictures.ask("main", "Emulation.setDeviceMetricsOverride", width=1280, height=800, deviceScaleFactor=2, mobile=False)
    drive.time.sleep(.6)
    png = base64.b64decode(app.pictures.ask("main", "Page.captureScreenshot", format="png")["data"])
    Image.open(io.BytesIO(png)).convert("RGB").save(OUT / f"{name}-{language}.webp", quality=86, method=6)


OUT.mkdir(exist_ok=True)
for language, t in T.items():
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        files = pathlib.Path(tmp, "home", "Perecix Scripts")
        files.mkdir(parents=True)
        sources, change = scripts(t)
        for id_, source in sources.items():
            (files / f"{id_}.py").write_text(source, encoding="utf-8", newline="\n")
        app = drive.App(pathlib.Path(tmp))
        try:
            app.until("the page", lambda: app.js("!!document.querySelector('nav')"))
            app.call("set_settings", patch={"language": language, "theme": "light"})
            for id_ in sources:
                app.go(f"review/{id_}")
                app.click({"hu": "Jóváhagyom", "en": "Approve"}[language])
                app.until("approved", lambda: app.call("get_script", id=id_)["standing"] == "approved")
            ai = drive.Ai()
            ai.tool("list_scripts", good=False)
            info = app.until("it asks", lambda: (i := app.call("get_info"))["settings"]["clients"] and i)
            app.click({"hu": "Engedélyezem", "en": "Allow"}[language])
            app.until("it is let in", lambda: app.call("get_info")["settings"]["clients"][0]["allowed"])
            app.go("script/weekly-summary")
            app.click(t["start"])
            app.until("the AI's turn", lambda: any(r["state"] == "ai" for r in app.call("list_runs")), 30)
            run = app.call("list_runs")[0]["id"]
            app.go(f"run/{run}")
            picture(app, "run", language)
            ai.tool("propose_script", script="tidy-downloads", source=change, note=t["note"])
            app.go("proposal/" + app.call("list_proposals")[0]["id"])
            app.sees(t["note"])
            picture(app, "approve", language)
            print("ok:", language, flush=True)
        finally:
            app.p.stdin.close()
            try:
                app.p.wait(10)
            except drive.subprocess.TimeoutExpired:
                app.p.kill()
