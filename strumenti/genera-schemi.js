// Genera sudoku-schemi.js. Uso: node strumenti/genera-schemi.js [quanti per livello] [minuti massimi]
// Ogni schema è minimale (nessun indizio superfluo), a soluzione unica e valutato dal motore logico.
const M=require('../sudoku-motore.js'),fs=require('fs'),path=require('path');
const quanti=+process.argv[2]||60,fine=Date.now()+(+process.argv[3]||8)*6e4;
const mescola=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function piena(){
  const v=Array(81).fill(0);
  for(const b of[0,30,60])mescola([1,2,3,4,5,6,7,8,9]).forEach((d,i)=>v[b+(i/3|0)*9+i%3]=d);
  // Casella con meno candidati, cifre in ordine casuale.
  (function va(){
    let c=-1,m=0,n=10;const k=M.candidati(v);
    for(let i=0;i<81;i++)if(!v[i]&&M.conta(k[i])<n){n=M.conta(k[i]);c=i;m=k[i]}
    if(c<0)return true;
    for(const d of mescola(M.cifre(m))){v[c]=d;if(va())return true}
    v[c]=0;return false;
  })();
  return v;
}
const master=[],estremo=[],leggendario=[];let prove=0;
while((master.length<quanti||estremo.length<quanti||leggendario.length<quanti)&&Date.now()<fine){
  const v=piena();prove++;
  for(const c of mescola([...Array(81).keys()])){const d=v[c];v[c]=0;if(M.risolvi(v).n!==1)v[c]=d}
  const r=M.valuta(v),x={s:v.join(''),...r};
  // Master: da 1 a 3 catene. Estremo: almeno 4 catene. Leggendario: le catene non bastano.
  if(r.livello===4&&r.n[4]<4&&master.length<quanti)master.push(x);
  if(r.livello===4&&r.n[4]>=4&&estremo.length<quanti)estremo.push(x);
  if(r.livello===5&&leggendario.length<quanti)leggendario.push(x);
}
const scrivi=a=>'[\n'+a.map(x=>` '${x.s}'`).join(',\n')+'\n]';
fs.writeFileSync(path.join(__dirname,'../sudoku-schemi.js'),
`// Generato da strumenti/genera-schemi.js: non modificare a mano.\nconst SCHEMI={\nmaster:${scrivi(master)},\nestremo:${scrivi(estremo)},\nleggendario:${scrivi(leggendario)}\n};\nif(typeof module!=='undefined')module.exports=SCHEMI;\n`);
console.log({prove,master:master.length,estremo:estremo.length,leggendario:leggendario.length});
