# Stato

## Consegna 2026-12-08 (thread «Costruire lo strumento per disegnare le app») · IN CORSO
- Stato: main, commit iniziale 042da33. Funzionano story map, prova guidata col pannello e misuratore (vedi README). Skill `disegnare-app` salvata nell'account e puntata a questo repository. Issue f-loren/miglioramento-skill#31: aggiungerla alla carta (fasi 1 e 2).
- Checklist:
  - [x] Percorso: PERCORSO.md → storymap.html (esempi FotoTag e FotoOrdina, zero avvisi)
  - [x] Pannello: prova-guidata.html (finestra Mac guidata, selezione come il Finder, blocco Theme.swift)
  - [x] Misuratore: misura.py (rapporti di FotoTag e FotoOrdina dell'8/12)
  - [ ] Integrare le funzioni dei progetti più maturi e rifinire l'interfaccia (richiesta di Lorenzo, 8/12)
- Già verificato (non rileggere):
  - `python3 sorgenti/build.py` rifà storymap.html e prova-guidata.html identiche ai file pubblicati.
  - Progetti simili (ricerca dell'8/12, solo pagine, nulla provato): nessuno fa i tre pezzi insieme.
    - Percorso: TextUSM (github.com/harehare/textusm) story map da testo indentato, editor accanto alla mappa; storymap e MarkdownUSM (PyPI) da Markdown, piccoli.
    - Prova: wiremd (github.com/teezeit/wiremd) schermate da Markdown, nessun flusso cliccabile; Balsamiq a pagamento lo fa.
    - Pannello: Tweakpane (github.com/cocopon/tweakpane) pannello di cursori maturo; Style Dictionary (github.com/style-dictionary/style-dictionary) valori da un file (formato DTCG) a Swift e CSS.
    - Misuratore: Project Wallace (github.com/projectwallace) metriche CSS mature (colori, corpi, valori unici); per Swift solo regole SwiftLint scritte a mano.
- Proposte aperte: GitHub Pages (Settings › Pages, ramo main) per aprire le pagine da qualsiasi browser; dal cloud non è permesso accenderlo.
- Prossimo passo: chiarire con Lorenzo quali sono «i 3 altri» da integrare (lettura probabile: per ogni pezzo le funzioni del progetto maturo corrispondente: editor affiancato e anteprima dal vivo di TextUSM, esportazione dei valori in formato DTCG + Swift + CSS di Style Dictionary con pannello rifinito alla Tweakpane, metriche di Project Wallace nel misuratore), poi un pezzo alla volta, modificando `sorgenti/` e rifacendo le pagine con build.py.
