"""Reads the devices of Perecix Home from its repository into source/devices.json: python3 source/devices.py [../perecix-home]
Then python3 source/pages.py makes the page. Only names and "was it tried on a real device" go in."""
import glob, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
FROM = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "..", "..", "george-home")


def load(*path):
    with open(os.path.join(FROM, *path), encoding="utf-8") as f:
        return json.load(f)


real, out = load("docs", "meghajtok-allapota.json")["real"], {}
for path in sorted(glob.glob(os.path.join(FROM, "drivers", "*", "manifest.json"))):
    key = os.path.basename(os.path.dirname(path))
    hungarian = load("drivers", key, "strings.hu.json").get("models", {})
    models = []
    for m in load("drivers", key, "models.json")["models"]:
        said = real.get(f"{key}/{m['name']}", real.get(key, ""))
        tried = "yes" if said.startswith("igen") else "part" if said.startswith(("részben", "folyamatban")) else "no"
        models.append([hungarian.get(m["name"], m["name"]), m["name"], tried])
    out[key] = models
with open(os.path.join(HERE, "devices.json"), "w", encoding="utf-8") as f:
    f.write("{\n" + ",\n".join(f' {json.dumps(k)}: [\n' + ",\n".join("  " + json.dumps(m, ensure_ascii=False) for m in v) + "\n ]" for k, v in out.items()) + "\n}\n")
print(len(out), "drivers,", sum(map(len, out.values())), "models")
