# Strumento per disegnare le app

Per disegnare il flusso e le misure di un'app o di un sito **prima** del codice. L'AI non disegna l'app: costruisce lo strumento, e l'app la disegni tu.

Tre pezzi, tutti locali e senza dipendenze:

| Pezzo | File | A che cosa serve |
|---|---|---|
| Percorso | `storymap.html` | Le parole di chi userà l'app, scritte in un `PERCORSO.md`, diventano una story map: passi in fila per luogo, sopra il perché, sotto il prodotto. Segnala i buchi. |
| Pannello | `prova-guidata.html` | Lo stesso `PERCORSO.md` diventa una prova dell'app a finestra sola, che cambia a ogni passo e dice dove sei. Il pannello regola dal vivo spazi, angoli, pulsanti, icone, accento, chiaro/scuro e movimento, e scrive il blocco per `Theme.swift`. |
| Misuratore | `misura.py` | Conta nel codice (Swift e CSS) le misure scritte a mano e mostra il disordine: quanti spazi diversi, quanti angoli, dove stanno. |

## Usarlo

Le due pagine funzionano senza rete. Aprile nel browser e trascinaci sopra un `PERCORSO.md`, oppure usa **Apri un file** o incolla il testo. In `esempi/` ci sono due percorsi completi (FotoTag e FotoOrdina), caricabili anche dai pulsanti nelle pagine.

```sh
git clone https://github.com/f-loren/strumento-disegno-app.git
open strumento-disegno-app/storymap.html
open strumento-disegno-app/prova-guidata.html
python3 strumento-disegno-app/misura.py "<cartella del progetto>"   # scrive misure-<nome>.html
```

Opzioni del misuratore: `--unita 4` (unità della scala degli spazi), `--out rapporto.html`, `--json`. Legge soltanto: non modifica il progetto. In un progetto Swift salta HTML, `docs/` e `mockup/`.

Per aggiornare una copia già scaricata: `git -C strumento-disegno-app pull`.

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
  correggi / striscia / avanzamento / avviso / pulsanti / scelte

## Decisioni
- T1: che cosa si è deciso
```

Il dettaglio di ogni riga delle schermate sta nel pannello **Formato** della prova guidata.

## Modificare le pagine

Le pagine pubblicate sono file unici, con il font dentro. Si modificano i sorgenti in `sorgenti/` e si rifanno con:

```sh
python3 sorgenti/build.py
```

## Licenze

Codice: MIT (`LICENSE`). Font Jost: SIL Open Font License 1.1 (`sorgenti/font/OFL.txt`).
