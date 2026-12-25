# Quaderno di analisi

App di studio di analisi matematica: limiti notevoli, serie, integrali e funzioni speciali, ognuno con la sua dimostrazione passo passo.

Apri `index.html` in un browser. I contenuti sono in `data.js`: per aggiungere una voce copia un oggetto `{id, nome, f, passi}` nella sezione giusta.

## Sudoku estremo

`sudoku.html` è un gioco di sudoku con soli schemi molto difficili (Master, Estremo, Leggendario), senza bisogno di internet. Avvia `./avvia.sh` e apri http://localhost:8080/sudoku.html.

- `sudoku-motore.js`: tecniche logiche, usate per gli aiuti e per misurare la difficoltà.
- `sudoku-schemi.js`: gli schemi, creati con `node strumenti/genera-schemi.js [quanti per livello] [minuti massimi]`.
- `sudoku-estremo.apk`: la stessa cosa come app Android, senza permessi né internet. Si ricrea con `strumenti/crea-apk.sh` (sorgenti in `android/`).
