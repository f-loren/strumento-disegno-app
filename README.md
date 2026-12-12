# Strumento per disegnare le app

Per disegnare il flusso e le misure di un'app o di un sito **prima** del codice. L'AI non disegna l'app: costruisce lo strumento, e l'app la disegni tu.

Quattro pezzi, tutti locali e senza dipendenze:

| Pezzo | File | A che cosa serve |
|---|---|---|
| Percorso | `storymap.html` | Le parole di chi userà l'app, scritte in un `PERCORSO.md`, diventano una story map: passi in fila per luogo, sopra il perché, sotto il prodotto. Il testo sta accanto alla mappa e la mappa si rifà mentre scrivi; segnala i buchi con il numero di riga. |
| Pannello | `prova-guidata.html` | Lo stesso `PERCORSO.md` diventa una prova dell'app a finestra sola, che cambia a ogni passo e dice dove sei. Stile Bozza per guardare il flusso senza i colori. Il pannello regola dal vivo la griglia (unità di spazio, barra laterale, margine), le misure per classe (pulsante, campo, riga, scheda, pannello, miniatura: altezza, corpo, angolo, spazio interno), icone, accento, chiaro/scuro e movimento, e scrive i valori in tre formati: `Theme.swift`, `tema.css` e `tokens.json` (formato DTCG, quello di Style Dictionary), che si può riaprire. |
| Pannello sui mockup | `pannello.js` | Lo stesso pannello di griglia e classi sopra un mockup HTML o una pagina web: si aggancia con una riga, parte dai valori della pagina, cambia solo quelli che tocchi, e legge e scrive lo stesso `tokens.json` della prova guidata. |
| Misuratore | `misura.py` | Conta nel codice (Swift, CSS e Python con Qt) le misure scritte a mano e mostra il disordine: quanti spazi, angoli, colori, ombre, livelli, caratteri e punti di rottura diversi, dove stanno, e quanto si riusano. |

## Usarlo

Le due pagine funzionano senza rete. Aprile nel browser e trascinaci sopra un `PERCORSO.md`, oppure usa **Apri un file** o incolla il testo. In `esempi/` ci sono due percorsi completi (FotoTag e FotoOrdina), caricabili anche dai pulsanti nelle pagine.

```sh
git clone https://github.com/f-loren/strumento-disegno-app.git
open strumento-disegno-app/storymap.html
open strumento-disegno-app/prova-guidata.html
python3 strumento-disegno-app/misura.py "<cartella del progetto>"   # scrive misure-<nome>.html
```

Opzioni del misuratore: `--unita 4` (unità della scala degli spazi), `--token tokens.json` (segna angoli, spazi e dimensioni fuori dalla tabella per classe), `--out rapporto.html`, `--json`. Legge soltanto: non modifica il progetto. In un progetto Swift salta HTML, `docs/` e `mockup/`. Nei file Python che importano PyQt o PySide conta le chiamate con numeri scritti (`setFixedSize`, `setContentsMargins`, `setSpacing`, `setPixelSize`, `QFont`, `QColor`, `setDuration`, `setZValue`) e i fogli di stile nelle stringhe di `setStyleSheet` e nei file `.qss`; salta `venv/`. Controllo veloce: `python3 prova_misura.py`.

Per aggiornare una copia già scaricata: `git -C strumento-disegno-app pull`.

Le pagine aprono l'ultimo percorso usato in quel browser. Per mandare a qualcuno le pagine di un progetto preciso, si fa una copia con il percorso dentro, che non guarda il browser:

```sh
python3 strumento-disegno-app/sorgenti/build.py --percorso docs/PERCORSO.md   # storymap-<nome>.html e prova-guidata-<nome>.html
```

Sono queste le pagine da pubblicare e da linkare; le decisioni scritte «superata da …» non danno l'avviso «nessun passo la usa».

## Griglia e classi: gli stessi nomi dappertutto

Le misure hanno un nome per classe, uguale nella prova guidata, in `pannello.js`, in `tema.css`, nei token e in `Theme.swift`:

| Classe | Variabili CSS | Token | Swift |
|---|---|---|---|
| Griglia | `--griglia-unita`, `--griglia-barra`, `--griglia-margine`; gradini `--spazio-minimo`, `-piccolo`, `-medio`, `-grande` (×1, ×2, ×3, ×5) | `griglia.*`, `spazio.*` | `Tema.Griglia.*`, `Tema.Spazio.*` |
| Pulsante | `--pulsante-altezza`, `--pulsante-corpo`, `--pulsante-angolo` | `classi.pulsante.*` | `Tema.Pulsante.*` |
| Campo | `--campo-altezza`, `--campo-angolo` | `classi.campo.*` | `Tema.Campo.*` |
| Riga di elenco | `--riga-altezza`, `--riga-angolo` | `classi.riga.*` | `Tema.Riga.*` |
| Scheda | `--scheda-spazio`, `--scheda-angolo` | `classi.scheda.*` | `Tema.Scheda.*` |
| Pannello e finestra | `--pannello-angolo` | `classi.pannello.*` | `Tema.Pannello.*` |
| Miniatura | `--miniatura-larghezza`, `--miniatura-angolo` | `classi.miniatura.*` | `Tema.Miniatura.*` |
| Colore | `--accento` | `colore.accento` | asset «Accento» |

Un mockup che usa questi nomi si regola dal vivo aggiungendo in fondo, accanto a una copia di `pannello.js`:

```html
<script src="pannello.js"></script>
```

Le variabili vanno dichiarate su `:root` (in px, rem o em): il pannello legge e scrive lì, e una variabile ridichiarata dentro un elemento lo scavalca. Il pulsante «Misure» in basso a destra apre il pannello. I valori toccati restano salvati per quella pagina nel browser; «Valori della pagina» li toglie. «Scarica tokens.json» (o «Copia token» dove scaricare non si può) dà il file da riaprire nella prova guidata, da passare al misuratore con `--token` e da cui scrivere la tabella del DESIGN.md. Un token aperto dalla prova guidata tiene anche ciò che `pannello.js` non regola (curva, icone). L'elenco delle classi sta in un posto solo, `sorgenti/classi.js`.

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

Le pagine pubblicate sono file unici, con il font dentro. Si modificano i sorgenti in `sorgenti/` e si rifanno con:

```sh
python3 sorgenti/build.py
```

## Da dove vengono le idee

Funzioni prese a modello da progetti maturi, riscritte da zero senza dipendenze: testo accanto alla mappa da [TextUSM](https://github.com/harehare/textusm); righe di schermata e stile Bozza da [wiremd](https://github.com/teezeit/wiremd); gruppi e numeri accanto ai cursori da [Tweakpane](https://github.com/cocopon/tweakpane); token nel formato DTCG da [Style Dictionary](https://github.com/style-dictionary/style-dictionary); colori normalizzati, ombre, livelli e quota di valori unici da [Project Wallace](https://github.com/projectwallace).

## Licenze

Codice: MIT (`LICENSE`). Font Jost: SIL Open Font License 1.1 (`sorgenti/font/OFL.txt`).
