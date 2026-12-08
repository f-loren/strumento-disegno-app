# FotoTag

> Ritrovare le foto per una raccolta senza ricordare cartelle e mesi.

Oggi cerchi a naso: sfogli cartelle, provi a ricordare il titolo dato all'epoca e i mesi plausibili, copi le foto sul desktop e alla fine non sai se le hai viste tutte. I tag non li hai mai messi perché erano troppo lavoro. FotoTag parte da quello che FotoOrdina sa già (uscita, data, lavoro o personale, pellicola) e aggiunge da solo che cosa c'è nella foto; tu correggi solo quando sbaglia. Decisioni T1-T6 approvate l'8/12/2026.

## Passi

### Dopo la copia
- posto: Mac mini
- fa: Appena FotoOrdina ha finito di copiare un'uscita, FotoTag guarda le sviluppate nuove e riconosce da solo bianco e nero, paesaggio o persone. Uscita, data e pellicola le prende da FotoOrdina, senza chiederle di nuovo.
- dici: troppo lavoro da fare come tempi
- vincolo: Nessun tag da mettere a mano
- vincolo: Tutto in locale sul Mac, niente cloud
- dietro: Riconosce colore e soggetto; legge nome dell'uscita e dati del rullino
- decisioni: T1, T2
- aperto: Quale riconoscimento in locale basta per «natura» o «persone»: da provare

### Primo giro sull'archivio
- posto: Mac mini
- ramo: una volta sola
- fa: Lo stesso riconoscimento passa su tutto l'archivio già riordinato, di notte, senza toccare i file. Le uscite vecchie prendono il nome dalla loro cartella.
- dici: disordine nelle cartelle che stiamo adesso risolvendo
- vincolo: Le foto non si rinominano: i sidecar restano accanto con lo stesso nome
- dietro: Lavora in coda e riprende da dove si era fermato
- schermata: Primo giro
- decisioni: T1
- aperto: Parte solo dopo il riordino dell'archivio, o anche prima sulle cartelle già a posto

### Tema o uscita?
- tipo: domanda
- posto: Mac mini o Air
- fa: Due ricerche diverse. Per tema scrivi due parole («bianco e nero natura») e cerchi in tutto l'archivio. Per uscita scrivi quello che ricordi («FrameClub») e trovi le uscite col loro nome e mese, senza aprire cartelle.
- dici: mi oriento a naso e ci vuole molto tempo
- dici: ricordare cosa avevo inteso all'epoca come titolo della cartella
- vincolo: Più immediata del Finder, o non si usa
- vincolo: Sull'Air basta il disco dello zaino: lì ci sono tutte le sviluppate
- schermata: Ricerca
- decisioni: T3

### Tutto quello che c'è
- posto: Mac mini o Air
- fa: L'app mostra tutte le foto che corrispondono, raggruppate per uscita, e dice quante sono. Sai di averle viste tutte, invece di accontentarti.
- dici: probabilmente non ho trovato tutto quello che avrei potuto
- dietro: Cerca fra riconoscimento, nomi delle uscite e date
- schermata: Risultati

### Correggi
- posto: Mac mini o Air
- fa: Se una foto è riconosciuta male la togli dal tema con un tocco. La correzione resta e vale per le ricerche dopo.
- dici: sì mi fiderei
- vincolo: Le foto non si rinominano: i sidecar restano accanto con lo stesso nome
- dietro: Scrive la correzione nel sidecar accanto alla foto
- schermata: Risultati
- decisioni: T2

### Raccolta
- posto: Mac mini o Air
- fa: Le foto scelte vanno in una raccolta con un nome. Niente copie sul desktop: la raccolta punta alle foto dove sono.
- dici: copiare il singolo file che mi serviva sul desktop
- vincolo: Meno cartelle possibile
- vincolo: Nessun file si cancella dall'app
- schermata: Raccolta
- decisioni: T4

### Zip o telefono?
- tipo: domanda
- posto: Mac mini o Air
- fa: Dalla raccolta, uno zip pronto da mandare per mail o WhatsApp, oppure le foto sul telefono per editarle per Instagram.
- dici: o le invio via mail/whatsapp zippate oppure le edito con il cellulare
- schermata: Raccolta
- decisioni: T5
- aperto: Come arrivano sul telefono: AirDrop, cartella condivisa o altro

### Ritrovi la raccolta
- posto: Mac mini o Air
- fa: Mesi dopo la raccolta è ancora lì. La riapri, la allarghi con le foto nuove che corrispondono, o la rifai partendo da quella.
- dici: sono ripartito da zero anche perché poi avevo eliminato quella selezione
- schermata: Raccolta
- decisioni: T4, T6

## Schermate

### Primo giro
- descrizione: Quante foto dell'archivio sono già state guardate e quante mancano.
- titolo: Primo giro sull'archivio
- testo: Gira di notte e riprende da dove si era fermato. Nessun file viene toccato.
- avanzamento: Analogiche: 64 | Digitali: 38 | Lavoro: 0

### Ricerca
- descrizione: Un campo per scrivere e sotto le ultime raccolte e le uscite recenti.
- titolo: Che cosa cerchi?
- testo: Scrivi quello che ricordi. Le foto sono già riconosciute: non servono tag.
- scelta: Per tema | Per uscita
- campo: bianco e nero natura
- elenco: Raccolte: Ritratti FrameClub 2025 (18 foto)
- elenco: Uscite recenti: FrameClub · Val d'Orcia (11 ott 2025) | FrameClub · Firenze di notte (21 feb 2025) | FrameClub · Parade (29 mar 2025)

### Risultati
- descrizione: Le foto trovate raggruppate per uscita, col conteggio; si tolgono quelle sbagliate e si aggiungono alla raccolta.
- titolo: {n} foto in {g} uscite
- testo: Sono tutte quelle che corrispondono. Scelte: {scelte}.
- correggi: Non è questo
- griglia: Pratomagno (Rullino HP5 · 29 mar 2025): 6 bn
- griglia: Casentino, nebbia (Digitale · 16 nov 2024): 8 bn
- griglia: Saline (Rullino Fomapan · 2 giu 2024): 4 bn
- griglia: FrameClub · Val d'Orcia (Digitale · 11 ott 2025): 5 bn

### Raccolta
- descrizione: Le foto scelte, con Zip, Al telefono e il numero di foto nuove che corrispondono.
- nome: Bianco e nero natura
- testo: {scelte} foto. La raccolta resta qui e non copia i file.
- pulsanti: Manda al telefono | *Crea zip
- avviso: 3 foto nuove corrispondono alla raccolta. | Guarda
- scelte: Torna a Risultati e scegli qualche foto.

## Decisioni
- T1: Riconoscimento automatico in locale, subito dopo FotoOrdina e una volta su tutto l'archivio
- T2: Tu correggi solo gli errori; la correzione sta nel sidecar
- T3: Due ricerche: per tema in tutto l'archivio, per uscita col nome dato in FotoOrdina
- T4: La raccolta resta e non copia i file
- T5: Dalla raccolta: zip da mandare o foto al telefono
- T6: Una raccolta si allarga con le foto nuove che corrispondono
