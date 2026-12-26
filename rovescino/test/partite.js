const test = require('node:test'), assert = require('node:assert');
const R = require('../app/engine.js');

module.exports = () => test('partite complete coerenti; il livello difficile batte il facile', () => {
  const tot = [0, 0, 0];
  for (let k = 0; k < 20; k++) {
    const g = R.nuovaPartita(31, 0);
    for (let mani = 0; g.fase !== 'finePartita'; mani++) {
      assert.ok(mani < 40);
      if (g.fase === 'fineMano') R.nuovaMano(g);
      assert.deepEqual(g.mani.map(m => m.length), [13, 13, 13]);
      assert.equal(g.primo, (g.mazziere + 1) % 3);
      while (g.fase === 'gioco') {
        if (g.tavolo.length === 3) { R.raccogli(g); continue; }
        const io = R.turno(g);
        assert.deepEqual(R.immagina(g, io).map(m => m.length), g.mani.map(m => m.length));
        g.livello = io === 0 ? 2 : 0;
        assert.ok(R.gioca(g, R.scegli(g)));
      }
      assert.equal(g.presi.reduce((a, b) => a + b), 32);
      assert.equal(g.prese.reduce((a, b) => a + b), 13);
      assert.equal(g.esito.punti.reduce((a, b) => a + b), g.esito.cappotto ? 22 : 11);
    }
    g.totali.forEach((t, i) => { tot[i] += t; });
  }
  console.log('punti totali difficile/facile/facile', tot);
  assert.ok(tot[0] < tot[1] && tot[0] < tot[2]);
});
