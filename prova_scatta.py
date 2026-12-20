"""Controllo veloce del giro delle schermate: python3 prova_scatta.py (serve node con Playwright)"""
import functools, http.server, json, os, subprocess, tempfile, threading

QUI = os.path.dirname(os.path.abspath(__file__))
PAGINE = {
    "index.html": """<!doctype html><meta name=viewport content="width=device-width"><style>
      button{height:36px;border-radius:8px;font-size:15px} .largo{width:600px;height:10px;background:#eee}
      @media (prefers-color-scheme: dark){body{background:#111;color:#eee}}</style>
      <a href="/modulo.html">Modulo</a> <a href="/esci">Esci</a> <a href="/users/sign_out">Fuori</a> <a href="/rotto">Rotto</a> <button>Salva</button> <button style="height:40px">Annulla</button>
      <button aria-describedby="x"><svg width=16 height=16></svg></button><div class=largo></div>""",
    "modulo.html": """<!doctype html><meta name=viewport content="width=device-width"><style>button{height:36px;border-radius:8px;font-size:15px}
      input{height:44px;border-radius:12px;font-size:14px}</style><a href="/">Home</a><label>Nome <input></label><button>Invia</button>""",
    "esci": "uscito",
}

with tempfile.TemporaryDirectory() as d:
    sito = os.path.join(d, "sito"); os.mkdir(sito)
    for n, t in PAGINE.items():
        open(os.path.join(sito, n), "w").write(t)
    tok = os.path.join(d, "tokens.json")
    json.dump({"classi": {"pulsante": {"altezza": {"$value": "36px"}, "angolo": {"$value": "8px"}, "corpo": {"$value": "{corpo.testo}"}}},
               "corpo": {"testo": {"$value": "15px"}}}, open(tok, "w"))
    class Muto(http.server.SimpleHTTPRequestHandler):
        log_message = lambda *a: None
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Muto, directory=sito))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    out = os.path.join(d, "scatti")
    r = subprocess.run(["node", os.path.join(QUI, "scatta.js"), f"http://127.0.0.1:{srv.server_port}", "--giro", "--scene", "390,1440,390-scuro",
                        "--token", tok, "--out", out], capture_output=True, text=True, timeout=300)
    srv.shutdown()
    assert r.returncode == 0, r.stderr
    J = json.load(open(os.path.join(out, "controlli.json")))
    assert [u for _, u in J["rotte"]] == ["/", "/modulo.html"], J["rotte"]  # /esci e /users/sign_out saltati
    assert [l["url"] for l in J["linkRotti"]] == ["/rotto"] and J["linkRotti"][0]["da"] == "/", J["linkRotti"]
    s = J["scene"]
    assert s["390"]["home"]["scorreDiLato"] > 600 and s["1440"]["home"]["scorreDiLato"] == 0, (s["390"]["home"]["scorreDiLato"], s["1440"]["home"]["scorreDiLato"])
    assert s["390"]["home"]["senzaNome"] == ["button"], s["390"]["home"]["senzaNome"]
    assert s["390"]["modulo"]["campiSotto16"] and not s["1440"]["modulo"]["campiSotto16"]
    assert s["390"]["home"]["piccoli"] and not s["1440"]["home"]["piccoli"]
    assert s["390-scuro"]["home"]["sfondo"] != s["390"]["home"]["sfondo"]
    assert s["1440"]["home"]["tab"][0]["nome"] == "Modulo"
    assert os.path.exists(os.path.join(out, "390", "home.png")) and os.path.exists(os.path.join(out, "aria", "home.yml"))
    e404 = [e for e in J["errori"] if e["caso"] == "indirizzo che non esiste"][0]
    assert e404["st"] == 404 and not e404["ritorno"], e404  # la pagina d'errore di Python non ha un ritorno
    R = open(os.path.join(out, "riepilogo.md")).read()
    assert "h 36 · angolo 8 · corpo 15" in R and "h 40 · angolo 8 · corpo 15" in R, R
    assert "**fuori** (token: altezza 36)" in R and "lo scuro non cambia lo sfondo in modulo " in R, R
    assert "scatta-pagina" not in json.dumps(s["390"]["modulo"]["errori"])  # l'errore della prova 404 non finisce sull'ultima pagina
# funzioni pure: nomi unici, link da saltare, rem nei token
js = """const s=require(process.argv[1]),fs=require('fs'),os=require('os'),path=require('path'),assert=require('assert');
assert.deepStrictEqual(s.nomiUnici([['home','/'],['home','/home'],['x','/x'],['X','/X']]).map(r=>r[0]),['home','home-2','x','X-2']);
for(const u of ['/log-out','/users/sign_out','/logout.php','/foto/3/rimuovi','/foto?azione=elimina','/carrello/svuota','/delete-account','/a.pdf'])assert(s.SALTA.test(u),u);
for(const u of ['/','/uscite','/stampe/12','/crescita','/descrizione','/cancellazioni-recenti'])assert(!s.SALTA.test(u),u);
const f=path.join(os.tmpdir(),'tok-rem.json');fs.writeFileSync(f,JSON.stringify({tocco:{minimo:{$value:'2.75rem'}},classi:{pulsante:{altezza:{$value:'2rem'}}}}));
const t=s.misureToken(f,16);assert.strictEqual(t.tocco,44);assert.strictEqual(t.pulsante.altezza,32);fs.unlinkSync(f);"""
r = subprocess.run(["node", "-e", js, os.path.join(QUI, "scatta.js")], capture_output=True, text=True)
assert r.returncode == 0, r.stderr
print("ok")
