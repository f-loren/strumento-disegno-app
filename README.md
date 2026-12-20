# Strumento per disegnare le app

Per disegnare il flusso e le misure di un'app o di un sito **prima** del codice. L'AI non disegna l'app: costruisce lo strumento, e l'app la disegni tu.

Sette pezzi, tutti locali; solo il giro delle schermate vuole Playwright:

| Pezzo | File | A che cosa serve |
|---|---|---|
| Percorso | `storymap.html` | Le parole di chi userà l'app, scritte in un `PERCORSO.md`, diventano una story map: passi in fila per luogo, sopra il perché, sotto il prodotto. Il testo sta accanto alla mappa e la mappa si rifà mentre scrivi; segnala i buchi con il numero di riga. |
| Pannello | `prova-guidata.html` | Lo stesso `PERCORSO.md` diventa una prova dell'app a finestra sola, che cambia a ogni passo e dice dove sei. Stile Bozza per guardare il flusso senza i colori. Il pannello regola dal vivo la griglia (unità di spazio, barra laterale, margine), le misure per classe (pulsante, campo, riga, scheda, pannello, miniatura: altezza, corpo, angolo, spazio interno), icone, accento, chiaro/scuro e movimento, e scrive i valori in tre formati: `Theme.swift`, `tema.css` e `tokens.json` (formato DTCG, quello di Style Dictionary), che si può riaprire. |
| Pannello sui mockup | `pannello.js` | Il sistema di misure intero sopra un mockup HTML o una pagina web: griglia, classi, caratteri (corpo base e rapporto), icone, larghezze, punti di rottura e durate. Si aggancia con una riga, parte dai valori della pagina, cambia solo quelli che tocchi (e quelli che ne derivano), e legge e scrive lo stesso `tokens.json` della prova guidata. |
| Campionario | `campionario.html` | Una pagina che mostra tutto il sistema (distanze, caratteri, classi, icone, angoli, griglia, proporzioni, movimento, livelli) e si rifà mentre il pannello lo regola. Si copia nel progetto con `pannello.js` accanto e il `:root` del progetto al posto del suo. |
| Generatore | `genera.py` | Dal `tokens.json` le variabili CSS su `:root`, l'enum `Tema` in Swift e il front matter del `DESIGN.md` (colors, typography, rounded, spacing), così i valori hanno una fonte sola; `--controlla` dice se un file non viene più dai token. |
| Misuratore | `misura.py` | Conta nel codice (Swift, CSS e Python con Qt) le misure scritte a mano e mostra il disordine: spazi, angoli, altezze, larghezze, corpi, durate, colori, ombre, livelli, icone, colonne e punti di rottura, dove stanno, e quanto si riusano. Coi token dice che cosa sta fuori dal sistema, e fa da controllo che blocca. |
| Giro delle schermate | `scatta.js` | Gira l'app viva (le rotte di un file o il giro dei link) nelle scene della verifica: 390 col tocco, 1440, scuro, movimento ridotto, zoom al 200%, e una copia coi dati del caso peggiore. Per ogni pagina uno scatto, in una cartella con la data, e i controlli che leggendo il codice non si vedono: scorrimento di lato, bersagli sotto il minimo, campi sotto 16 px, comandi senza nome, testi tagliati, font non caricati, errori di console e di rete, giro di Tab con l'anello, albero di accessibilità. Poi l'indirizzo che non esiste e la sessione scaduta, e un riepilogo per classe: stessa classe, stessa misura fra le schermate, confrontata coi token. |

## Usarlo

Le due pagine funzionano senza rete. Aprile nel browser e trascinaci sopra un `PERCORSO.md`, oppure usa **Apri un file** o incolla il testo. In `esempi/` ci sono due percorsi completi (FotoTag e FotoOrdina), caricabili anche dai pulsanti nelle pagine.

```sh
git clone https://github.com/f-loren/strumento-disegno-app.git
open strumento-disegno-app/storymap.html
open strumento-disegno-app/prova-guidata.html
python3 strumento-disegno-app/misura.py "<cartella del progetto>"   # scrive misure-<nome>.html
python3 strumento-disegno-app/genera.py docs/tokens.json --css web/tema.css --swift App/Tema.swift --design docs/DESIGN.md
```

Opzioni del misuratore: `--unita 4` (unità della scala degli spazi), `--token tokens.json` (segna i valori fuori dal sistema: ogni voce che i token nominano), `--out rapporto.html`, `--json` (da solo non scrive l'HTML; porta versione e opzioni, e `--prima` avvisa se il conto salvato viene da altre), `--rem 17` (px di 1rem se la radice del progetto non è a 16; vale anche per `genera.py`), `--includi docs,mockup` (legge anche cartelle che di solito salta), `--icona 'ic \S+ (\d+)(?: ([\d.]+))?'` (le chiamate d'icona del progetto: gruppo 1 la grandezza, gruppo 2 lo spessore; le `<svg width>` e gli `stroke-width` nell'HTML li vede da solo). Come **controllo che blocca**: `--severo` (con `--token`) esce con 1 se un valore è fuori dai token o se un nome ripete il numero (`--f15: 15px` è un numero travestito, e non conta fra i valori con nome); zero, il filetto da 1, il mezzo gradino 2 negli spazi, `0.01ms` di «riduci movimento» e una rottura meno un soffio (`519.98px` per 520) passano sempre; con un gruppo `ombra` nei token ogni ombra scritta per esteso è fuori; i tratti dentro un'illustrazione, un `<svg>` largo più di 48, non sono tratti d'icona); nel `--json` ogni voce ha `a_mano`, le misure scritte a mano davvero (senza i valori sempre ammessi e, con `--token`, senza le rotture dei token, che in una `@media` non possono essere variabili), ed è `a_mano` che `--prima` confronta; `--prima conto.json` esce con 1 se una voce ha più misure a mano del conto salvato (`misura.py . --json > conto.json`), per i progetti che partono da lontano. Legge soltanto: non modifica il progetto. In un progetto Swift salta HTML, `docs/` e `mockup/`. Nei file Python che importano PyQt o PySide conta le chiamate con numeri scritti (`setFixedSize`, `setContentsMargins`, `setSpacing`, `setPixelSize`, `QFont`, `QColor`, `setDuration`, `setZValue`) e i fogli di stile nelle stringhe di `setStyleSheet` e nei file `.qss`; salta `venv/`. Controlli veloci: `python3 prova_misura.py` e `python3 prova_genera.py`.

Il generatore riscrive nel `DESIGN.md` solo le voci che i token hanno (le altre restano, e le elenca: di solito sono valori rimasti indietro); un gruppo che non sa tradurre lo nomina in un commento. Nomi: `classi.pulsante.altezza` → `--pulsante-altezza` e `Tema.Pulsante.altezza`; `spazio.4` → `--spazio-4` e `Tema.Spazio.s4`; durate in Swift in secondi.

Il giro delle schermate, con l'app che gira in locale (serve `require('playwright')`):

```sh
node strumento-disegno-app/scatta.js http://127.0.0.1:8080 --token docs/tokens.json        # giro dei link da /
node strumento-disegno-app/scatta.js http://127.0.0.1:8080 --rotte rotte.txt --entra '/prova/entra?u=prova'
```

Scrive `scatti/<data-ora>/`: una cartella per scena con gli scatti, `aria/` (albero di accessibilità a 1440), `controlli.json` e `riepilogo.md`, che finisce con ciò che il giro non prova. Opzioni: `--rotte file` (una per riga, `/percorso` o `nome /percorso`; con `--giro` fanno da partenza), `--giro` (segue i link interni e segna quelli rotti; salta i file e i link che escono o cancellano, come `logout`, `sign_out`, `esci`, `elimina`, `rimuovi`, `delete`; `--salta REGEX` per cambiarlo, `--max 100`), `--entra /percorso` (pagina da aprire per entrare, in ogni scena) o `--stato stato.json` (cookie e memoria salvati da Playwright), `--scene 390,1440` (di serie tutte: `390`, `1440`, `390-scuro`, `390-ridotto`, `1440-grande`), `--dati nome=http://…` (una scena `390-nome` su un'altra copia dell'app, coi dati del caso peggiore), `--token` (misure delle classi e tocco minimo; `--rem 17` se la radice non è a 16), `--out`. Il giro apre ogni link interno che non salta: va fatto su un server di prova o su una copia, mai su quello vero, perché un link che cancella con un nome imprevisto verrebbe aperto. Controllo veloce: `python3 prova_scatta.py`.

Per aggiornare una copia già scaricata: `git -C strumento-disegno-app pull`.

Le pagine aprono l'ultimo percorso usato in quel browser. Per mandare a qualcuno le pagine di un progetto preciso, si fa una copia con il percorso dentro, che non guarda il browser:

```sh
python3 strumento-disegno-app/sorgenti/build.py --percorso docs/PERCORSO.md   # storymap-<nome>.html e prova-guidata-<nome>.html
```

Sono queste le pagine da pubblicare e da linkare; le decisioni scritte «superata da …» non danno l'avviso «nessun passo la usa».

## Il sistema di misure: gli stessi nomi dappertutto

Pochi numeri di partenza (unità, corpo base, rapporto, tratto delle icone) e regole per ricavare il resto; le regole, i valori di partenza per stack e chi li sceglie stanno nella skill `design` (`references/misure.md`). L'elenco delle misure sta in un posto solo, `sorgenti/classi.js`; i valori di partenza per il web in `esempi/tokens-web.json`.

| Gruppo | Variabili CSS (su `:root`) | Token | Swift |
|---|---|---|---|
| Griglia | `--griglia-unita`, `--griglia-barra`, `--griglia-margine` | `griglia.*` | `Tema.Griglia.*` |
| Distanze (ricavate) | `--spazio-1`, `-2`, `-3`, `-4`, `-5`, `-6`, `-8`, `-12`: il nome è il moltiplicatore dell'unità | `spazio.*` | `Tema.Spazio.s4` |
| Classi | `--pulsante-altezza/corpo/angolo`, `--campo-altezza/angolo`, `--riga-altezza/angolo`, `--scheda-spazio/angolo`, `--pannello-angolo`, `--miniatura-larghezza/angolo`, `--etichetta-altezza/angolo`, `--segno-angolo`; col dito `--pulsante-altezza-dito`, `--campo-altezza-dito`, `--etichetta-altezza-dito`, che il CSS di `genera.py` mette al posto di `--<classe>-altezza` dentro `@media (pointer: coarse)`: le viste usano solo `--<classe>-altezza` | `classi.<classe>.*` | `Tema.Pulsante.*` … |
| Caratteri | `--carattere-base`, `--carattere-rapporto`, `--carattere-famiglia`; ricavati `--corpo-<ruolo>`, `--interlinea-<ruolo>`, `--peso-<ruolo>` (didascalia, secondario, testo, titolo-3, titolo-2, titolo-1, cifra) | `carattere.*`, `corpo.*`, `interlinea.*`, `peso.*` | `Tema.Corpo.testo` … |
| Icone | `--icona-tratto`, `--icona-piccola/media/grande`; ricavati `--icona-<grandezza>-tratto` (spessore = tratto × 24 / grandezza) | `icona.*` | `Tema.Icona.*` |
| Larghezze e rotture | `--larghezza-pannello/scheda/modulo/pagina/ampia`, `--rottura-stretta/media/ampia`, `--tocco-minimo` | `larghezza.*`, `rottura.*`, `tocco.*` | `Tema.Larghezza.*` … |
| Movimento e livelli | `--durata-rapida/normale/ampia/foglio`, `--movimento-curva`, `--livello-fisso/barra/menu/foglio/avviso/visore` | `durata.*`, `movimento.*`, `livello.*` | `Tema.Durata.*` (secondi) … |
| Colore | `--colore-<nome>` (`--colore-accento`; le pagine fatte prima usano `--accento`) | `colore.*` | `Tema.Colore.*` |

Un mockup che usa questi nomi si regola dal vivo aggiungendo in fondo, accanto a una copia di `pannello.js`:

```html
<script src="pannello.js"></script>
```

Le variabili vanno dichiarate su `:root` (in px, rem, em, ms o numero): il pannello legge e scrive lì, e una variabile ridichiarata dentro un elemento lo scavalca. Il pulsante «Misure» in basso a destra apre il pannello, a gruppi che si aprono. I valori toccati restano salvati per quella pagina nel browser; «Valori della pagina» li toglie. Toccare un numero di partenza riscrive anche i valori che ne derivano: l'unità rifà le distanze, corpo base e rapporto rifanno corpi e interlinee (e il pulsante resta nel suo ruolo della scala), il tratto rifà gli spessori delle icone. Un angolo a metà altezza o più si scrive 999 (pillola), così resta tondo a ogni altezza. «Scarica tokens.json» (o «Copia token» dove scaricare non si può) dà il file da riaprire nella prova guidata, da passare a `genera.py` e al misuratore con `--token`. Un token aperto con «Apri token» tiene anche ciò che il pannello non regola (colori, curva, famiglia del carattere): per non perderli, si apre per primo il `tokens.json` del progetto. La prova guidata regola solo griglia e classi; icone e movimento lì hanno i loro comandi.

## Il formato di PERCORSO.md

```
# Nome dell'app
> Il problema in una riga.
Un paragrafo di introduzione.

## Passi
### Titolo del passo
- tipo: passo | domanda
- posto: dove succede (Mac, telefono…)
- fa: che cosa succede
- dici: frase testuale di chi usa l'app
- vincolo: regola da rispettare
- dietro: che cosa fa l'app dietro le quinte
- schermata: Nome della schermata
- decisioni: T1, T2
- aperto: domanda ancora aperta
- ramo: se succede solo in un caso

## Schermate
- Nome breve: descrizione        (forma corta, esce come bozza)
### Nome                         (forma lunga, per la prova guidata)
- descrizione / titolo / nome / testo / campo / scelta / elenco / griglia /
  interruttore / menu / spunta / correggi / striscia / avanzamento /
  avviso / pulsanti / scelte

## Decisioni
- T1: che cosa si è deciso
```

Il dettaglio di ogni riga delle schermate sta nel pannello **Formato** della prova guidata.

## Modificare le pagine

Le pagine pubblicate sono file unici, con il font dentro (il campionario usa il carattere del sistema e prende il suo `:root` da `esempi/tokens-web.json`). Si modificano i sorgenti in `sorgenti/` e si rifanno con:

```sh
python3 sorgenti/build.py
```

## Da dove vengono le idee

Funzioni prese a modello da progetti maturi, riscritte da zero senza dipendenze: testo accanto alla mappa da [TextUSM](https://github.com/harehare/textusm); righe di schermata e stile Bozza da [wiremd](https://github.com/teezeit/wiremd); gruppi e numeri accanto ai cursori da [Tweakpane](https://github.com/cocopon/tweakpane); token nel formato DTCG da [Style Dictionary](https://github.com/style-dictionary/style-dictionary); colori normalizzati, ombre, livelli e quota di valori unici da [Project Wallace](https://github.com/projectwallace).

## Licenze

Codice: MIT (`LICENSE`). Font Jost: SIL Open Font License 1.1 (`sorgenti/font/OFL.txt`). Icone del campionario: tracciati di [Lucide](https://lucide.dev), licenza ISC.
