"""Rifà storymap.html e prova-guidata.html dai sorgenti, con il font Jost incluso.
Uso: python3 sorgenti/build.py  (dalla cartella del repository)"""
import base64, pathlib

qui = pathlib.Path(__file__).resolve().parent
radice = qui.parent

def b64(nome):
    return base64.b64encode((qui / "font" / nome).read_bytes()).decode()

def esempio(nome):
    # dentro <script> un "</" chiuderebbe il tag
    return (radice / "esempi" / nome).read_text(encoding="utf-8").replace("</", "<\\/")

jost, jostx = b64("Jost.woff2"), b64("Jost-latin-ext.woff2")

s = (qui / "storymap-sorgente.html").read_text(encoding="utf-8")
s = s.replace("__JOSTX__", jostx).replace("__JOST__", jost)
s = s.replace("__ESEMPIO2__", esempio("FotoTag-PERCORSO.md")).replace("__ESEMPIO__", esempio("FotoOrdina-PERCORSO.md"))
(radice / "storymap.html").write_text(s, encoding="utf-8")

f = (qui / "fonts.css").read_text(encoding="utf-8").replace("__JOSTX__", jostx).replace("__JOST__", jost)
p = (qui / "prova-guidata-sorgente.html").read_text(encoding="utf-8")
p = p.replace("__FONTS__", f).replace("__ES0__", esempio("FotoTag-PERCORSO.md")).replace("__ES1__", esempio("FotoOrdina-PERCORSO.md"))
(radice / "prova-guidata.html").write_text(p, encoding="utf-8")
print("Fatto: storymap.html, prova-guidata.html")
