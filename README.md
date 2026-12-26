# Quaderno di analisi

App di studio di analisi matematica: limiti notevoli, serie, integrali e funzioni speciali, ognuno con la sua dimostrazione passo passo.

Apri `index.html` in un browser. I contenuti sono in `data.js`: per aggiungere una voce copia un oggetto `{id, nome, f, passi}` nella sezione giusta.

## Rovescino

Gioco di carte (tressette a perdere) per 3 giocatori con carte in stile piacentino, contro due avversari del telefono.

- App Android pronta: `rovescino/rovescino.apk`
- Nel browser: `./avvia.sh`, poi http://localhost:8080/rovescino/app/
- Prove: `node --test rovescino/test/*.test.js`
- Ricreare l'APK: `rovescino/android/build.sh` (la chiave di firma `rovescino.keystore` non è nel repository)
