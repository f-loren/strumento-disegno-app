"""Controllo veloce del generatore: python3 prova_genera.py"""
import os, subprocess, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import genera

px = lambda n: {"$type": "dimension", "$value": f"{n}px"}
J = {"$description": "prova", "colore": {"tela": {"$type": "color", "$value": "#f7f5f0"}},
     "spazio": {"4": px(16)}, "corpo": {"testo": px(17)}, "interlinea": {"testo": px(24)}, "peso": {"testo": {"$type": "fontWeight", "$value": 400}},
     "classi": {"pulsante": {"altezza": px(36), "angolo": px(999), "corpo": {"$type": "dimension", "$value": "{corpo.testo}"}}},
     "durata": {"rapida": {"$type": "duration", "$value": "160ms"}}, "movimento": {"passo": {"$type": "transition",
     "$value": {"duration": "300ms", "delay": "0ms", "timingFunction": [.23, 1, .32, 1]}}}}
c = genera.css(J)
for riga in ("--colore-tela: #f7f5f0;", "--spazio-4: 16px;", "--pulsante-altezza: 36px;", "--pulsante-corpo: var(--corpo-testo);",
             "--durata-rapida: 160ms;", "--movimento-passo: 300ms cubic-bezier(0.23, 1, 0.32, 1) 0ms;"):
    assert riga in c, (riga, c)
s = genera.swift(J)
for riga in ("static let s4: CGFloat = 16", "static let corpo = Tema.Corpo.testo", "static let rapida: TimeInterval = 0.16",
             "static let testo: Font.Weight = .regular", "static let tela = Color(red: 0.969"):
    assert riga in s, (riga, s)
D = """---
name: Prova
colors:
  tela: "#fcfbf9"
  vecchio: "#000000"
typography:
  testo:
    fontSize: "16px"
    fontFeature: "tnum"
---
# Corpo del documento
"""
avvisi = []
n = genera.design(D, genera.front_matter(J), avvisi)
assert 'tela: "#f7f5f0"' in n and 'vecchio: "#000000"' in n and 'fontSize: "17px"' in n and 'fontFeature: "tnum"' in n, n
assert 'lineHeight: "24px"' in n and "name: Prova" in n and n.endswith("# Corpo del documento\n") and 'pulsante: "999px"' in n, n
assert avvisi == ["colors.vecchio"], avvisi
assert genera.design(n, genera.front_matter(J)) == n  # una seconda volta non cambia niente
with tempfile.TemporaryDirectory() as d:
    tok, out = os.path.join(d, "t.json"), os.path.join(d, "tema.css")
    open(tok, "w").write(__import__("json").dumps(J))
    corri = lambda *a: subprocess.run([sys.executable, genera.__file__, tok, "--css", out, *a], capture_output=True, text=True)
    assert corri().returncode == 0 and corri("--controlla").returncode == 0
    open(out, "a").write("/* a mano */")
    assert corri("--controlla").returncode == 1
print("ok")
