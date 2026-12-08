# Stato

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
