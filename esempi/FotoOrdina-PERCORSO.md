# FotoOrdina

> Dare un nome a rullini e uscite e riportare tutto a casa.

Le foto non si perdono nella copia ma dopo: dare un nome a rullini e uscite, tenere separato il lavoro, riportare tutto a casa dal disco dello zaino. Oggi lo fai a mano, e il ritorno «se mi ricordo».

## Passi

### Inserisci la SD
- posto: Mac mini
- fa: FotoOrdina si apre da sola sulla scheda e mostra subito le miniature. Criteri e profili non compaiono qui.
- dici: dove metto le foto sul pc?
- vincolo: Più immediata del Finder, o non si usa
- dietro: Riconosce la scheda appena collegata
- schermata: Scheda inserita
- decisioni: N53, N57

### Scansioni o digitali?
- tipo: domanda
- posto: Mac mini
- fa: Una domanda sola per scheda: le scansioni sono NEF della fotocamera e dai file non si capisce.
- dici: Scansioni analogica o Digitali?
- schermata: Scheda inserita
- decisioni: N54

### Tagli proposti
- posto: Mac mini
- fa: L'app propone dove finisce un rullino o un'uscita: pause fra gli scatti (10 minuti per i rullini, 3 ore per il digitale), scatti vuoti, giorni diversi. Tu sposti i tagli sulle miniature.
- dici: i fotogrammi sono tutti di seguito
- vincolo: Più immediata del Finder, o non si usa
- dietro: Calcola le pause fra gli scatti
- schermata: Striscia e tagli
- decisioni: N53, N55

### Nome del blocco
- posto: Mac mini
- fa: Nome facoltativo: senza nome il blocco va col solo giorno. Per i rullini pellicola, ISO, sviluppo e diluizione, facoltativi e con l'ultimo valore già scritto.
- dici: sono cosciente di quello che c'è sulla pellicola
- dietro: Ricorda gli ultimi valori del rullino
- schermata: Scheda del blocco
- decisioni: N53, N54
- aperto: Dove scrivere sviluppo e diluizione nel sidecar

### Mio o di altri?
- tipo: domanda
- posto: Mac mini
- fa: Le scansioni fatte per altri non entrano mai nell'archivio.
- dici: non sono fotografie mie
- schermata: Scheda del blocco
- decisioni: N47

### Transito
- posto: Mac mini
- ramo: se di altri
- fa: Cartella di passaggio con la scadenza. L'app ricorda cosa scade; eliminare resta una tua scelta.
- dici: dopo 3 giorni io elimino tutto
- vincolo: Nessun file si cancella dall'app
- dietro: Conta i giorni alla scadenza
- schermata: Transito
- decisioni: N47

### Lavoro o personale?
- tipo: domanda
- posto: Mac mini
- fa: Per un lavoro basta il cliente; consegna e documenti arrivano dopo. Un rullino va intero in un posto, e solo se serve se ne stacca una parte.
- dici: Se lavoro che progetto?
- schermata: Scheda del blocco
- decisioni: N55, N59

### Copia e verifica
- posto: Mac mini
- fa: Copia sulla BeeStation e sul Toshiba 4 TB insieme, e sul disco dello zaino se è collegato. Ogni copia si verifica.
- dici: devo ricopiare sia RAW che JPEG su B-Station
- vincolo: Tre posti: Mac mini, archivio (BeeStation e Toshiba uguali), disco nello zaino
- vincolo: Niente cloud, niente chiavi API
- dietro: Copia su ogni disco visibile e confronta
- schermata: Copia
- decisioni: N48, N57

### Cartelle pronte
- posto: BeeStation = 4 TB
- fa: L'uscita è al suo posto con i nomi originali dei file, e accanto ci sono già «conversione» o «sviluppate» vuote dove esportare.
- dici: posso scegliere la cartella
- vincolo: Le foto non si rinominano: i sidecar restano accanto con lo stesso nome
- vincolo: Meno cartelle possibile
- dietro: Crea conversione e sviluppate vuote
- schermata: Copia
- decisioni: N45, N46, N56

### Disco nello zaino
- posto: Air e zaino
- fa: Sempre tutte le sviluppate, con le stesse cartelle dell'archivio; i raw solo delle uscite in lavorazione.
- dici: per costruire fotolibri oppure post su Instagram
- vincolo: Tre posti: Mac mini, archivio (BeeStation e Toshiba uguali), disco nello zaino
- dietro: Tiene il disco allineato all'archivio
- decisioni: N58

### Editi ed esporti
- posto: Air e zaino
- fa: Lavori offline dal disco. Le esportazioni vanno nella cartella dell'uscita, non sul desktop.
- dici: la connessione non è sufficiente
- schermata: Ritorno
- decisioni: N56

### Ritorno
- posto: Air e zaino
- fa: Quando il disco o l'Air vedono la BeeStation, il nuovo torna a casa da solo: esportazioni comprese, «.nef.jpg» corretto, niente cancellato o sovrascritto.
- dici: se mi ricordo
- vincolo: Le foto non si rinominano: i sidecar restano accanto con lo stesso nome
- vincolo: Nessun file si cancella dall'app
- dietro: Vede la BeeStation e porta a casa il nuovo
- schermata: Ritorno
- decisioni: N49, N50
- aperto: Quando parte il ritorno: all'accensione, a ogni collegamento o a mano

## Schermate

### Scheda inserita
- descrizione: Le miniature della SD appena collegata e una domanda: scansioni o digitali.
- titolo: Scheda inserita
- testo: NIKON D750 · 23 foto · dal 14 al 16 nov 2025
- scelta: Scansioni analogiche | Digitali
- griglia: Sulla scheda (14–16 nov 2025): 23 colore
- pulsanti: →Avanti

### Striscia e tagli
- descrizione: Tutte le miniature in fila con i tagli proposti; un clic fra due foto sposta un taglio.
- titolo: {blocchi} blocchi proposti
- testo: Tagli dove fra due scatti passano più di 3 ore. Fai clic fra due foto per mettere o togliere un taglio.
- striscia: 9 | 8 | 6

### Scheda del blocco
- descrizione: Nome facoltativo, mio o di altri, lavoro e cliente o personale; per i rullini pellicola, ISO, sviluppo.
- titolo: Blocco 1 di {blocchi}
- testo: Tutto facoltativo: senza nome il blocco va col solo giorno.
- campo: Nome = Casentino, nebbia
- scelta: Di chi = Mio | Di altri
- scelta: Che cosa = Personale | Lavoro
- campo: Cliente =
- pulsanti: Blocco dopo | →*Copia

### Copia
- descrizione: Avanzamento su ogni disco e verifica, poi le cartelle pronte da aprire.
- titolo: Copia e verifica
- avanzamento: BeeStation: 100 | Toshiba 4 TB: 72 | Disco nello zaino: 72
- elenco: Cartelle pronte: Casentino, nebbia (raw, sviluppate) | Firenze di notte (raw, sviluppate) | Senza nome, 16 nov (raw, sviluppate)
- pulsanti: Apri nel Finder

### Transito
- descrizione: Le scansioni per altri, con i giorni che mancano alla scadenza.

### Ritorno
- descrizione: Che cosa è tornato a casa dal disco o dall'Air, esportazioni comprese, e che cosa no.
- titolo: Tornato a casa
- elenco: Dal disco dello zaino: 24 sviluppate di Casentino, nebbia (tornate) | 3 esportazioni «.nef.jpg» diventate «.jpg» (corrette) | Firenze di notte (già a casa)
- avviso: Niente è stato cancellato o sovrascritto.

## Decisioni
- N45: Nomi originali dei file, estensione compresa
- N46: Cartelle del modello d'archivio; rullini con la data della scansione
- N47: Di altri: transito con scadenza, mai in archivio
- N48: Copia insieme su tutti i dischi visibili
- N49: Ritorno senza cancellare né sovrascrivere
- N50: «.nef.jpg» diventa «.jpg», solo per le esportazioni
- N53: Primo passo: miniature e tagli, nome facoltativo
- N54: Domande: tipo, mio o di altri, lavoro, dati del rullino
- N55: Progetto per blocco, a volte diviso
- N56: Cartelle di esportazione già pronte
- N57: L'arrivo gira sul Mac mini
- N58: Sul disco dello zaino tutte le sviluppate
- N59: Lavoro: il cliente all'arrivo, il resto dopo
