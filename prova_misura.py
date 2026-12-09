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
atteso = {"dimensioni": [320, 240, 40], "spazi": [8, 8, 8, 8, 6, 12], "testo": [13, 12], "durate": [0.25],
          "font": ["Jost"], "colori": ["#aabbcc", "rgb(20,30,40)", "#aabbcc"], "angoli": [4]}
for cat, valori in atteso.items():
    assert sorted(got.get(cat, []), key=str) == sorted(valori, key=str), (cat, got.get(cat))
assert set(got) == set(atteso), set(got) - set(atteso)
assert con_nome["swift"] == 1 and letti[".py"] == 1
print("ok")
