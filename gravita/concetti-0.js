// CONTENUTI. Formule tra $...$ (in linea) o $$...$$ (a capo). Segnatura della metrica: (-,+,+,+).
// Concetto: {id, parte, nome, f: formula simbolo, lez: mini-lezione, pre: id del prerequisito,
//   i: domande sull'idea fisica, m: domande matematiche, b: domande di appoggio, gen: generatori}
// Domanda: {t: testo, g: risposta giusta, s: [[sbagliata, spunto, n. della domanda di appoggio]...],
//   a: aiuti progressivi, p: perché}
const R=String.raw;
const CONCETTI=[];
const caso=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const uno=l=>l[caso(0,l.length-1)];
// numero in notazione italiana dentro una formula: 0.6 -> 0{,}6
const num=x=>String(+(+x).toFixed(4)).replace('.','{,}');
const mcd=(a,b)=>b?mcd(b,a%b):Math.abs(a);
// frazione ridotta in LaTeX
const fr=(a,b)=>{const d=mcd(a,b);a/=d;b/=d;if(b<0){a=-a;b=-b}return b===1?String(a):(a<0?'-':'')+R`\tfrac{${Math.abs(a)}}{${b}}`};
