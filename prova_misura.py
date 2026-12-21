"""Controllo veloce del misuratore su un progetto finto in Python con Qt: python3 prova_misura.py"""
import os, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import misura

QT = '''from PyQt6.QtGui import QColor, QFont
# commento con #add e setFixedWidth(999) da non contare
class Finestra(QWidget):
    def __init__(self):
        self.setFixedSize(320, 240)
        lay.setContentsMargins(8, 8, 8, 8); lay.setSpacing(Tema.Spazio.medio)
        f = QFont("Jost", 13); f.setPixelSize(12)
        self.anim.setDuration(250)
        bordo = QColor("#ABC"); fondo = QColor(20, 30, 40)
        titolo = "# titolo"; self.setFixedWidth(40)
        self.setStyleSheet("""
            QPushButton { padding: 6px 12px; border-radius: 4px; color: #aabbcc }
        """)
'''
with tempfile.TemporaryDirectory() as d:
    open(os.path.join(d, "finestra.py"), "w").write(QT)
    open(os.path.join(d, "immagini.py"), "w").write('img.resize(800, 600)\nx = "color: #fff"\n')  # niente Qt: non si legge
    os.makedirs(os.path.join(d, "venv")); open(os.path.join(d, "venv", "lib.py"), "w").write("w.setFixedWidth(5)\n")
    trovate, con_nome, letti = misura.leggi(d)
got = {}
for cat, v, *_ in trovate: got.setdefault(cat, []).append(v)
atteso = {"larghezze": [320, 40], "altezze": [240], "spazi": [8, 8, 8, 8, 6, 12], "testo": [13, 12], "durate": [0.25],
          "font": ["Jost"], "colori": ["#aabbcc", "rgb(20,30,40)", "#aabbcc"], "angoli": [4]}
for cat, valori in atteso.items():
    assert sorted(got.get(cat, []), key=str) == sorted(valori, key=str), (cat, got.get(cat))
assert set(got) == set(atteso), set(got) - set(atteso)
assert con_nome["swift"] == 1 and letti[".py"] == 1
# con la tabella per classe del pannello
import json
tok = tempfile.mktemp(suffix=".json")
px = lambda n: {"$type": "dimension", "$value": f"{n}px"}
json.dump({"spazio": {"minimo": px(4), "piccolo": px(8), "medio": px(12), "grande": px(20)}, "griglia": {"unita": px(4)},
           "classi": {"pulsante": {"altezza": px(40), "angolo": px(4)}}}, open(tok, "w"))
try:
    R = misura.riassunto(trovate, con_nome, 4, misura.tabella(tok))
finally:
    os.remove(tok)
assert R["fuori tabella"] == {"angoli": [], "spazi": ["6"], "altezze": ["240"], "larghezze": ["320"]}, R["fuori tabella"]

# web: nomi che ripetono il numero, icone, colonne, altezze e larghezze, durate, cartelle saltate, controllo che blocca
import subprocess
CSS = """:root{--f15:0.882rem;--corpo-testo:17px;--spazio-4:16px;--corpo-titolo-3:19px}
.a{font-size:var(--f15);padding:var(--spazio-4);height:36px;width:120px;transition:opacity .2s,transform 350ms}
.b{font:var(--corpo-testo) sans-serif;grid-template-columns:240px 1fr;z-index:20}
.c{grid-template-columns:repeat(auto-fill,minmax(var(--larghezza-scheda),1fr))}
@media (max-width:760px){.a{padding:12px}}
@media (max-width:759.98px){.a{padding:12px}}
@media (prefers-reduced-motion:reduce){.a{transition-duration:0.01ms}}
.filetto{height:1px;border-top:1px solid}
"""
HTML = """<svg class="ic" width="18" height="18" stroke-width="2.2"></svg><svg class="logo" width="100%"></svg><svg width="120"></svg><svg width="0" height="0"></svg><svg viewBox="0 0 320 180"><path stroke-width="1.2"/></svg>
<svg width="100%"><path stroke-width="3"/></svg>
<span>{{ic "plus" 22 2.4}}</span><span>{{ic .Icona 26}}</span>"""
tok = {"spazio": {"3": px(12), "4": px(16)}, "classi": {"pulsante": {"altezza": px(36)}}, "corpo": {"testo": px(17)},
       "larghezza": {"scheda": px(240)}, "durata": {"normale": {"$type": "duration", "$value": "200ms"}, "foglio": {"$type": "duration", "$value": "350ms"}},
       "livello": {"barra": {"$type": "number", "$value": 20}}, "rottura": {"media": px(760)},
       "icona": {"piccola": px(16), "media": px(20), "piccola-tratto": px(2.25)}}
with tempfile.TemporaryDirectory() as d:
    os.makedirs(os.path.join(d, "web")); os.makedirs(os.path.join(d, "docs"))
    open(os.path.join(d, "web", "stile.css"), "w").write(CSS)
    open(os.path.join(d, "web", "pagina.html"), "w").write(HTML)
    open(os.path.join(d, "docs", "prova.css"), "w").write(".x{padding:7px}")
    trovate, con_nome, _ = misura.leggi(d, icona=r'ic \S+ (\d+)(?: ([\d.]+))?')
    got = {}
    for cat, v, *_ in trovate: got.setdefault(cat, []).append(v)
    assert got["nomi-numero"] == ["--f15"] and con_nome["testo"] == 1, (got, con_nome)  # var(--corpo-testo) resta con nome
    assert got["altezze"] == [36, 1] and got["larghezze"] == [120] and got["colonne"] == ["240px 1fr"] and con_nome["colonne"] == 1
    assert sorted(got["icone"]) == [18, 22, 26] and sorted(got["tratti"]) == [2.2, 2.4], got
    R0 = misura.riassunto(trovate, con_nome, 4)
    assert R0["altezze"]["a_mano"] == 1 and R0["altezze"]["usi"] == 2 and R0["durate"]["a_mano"] == R0["durate"]["usi"] - 1, R0["durate"]  # 0.01ms non è a mano
    assert 7 not in got["spazi"]  # docs si salta
    assert 7 in [v for c, v, *_ in misura.leggi(d, includi=["docs"])[0] if c == "spazi"]
    tf = os.path.join(d, "tokens.json"); json.dump(tok, open(tf, "w"))
    R = misura.riassunto(trovate, con_nome, 4, misura.tabella(tf))
    F = R["fuori tabella"]
    assert R["breakpoint"]["a_mano"] == 0 and R["breakpoint"]["usi"] == 2, R["breakpoint"]  # le rotture dei token non sono a mano
    assert F["spazi"] == [] and F["altezze"] == [] and F["larghezze"] == ["120"] and F["durate"] == [] and F["livelli"] == [] \
        and F["breakpoint"] == [] and F["icone"] == ["18", "22", "26"] and F["tratti"] == ["2.2", "2.4"], F
    corri = lambda *a: subprocess.run([sys.executable, misura.__file__, os.path.join(d, "web"), "--out", os.path.join(d, "r.html"), *a],
                                      capture_output=True, text=True)
    assert corri().returncode == 0
    esito = corri("--token", tf, "--severo")
    assert esito.returncode == 1 and "--f15" in esito.stderr and "larghezze" in esito.stderr, esito.stderr
    conto = os.path.join(d, "conto.json"); open(conto, "w").write(corri("--json").stdout)
    assert corri("--prima", conto).returncode == 0
    open(os.path.join(d, "web", "altro.css"), "w").write(".z{margin:5px}")
    esito = corri("--prima", conto)
    assert esito.returncode == 1 and "spazi" in esito.stderr, esito.stderr
# con --json e senza --out nessun HTML; il JSON porta versione e opzioni; --prima avvisa se il conto viene da altre
with tempfile.TemporaryDirectory() as d:
    open(os.path.join(d, "a.css"), "w").write(".a{margin:5px}")
    e = subprocess.run([sys.executable, os.path.abspath(misura.__file__), d, "--json"], capture_output=True, text=True, cwd=d)
    assert e.returncode == 0 and not [f for f in os.listdir(d) if f.endswith(".html")], os.listdir(d)
    J = json.loads(e.stdout); assert J["strumento"]["versione"] == misura.VERSIONE and J["strumento"]["opzioni"]["rem"] == 16, J["strumento"]
    conto = os.path.join(d, "conto.json"); open(conto, "w").write(e.stdout)
    e = subprocess.run([sys.executable, misura.__file__, d, "--json", "--prima", conto, "--rem", "17"], capture_output=True, text=True, cwd=d)
    assert e.returncode == 0 and "Attenzione" in e.stderr and "1rem = 17px" in e.stderr, e.stderr
# --rem: 1rem nei token vale la radice del progetto, non sempre 16
with tempfile.TemporaryDirectory() as d:
    tf = os.path.join(d, "t.json"); json.dump({"spazio": {"4": {"$type": "dimension", "$value": "1rem"}}}, open(tf, "w"))
    misura.REM = 17
    try: assert 17 in misura.tabella(tf)["spazi"], misura.tabella(tf)
    finally: misura.REM = 16
# con il gruppo ombra nei token, un'ombra scritta per esteso è fuori; var(--ombra-bassa) no
with tempfile.TemporaryDirectory() as d:
    open(os.path.join(d, "a.css"), "w").write(".a{box-shadow:0 1px 2px #0002}.b{box-shadow:var(--ombra-bassa)}")
    tf = os.path.join(d, "t.json"); json.dump({"ombra": {"bassa": {"$type": "shadow", "$value": "0 1px 2px #0002"}}}, open(tf, "w"))
    tr, cn, _ = misura.leggi(d)
    assert misura.riassunto(tr, cn, 4, misura.tabella(tf))["fuori tabella"]["ombre"] == ["0 1px 2px #0002"]
print("ok")
