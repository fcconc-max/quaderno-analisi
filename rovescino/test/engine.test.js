const test = require('node:test'), assert = require('node:assert');
const R = require('../app/engine.js');
const c = (s, v) => s * 10 + v - 1;

test('39 carte, senza il 4 di spade, 32 terzi in tutto', () => {
  const m = R.mazzo();
  assert.equal(m.length, 39);
  assert.equal(R.nome(R.SCARTATA), 'Quattro di spade');
  assert.ok(!m.includes(c(2, 4)));
  assert.equal(m.reduce((t, x) => t + R.terzi(x), 0), 32);
});
test('ordine di presa 3 2 A Re Cavallo Fante 7 6 5 4', () => {
  const v = [3, 2, 1, 10, 9, 8, 7, 6, 5, 4].map(x => R.forza(c(0, x)));
  assert.deepEqual(v, [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]);
});
test('si risponde al seme; un altro seme non prende', () => {
  assert.deepEqual(R.giocabili([c(0, 1), c(1, 5)], [c(1, 7)]), [c(1, 5)]);
  assert.equal(R.giocabili([c(0, 1), c(2, 5)], [c(1, 7)]).length, 2);
  assert.equal(R.vincente([c(1, 4), c(0, 3), c(1, 5)]), 2);
});
test('punteggio: frazioni perse, ultima presa e cappotto', () => {
  assert.deepEqual(R.punteggio([10, 11, 11], 0).punti, [5, 3, 3]);
  assert.deepEqual(R.punteggio([2, 2, 28], 2), { punti: [11, 11, 0], cappotto: true, ultimo: 2 });
  assert.deepEqual(R.punteggio([32, 0, 0], 1).punti, [10, 1, 0]);
});
