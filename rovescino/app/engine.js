// Regole del Rovescino a 3 giocatori. Nessun accesso alla pagina: si prova anche con node.
(function (root) {
  const SEMI = ['Coppe', 'Denari', 'Spade', 'Bastoni'];
  const VALORI = ['Asso', 'Due', 'Tre', 'Quattro', 'Cinque', 'Sei', 'Sette', 'Fante', 'Cavallo', 'Re'];
  // Forza di presa per valore 1..10: 3 > 2 > A > Re > Cavallo > Fante > 7 > 6 > 5 > 4
  const FORZA = [7, 8, 9, 0, 1, 2, 3, 4, 5, 6];
  // Punti in terzi: l'asso vale 3 terzi, 2, 3 e figure 1 terzo
  const TERZI = [3, 1, 1, 0, 0, 0, 0, 1, 1, 1];
  const SCARTATA = 2 * 10 + 3; // 4 di spade
  const seme = c => Math.floor(c / 10);
  const forza = c => FORZA[c % 10];
  const terzi = c => TERZI[c % 10];
  const nome = c => VALORI[c % 10] + ' di ' + SEMI[seme(c)].toLowerCase();

  function mescola(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const mazzo = () => Array.from({ length: 40 }, (_, i) => i).filter(c => c !== SCARTATA);
  const ordina = m => m.sort((a, b) => seme(a) - seme(b) || forza(b) - forza(a));

  function nuovaPartita(limite, livello) {
    const g = { limite, livello, totali: [0, 0, 0], mazziere: Math.floor(Math.random() * 3), storia: [] };
    return nuovaMano(g);
  }
  function nuovaMano(g) {
    const m = mescola(mazzo());
    g.mazziere = (g.mazziere + 1) % 3;
    g.mani = [0, 1, 2].map(i => ordina(m.slice(i * 13, i * 13 + 13)));
    g.primo = (g.mazziere + 1) % 3; // apre chi sta alla destra del mazziere
    g.tavolo = [];
    g.presi = [0, 0, 0];
    g.prese = [0, 0, 0];
    g.uscite = [];
    g.senza = [[], [], []]; // semi che ogni giocatore ha dimostrato di non avere
    g.ultima = null;
    g.fase = 'gioco';
    g.esito = null;
    return g;
  }
  const turno = g => (g.primo + g.tavolo.length) % 3;

  function giocabili(mano, tavolo) {
    if (!tavolo.length) return mano.slice();
    const s = seme(tavolo[0]);
    const r = mano.filter(c => seme(c) === s);
    return r.length ? r : mano.slice();
  }
  // Posizione sul tavolo della carta che prende
  function vincente(tavolo) {
    let b = 0;
    for (let i = 1; i < tavolo.length; i++)
      if (seme(tavolo[i]) === seme(tavolo[0]) && forza(tavolo[i]) > forza(tavolo[b])) b = i;
    return b;
  }
  function gioca(g, c) {
    const p = turno(g);
    if (g.fase !== 'gioco' || g.tavolo.length > 2 || !giocabili(g.mani[p], g.tavolo).includes(c)) return false;
    if (g.tavolo.length) {
      const s = seme(g.tavolo[0]);
      if (seme(c) !== s && !g.senza[p].includes(s)) g.senza[p].push(s);
    }
    g.mani[p].splice(g.mani[p].indexOf(c), 1);
    g.tavolo.push(c);
    g.uscite.push(c);
    return true;
  }
  function raccogli(g) {
    const v = (g.primo + vincente(g.tavolo)) % 3;
    g.presi[v] += g.tavolo.reduce((t, c) => t + terzi(c), 0);
    g.prese[v]++;
    g.ultima = { primo: g.primo, carte: g.tavolo, chi: v };
    g.tavolo = [];
    g.primo = v;
    if (!g.mani[0].length) chiudiMano(g, v);
    return v;
  }
  // Le frazioni si perdono; chi fa l'ultima presa segna quanto manca a 11.
  function punteggio(presi, ultimo) {
    const p = presi.map(t => Math.floor(t / 3));
    p[ultimo] = 0;
    p[ultimo] = 11 - p[0] - p[1] - p[2];
    const cappotto = p[ultimo] === 11;
    return { punti: cappotto ? p.map((_, i) => (i === ultimo ? 0 : 11)) : p, cappotto, ultimo };
  }
  function chiudiMano(g, ultimo) {
    g.esito = punteggio(g.presi, ultimo);
    g.totali = g.totali.map((t, i) => t + g.esito.punti[i]);
    g.storia.push(g.esito.punti);
    g.fase = Math.max(...g.totali) >= g.limite ? 'finePartita' : 'fineMano';
  }
  const vincitori = g => [0, 1, 2].filter(i => g.totali[i] === Math.min(...g.totali));

  // --- Avversari ---------------------------------------------------------
  const piu = (a, f) => a.reduce((x, y) => (f(y) > f(x) ? y : x));

  // Mossa istintiva, usata dal livello facile e per simulare il resto della mano
  function istinto(mano, tavolo) {
    const r = giocabili(mano, tavolo);
    if (r.length === 1) return r[0];
    if (!tavolo.length) return piu(r, c => -forza(c) + Math.random() * 2);
    if (seme(r[0]) !== seme(tavolo[0])) return piu(r, c => terzi(c) * 5 + forza(c) + Math.random());
    const top = forza(tavolo[vincente(tavolo)]);
    const sotto = r.filter(c => forza(c) < top);
    if (sotto.length) return piu(sotto, c => terzi(c) * 5 + forza(c));
    if (tavolo.length === 2) return piu(r, c => forza(c) - terzi(c) * 4);
    return piu(r, c => -forza(c));
  }
  // Distribuisce le carte non viste agli altri due, rispettando i semi mancanti noti.
  function immagina(g, io) {
    const viste = new Set(g.uscite.concat(g.mani[io]));
    const ignote = mescola(mazzo().filter(c => !viste.has(c)));
    const a = (io + 1) % 3, b = (io + 2) % 3;
    const mani = [[], [], []];
    mani[io] = g.mani[io].slice();
    const libere = [];
    for (const c of ignote) {
      const na = g.senza[a].includes(seme(c)), nb = g.senza[b].includes(seme(c));
      if (na && !nb) mani[b].push(c);
      else if (nb && !na) mani[a].push(c);
      else libere.push(c);
    }
    for (const c of libere) mani[mani[a].length < g.mani[a].length ? a : b].push(c);
    return mani;
  }
  function simula(g, io, mani, mossa) {
    let primo = g.primo, tavolo = g.tavolo.slice(), prossima = mossa, ultimo = primo;
    const presi = g.presi.slice();
    while (true) {
      while (tavolo.length < 3) {
        const p = (primo + tavolo.length) % 3;
        const c = prossima === null ? istinto(mani[p], tavolo) : prossima;
        prossima = null;
        mani[p].splice(mani[p].indexOf(c), 1);
        tavolo.push(c);
      }
      ultimo = primo = (primo + vincente(tavolo)) % 3;
      for (const c of tavolo) presi[primo] += terzi(c);
      tavolo = [];
      if (!mani[0].length && !mani[1].length && !mani[2].length) break;
    }
    const p = punteggio(presi, ultimo).punti;
    return p[io] - 0.25 * (p[(io + 1) % 3] + p[(io + 2) % 3]);
  }
  // Livelli: 0 facile, 1 normale, 2 difficile. Non guarda mai le mani altrui.
  function scegli(g) {
    const io = turno(g), r = giocabili(g.mani[io], g.tavolo);
    if (r.length === 1) return r[0];
    if (g.livello === 0) return Math.random() < 0.25 ? r[Math.floor(Math.random() * r.length)] : istinto(g.mani[io], g.tavolo);
    const n = g.livello === 1 ? 10 : 120;
    const costo = r.map(() => 0);
    for (let k = 0; k < n; k++) {
      const mani = immagina(g, io);
      r.forEach((c, i) => { costo[i] += simula(g, io, mani.map(m => m.slice()), c); });
    }
    return r[costo.indexOf(Math.min(...costo))];
  }

  const api = { SEMI, VALORI, SCARTATA, seme, forza, terzi, nome, mazzo, nuovaPartita, nuovaMano, turno, giocabili, vincente, gioca, raccogli, punteggio, vincitori, immagina, scegli };
  if (typeof module !== 'undefined') module.exports = api; else root.R = api;
})(this);
