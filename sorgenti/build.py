"""Rifà storymap.html, prova-guidata.html, pannello.js e campionario.html dai sorgenti, con il font Jost incluso.
Uso: python3 sorgenti/build.py  (dalla cartella del repository)
     python3 sorgenti/build.py --percorso <PERCORSO.md>
       -> storymap-<nome>.html e prova-guidata-<nome>.html nella cartella corrente,
          con quel percorso già caricato: sono le copie da pubblicare e da mandare."""
import base64, json, pathlib, re, sys

qui = pathlib.Path(__file__).resolve().parent
radice = qui.parent
sys.path.insert(0, str(radice))
import genera  # il campionario prende il suo :root da esempi/tokens-web.json, come farebbe un progetto

def b64(nome):
    return base64.b64encode((qui / "font" / nome).read_bytes()).decode()

def sicuro(testo):
    # dentro <script> un "</" chiuderebbe il tag
    return testo.replace("</", "<\\/")

def esempio(nome):
    return sicuro((radice / "esempi" / nome).read_text(encoding="utf-8"))

percorso, nome = None, None
if len(sys.argv) == 3 and sys.argv[1] == "--percorso":
    testo = pathlib.Path(sys.argv[2]).read_text(encoding="utf-8")
    titolo = re.search(r"^#\s+(.+)", testo, re.M)
    nome = re.sub(r"[^a-z0-9]+", "-", (titolo.group(1) if titolo else "percorso").lower()).strip("-") or "percorso"
    percorso = sicuro(testo)
elif len(sys.argv) > 1:
    sys.exit(__doc__)

jost, jostx = b64("Jost.woff2"), b64("Jost-latin-ext.woff2")
fisso = "true" if percorso else "false"
fototag, fotoordina = esempio("FotoTag-PERCORSO.md"), esempio("FotoOrdina-PERCORSO.md")

s = (qui / "storymap-sorgente.html").read_text(encoding="utf-8")
s = s.replace("__JOSTX__", jostx).replace("__JOST__", jost).replace("__FISSO__", fisso)
s = s.replace("__ESEMPIO2__", percorso or fototag).replace("__ESEMPIO__", fotoordina)

f = (qui / "fonts.css").read_text(encoding="utf-8").replace("__JOSTX__", jostx).replace("__JOST__", jost)
p = (qui / "prova-guidata-sorgente.html").read_text(encoding="utf-8")
p = p.replace("__FONTS__", f).replace("__FISSO__", fisso)
p = p.replace("__ES0__", percorso or fototag).replace("__ES1__", fotoordina)
classi = (qui / "classi.js").read_text(encoding="utf-8")  # griglia e classi: le stesse nella prova guidata e in pannello.js
p = p.replace("__CLASSI__", sicuro(classi))

if percorso:
    dove = pathlib.Path.cwd()
    (dove / f"storymap-{nome}.html").write_text(s, encoding="utf-8")
    (dove / f"prova-guidata-{nome}.html").write_text(p, encoding="utf-8")
    print(f"Fatto: storymap-{nome}.html, prova-guidata-{nome}.html in {dove}")
else:
    (radice / "storymap.html").write_text(s, encoding="utf-8")
    (radice / "prova-guidata.html").write_text(p, encoding="utf-8")
    (radice / "pannello.js").write_text((qui / "pannello-sorgente.js").read_text(encoding="utf-8").replace("__CLASSI__", classi), encoding="utf-8")
    radici = genera.css(json.loads((radice / "esempi" / "tokens-web.json").read_text(encoding="utf-8")))
    c = (qui / "campionario-sorgente.html").read_text(encoding="utf-8").replace("__ROOT__", radici.strip())
    (radice / "campionario.html").write_text(c, encoding="utf-8")
    print("Fatto: storymap.html, prova-guidata.html, pannello.js, campionario.html")
