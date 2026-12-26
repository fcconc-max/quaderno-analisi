# Quaderno di analisi

App di studio di analisi matematica: limiti notevoli, serie, integrali e funzioni speciali, ognuno con la sua dimostrazione passo passo.

Apri `index.html` in un browser. I contenuti sono in `data.js`: per aggiungere una voce copia un oggetto `{id, nome, f, passi}` nella sezione giusta.

## Gravità di Einstein

In `gravita/` c'è un tutor a quiz sulla relatività generale: 27 concetti, dal principio di relatività alle onde gravitazionali, compresi gli strumenti matematici (matrici, gradiente, divergenza, rotore, laplaciano). Dopo `./avvia.sh` si apre su http://localhost:8080/gravita/.

- `concetti-*.js`: domande, aiuti, spiegazioni e generatori di esercizi. Il formato è descritto in testa a `concetti-0.js`; l'ordine del percorso è in fondo a `concetti-5.js`.
- `motore.js`: decide quale domanda fare e quando un concetto è acquisito.
- `figure.js`: figure animate.

### App Android

`android/costruisci.sh` crea `android/gravita.apk`: la stessa pagina di `gravita/` con librerie e caratteri inclusi, senza rete e senza permessi. Conserva la chiave di firma (`android/.lavoro/chiave.jks`, fuori dal repository): senza la stessa chiave Android non accetta gli aggiornamenti.
