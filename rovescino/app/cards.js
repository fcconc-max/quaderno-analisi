// Immagini delle carte piacentine: carte/<seme*10+valore-1>.webp (semi: coppe, denari, spade, bastoni) e dorso.
const immagineCarta = c => `<img src="carte/${c}.webp" alt="" draggable="false">`;
const IMMAGINI = [...Array(40).keys(), 'dorso'].map(c => { const i = new Image(); i.src = `carte/${c}.webp`; return i; });
