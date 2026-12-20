# Stato

## Consegna 2026-12-20 (thread «Completare la issue 64 sulle skill», progetto Miglioramento Skills)
- Stato: ramo claude/project-thread-ybwv9q, da unire insieme alla PR di design 2026-12-20b in f-loren/miglioramento-skill (issue 64).
- Checklist:
  - [x] `misura.py` e `genera.py`: `--rem`; `--json` senza HTML, con versione e opzioni (anche `token`), avviso in `--prima`; rimandi alla skill design
  - [x] altezza col dito: `classi.<classe>.altezza-dito`, `@media (pointer: coarse)` da genera.py; il pannello col dito legge l'altezza fuori da `@media`
  - [x] `scatta.js` (nuovo): giro delle schermate vive nelle scene della verifica, scatti con la data, controlli, link rotti, stati d'errore, riepilogo per classe → `prova_scatta.py`
  - [x] revisione in contesto pulito: 9 rilievi, tutti corretti e coperti da test o provati in Chromium; secondo giro non fatto
- Prossimo passo: unire; provare `scatta.js` su FrameClub dal suo progetto.

## Consegna 2026-12-20 (thread «Portare il sistema di misure da FrameClub tecnico», progetto Miglioramento Skills)
- Stato: ramo claude/project-thread-2pkrv8, da unire insieme alla PR di direzione-visiva 2026-12-20 in f-loren/miglioramento-skill (issue 60).
- Nasce da: issue f-loren/miglioramento-skill#60 (thread FrameClub «Costruire un sistema di misure riutilizzabile»)
- Checklist:
  - [x] `sorgenti/classi.js`: gradini ×1, 2, 3, 4, 5, 6, 8, 12 (`--spazio-<moltiplicatore>`), etichetta, segno, tocco, caratteri (base e rapporto → corpo, interlinea e peso per ruolo), icone (tratto → spessore per grandezza), larghezze, rotture, durate, livelli; angolo a metà altezza = pillola (999)
  - [x] `pannello.js`: tutti i gruppi, a scomparsa; scrive solo i valori toccati e quelli che ne derivano; corpo del pulsante preso dalla scala (resta nel suo ruolo se la scala cambia); `--colore-accento` o `--accento`
  - [x] `misura.py`: altezze e larghezze separate, icone (`<svg width>`, `stroke-width`, `--icona REGEX`), colonne, nomi che ripetono il numero, `--includi`, `--severo`, `--prima`; tabella dai token per ogni voce → `prova_misura.py`
  - [x] `genera.py` (nuovo): CSS, Swift, front matter del DESIGN.md fuso voce per voce, `--controlla` → `prova_genera.py`
  - [x] `campionario.html` (da `sorgenti/campionario-sorgente.html` + `esempi/tokens-web.json`): passa `misura.py --token esempi/tokens-web.json --severo`
  - [x] prova in Chromium: pannello sul campionario (base, unità, tratto, pillola, token scaricati), pagina coi nomi di prima, 390 px senza scorrimento orizzontale, prova guidata senza errori
- Decisioni nuove: nomi dei gradini = moltiplicatore dell'unità (`--spazio-4` = 16 con unità 4; in Swift `Tema.Spazio.s4`); la prova guidata regola solo griglia e classi.
- Prossimo passo: unire; ripubblicare la prova guidata su claude.ai; pubblicare il campionario.

## Consegna 2026-12-12 (thread «Razionalizzare le skill visive», progetto Miglioramento Skills)
- Stato: ramo claude/project-thread-ofkh8b, da unire insieme alla PR di direzione-visiva 2026-12-10 in f-loren/miglioramento-skill.
- Checklist:
  - [x] `sorgenti/classi.js`: un solo elenco di griglia e classi (pulsante, campo, riga, scheda, pannello, miniatura), con nomi uguali in CSS, token DTCG e Swift; build.py lo copia nella prova guidata e in `pannello.js`
  - [x] prova guidata: gruppo «Griglia e classi» (15 cursori) al posto di un angolo solo e delle tre grandezze di pulsante; riapre token e memoria del browser del formato vecchio
  - [x] `pannello.js`: pannello sopra un mockup HTML qualsiasi, parte dai valori della pagina e scrive solo quelli toccati; stesso tokens.json
  - [x] `misura.py --token`: angoli, spazi e dimensioni fuori dalla tabella; controllo in `prova_misura.py`
  - [x] revisione in contesto pulito: 6 rilievi, tutti corretti (rem e gradini della pagina, valori fuori limite segnalati, pannello fisso anche con `div{position:relative}`, $value a mano che vince, `btn:"__proto__"`, memoria vecchia)
- Decisioni nuove: le variabili stanno su `:root` con i nomi di `classi.js`; tema.css non ha più `--raggio` e `--pulsanti-*` (sostituiti dalle classi).
- Prossimo passo: unire; ripubblicare la prova guidata su claude.ai.

## Consegna 2026-12-09 (thread «Elaborare le segnalazioni sulle skill», progetto Miglioramento Skills)
- Stato: ramo claude/project-thread-2byr6y, da unire. Chiude le segnalazioni #32, #33, #37 di f-loren/miglioramento-skill.
- Checklist:
  - [x] `build.py --percorso <PERCORSO.md>` → copie `storymap-<nome>.html` e `prova-guidata-<nome>.html` col percorso dentro, che non riaprono l'ultimo del browser (prova in Chromium)
  - [x] story map: una decisione «superata da …» non dà l'avviso «nessun passo la usa»
  - [x] `misura.py` legge i file Python che importano PyQt o PySide (chiamate con numeri, QFont, QColor, setStyleSheet, `.qss`); controllo `python3 prova_misura.py`; rapporto sulle pagine web identico a prima
- Prossimo passo: unire il ramo; la skill disegnare-app 2026-12-09 (in f-loren/miglioramento-skill) rimanda a `--percorso`.

## Consegna 2026-12-08 (thread «Rifinire lo strumento per disegnare le app»)
- Stato: unito su main (PR #1). Pagine ripubblicate su claude.ai (lì «Scarica» non funziona: il visore non permette download). Funzionano le tre parti con le funzioni dei cinque progetti maturi (scelta di Lorenzo: «tutti e cinque»).
- Nasce da: «Costruire lo strumento per disegnare le app»
- Checklist:
  - [x] Story map: testo accanto alla mappa, aggiornata mentre scrivi; cursore ↔ passo; avvisi con riga cliccabili; Scarica (TextUSM) → `sorgenti/storymap-sorgente.html`
  - [x] Prova guidata: righe `interruttore`, `menu`, `spunta` e stile Bozza (wiremd) → `sorgenti/prova-guidata-sorgente.html`
  - [x] Pannello: gruppi che si chiudono, numero scrivibile accanto ai cursori, colore libero (Tweakpane)
  - [x] Valori in Swift, CSS e `tokens.json` DTCG; «Apri token» li rimette nel pannello, validati da `pulisci()` (Style Dictionary)
  - [x] Misuratore: colori normalizzati e in ordine di tinta, ombre, z-index, caratteri, @media, !important, «% unici» (Project Wallace) → `misura.py`
  - [x] Rifinitura: scuro e 390 px guardati a screenshot; cursore, selezione e barre di scorrimento coi colori delle pagine
  - [x] Revisione in contesto pulito: 8 rilievi, tutti corretti (nomi di schermata nel markup, Riproduci che sovrascriveva il testo, token cambiati a mano, unità s e rem, commento del CSS, selettori contati come colori, colori normalizzati, JSON da «Apri un file»)
- Già verificato (non rileggere):
  - Prove Playwright sulle due pagine (nessun errore in console): editor ↔ mappa, avvisi → riga, numeri fuori limite riportati nei limiti, esporta e riapri token, stile Bozza.
  - Progetti simili e cosa prendere da ciascuno: README, sezione «Da dove vengono le idee».
- Decisioni nuove: token in DTCG con valori stringa («4px», «300ms»), la forma che legge Style Dictionary; le scelte del pannello vanno in `$extensions.strumento-disegno-app` per riaprirle identiche.
- Proposte aperte: GitHub Pages (Settings › Pages, ramo main), dal cloud non si può accendere.
- Skill disegnare-app: modifiche proposte a Lorenzo l'8/12 (card di salvataggio).
- Prossimo passo: provarlo su un percorso nuovo vero.
