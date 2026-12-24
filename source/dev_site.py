"""Home's developer pages and its editor (home/dev/): built from the Home repository's Dev Tool.

    python3 source/dev_site.py ../perecix-home

Run it after a Home release. It stops if the build holds a private address, a user's folder or a key.
"""
import json, os, re, shutil, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "home", "dev")
SECRETS = [rb"-----BEGIN [A-Z ]*PRIVATE KEY-----\s*[A-Za-z0-9+/=]{40}", rb"gh[pousr]_[A-Za-z0-9]{30}", rb"/Users/[a-z]", rb"C:\\\\Users\\\\[a-z]",
           rb"[\w.+-]+@(?:gmail|icloud|outlook|hotmail|freemail|citromail)\.[a-z]{2,}"]
# What the pages are made with: named, with its licence and the place of its source.
LICENCES = [("pyodide", "https://github.com/pyodide/pyodide (with CPython, https://www.python.org/psf/license/)"), ("monaco-editor", "https://github.com/microsoft/monaco-editor"),
            ("react", "https://github.com/facebook/react"), ("react-dom", "https://github.com/facebook/react"), ("@mui/material", "https://github.com/mui/material-ui"),
            ("@mui/icons-material", "https://github.com/mui/material-ui"), ("@emotion/react", "https://github.com/emotion-js/emotion")]
# The editor has a short address of its own.
EDITOR = """<!DOCTYPE html>
<html lang="hu"><head><meta charset="utf-8"><title>Perecix Home</title><meta name="viewport" content="width=device-width, initial-scale=1">
<script>location.replace('../' + location.search + '#/editor')</script><meta http-equiv="refresh" content="1;url=../#/editor"></head>
<body><a href="../#/editor">Perecix Home</a></body></html>
"""


def editor():
    for name in ("editor", "osszerako"):      # the second is its old address
        os.makedirs(os.path.join(OUT, name), exist_ok=True)
        with open(os.path.join(OUT, name, "index.html"), "w", encoding="utf-8") as f:
            f.write(EDITOR)


def main(home):
    subprocess.run(["npm", "run", "build", "--workspace", "@george-home/devtool"], cwd=home, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    built = os.path.join(home, "devtool", "dist")
    for folder, _, names in os.walk(built):
        for name in names:
            with open(os.path.join(folder, name), "rb") as f:
                data = f.read()
            # Python's own files name their authors (they are public already): only Home's are checked for addresses.
            for secret in SECRETS[:-1] if os.path.basename(folder) == "pyodide" else SECRETS:
                found = re.search(secret, data)
                if found:
                    sys.exit(f"{name}: {found.group()[:40]!r} must not go out")
    shutil.rmtree(OUT, ignore_errors=True)
    shutil.copytree(built, OUT)
    editor()
    with open(os.path.join(OUT, "licences.txt"), "w", encoding="utf-8") as f:
        for name, source in LICENCES:
            package = next(p for p in (os.path.join(home, place, "node_modules", name) for place in ("devtool", "")) if os.path.isdir(p))
            with open(os.path.join(package, "package.json"), encoding="utf-8") as j:
                about = json.load(j)
            f.write(f"{name} {about['version']} ({about['license']}), {source}\n")
            for text in ("LICENSE", "LICENSE.txt", "LICENSE.md", "ThirdPartyNotices.txt"):
                if os.path.isfile(os.path.join(package, text)):
                    with open(os.path.join(package, text), encoding="utf-8") as t:
                        f.write("\n" + t.read().strip() + "\n")
            f.write("\n" + "-" * 80 + "\n\n")
    with open(os.path.join(home, "VERSION"), encoding="utf-8") as f, open(os.path.join(OUT, "version.txt"), "w", encoding="utf-8") as to:
        to.write(f.read().strip() + "\n")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "..", "perecix-home"))
