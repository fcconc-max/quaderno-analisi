// Motore logico del sudoku: unicità, tecniche di soluzione, spiegazioni.
// Usato sia dalla pagina (sudoku.html) sia da strumenti/genera-schemi.js.
// Caselle 0-80, candidati come maschera di bit: la cifra d è il bit d-1.
const Motore=(()=>{
const bit=d=>1<<(d-1), conta=m=>{let n=0;while(m){m&=m-1;n++}return n}, cifre=m=>{const r=[];for(let d=1;d<10;d++)if(m&bit(d))r.push(d);return r};
const riga=c=>c/9|0, col=c=>c%9, box=c=>(c/27|0)*3+(c%9/3|0);
const unita=[];
for(let i=0;i<9;i++)unita.push([...Array(9).keys()].map(j=>i*9+j));
for(let i=0;i<9;i++)unita.push([...Array(9).keys()].map(j=>j*9+i));
for(let i=0;i<9;i++)unita.push([...Array(81).keys()].filter(c=>box(c)===i));
const vede=(a,b)=>a!==b&&(riga(a)===riga(b)||col(a)===col(b)||box(a)===box(b));
const pari=[...Array(81).keys()].map(a=>[...Array(81).keys()].filter(b=>vede(a,b)));
const nomeU=u=>u<9?'riga '+(u+1):u<18?'colonna '+(u-8):'riquadro '+(u-17);
const nella=u=>u<18?'nella '+nomeU(u):'nel '+nomeU(u);
const nomeC=c=>'R'+(riga(c)+1)+'C'+(col(c)+1);
const elenco=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' e '+a[a.length-1];
const celle=a=>elenco(a.map(nomeC));

// Stato: v = valori (0 vuoto), k = candidati (0 se la casella è piena).
function candidati(v){
  return v.map((x,c)=>{if(x)return 0;let m=511;for(const p of pari[c])if(v[p])m&=~bit(v[p]);return m});
}
function stato(v){return{v:v.slice(),k:candidati(v)}}
function metti(s,c,d){s.v[c]=d;s.k[c]=0;for(const p of pari[c])s.k[p]&=~bit(d)}
function applica(s,p){for(const[c,d]of p.metti)metti(s,c,d);for(const[c,d]of p.togli)s.k[c]&=~bit(d)}

// Conta le soluzioni fino a max; ritorna {n, sol}.
function risolvi(v,max=2){
  let n=0,sol=null;const val=v.slice(),R=Array(9).fill(0),C=Array(9).fill(0),B=Array(9).fill(0);
  for(let c=0;c<81;c++)if(val[c]){const b=bit(val[c]);if((R[riga(c)]|C[col(c)]|B[box(c)])&b)return{n:0,sol:null};R[riga(c)]|=b;C[col(c)]|=b;B[box(c)]|=b}
  (function va(){
    let best=-1,bm=0,bn=10;
    for(let c=0;c<81;c++)if(!val[c]){const m=511&~(R[riga(c)]|C[col(c)]|B[box(c)]),q=conta(m);if(q<bn){bn=q;best=c;bm=m;if(q<2)break}}
    if(best<0){n++;sol=sol||val.slice();return}
    const r=riga(best),k=col(best),x=box(best);
    for(let d=1;d<10&&n<max;d++){const b=bit(d);if(!(bm&b))continue;
      val[best]=d;R[r]|=b;C[k]|=b;B[x]|=b;va();val[best]=0;R[r]&=~b;C[k]&=~b;B[x]&=~b}
  })();
  return{n,sol};
}

function*combina(a,k,da=0,p=[]){
  if(p.length===k){yield p;return}
  for(let i=da;i<=a.length-(k-p.length);i++)yield*combina(a,k,i+1,[...p,a[i]]);
}
// Un passo: tecnica, livello, metti/togli [[casella,cifra]], zona (caselle), segni [[casella,cifra]], testo; catena facoltativa.
const passo=(tecnica,livello,o)=>({tecnica,livello,metti:[],togli:[],zona:[],segni:[],...o});
const via=(s,cc,m)=>{const r=[];for(const c of cc)for(const d of cifre(s.k[c]&m))r.push([c,d]);return r};
const dette=t=>{const g={};for(const[c,d]of t)(g[d]=g[d]||[]).push(c);return elenco(Object.keys(g).map(d=>`il ${d} da ${celle(g[d])}`))};

function singoli(s){
  for(let u=26;u>=0;u--)for(let d=1;d<10;d++){
    const p=unita[u].filter(c=>s.k[c]&bit(d));
    if(p.length===1)return passo('Singolo nascosto',1,{metti:[[p[0],d]],zona:unita[u],segni:[[p[0],d]],testo:`${nella(u)[0].toUpperCase()+nella(u).slice(1)} il ${d} può stare solo in ${nomeC(p[0])}.`});
  }
  for(let c=0;c<81;c++)if(s.k[c]&&!(s.k[c]&(s.k[c]-1))){const d=cifre(s.k[c])[0];
    return passo('Singolo nudo',1,{metti:[[c,d]],zona:[c],segni:[[c,d]],testo:`In ${nomeC(c)} resta un solo candidato: il ${d}.`})}
}
function allineati(s){
  for(let a=0;a<27;a++)for(let d=1;d<10;d++){
    const p=unita[a].filter(c=>s.k[c]&bit(d));if(p.length<2||p.length>3)continue;
    for(let b=0;b<27;b++){if(a===b||(a<18)===(b<18)||!p.every(c=>unita[b].includes(c)))continue;
      const t=via(s,unita[b].filter(c=>!p.includes(c)),bit(d));
      if(t.length)return passo('Candidati allineati',2,{togli:t,zona:unita[a],segni:p.map(c=>[c,d]),testo:`${nella(a)[0].toUpperCase()+nella(a).slice(1)} il ${d} sta per forza in ${celle(p)}, tutte ${nella(b)}. Quindi si toglie ${dette(t)}.`});
    }}
}
const NOMI={2:'Coppia',3:'Terna',4:'Quaterna'};
function gruppi(s,n){
  for(let u=0;u<27;u++){
    const vuote=unita[u].filter(c=>s.k[c]);if(vuote.length<=n)continue;
    for(const g of combina(vuote.filter(c=>conta(s.k[c])<=n),n)){
      const m=g.reduce((x,c)=>x|s.k[c],0);if(conta(m)!==n)continue;
      const t=via(s,vuote.filter(c=>!g.includes(c)),m);
      if(t.length)return passo(NOMI[n]+' nuda',2,{togli:t,zona:unita[u],segni:via(s,g,m),testo:`${celle(g)} contengono solo ${elenco(cifre(m))}: ${nella(u)} queste cifre sono riservate a loro. Quindi si toglie ${dette(t)}.`});
    }
    const dd=[1,2,3,4,5,6,7,8,9].filter(d=>{const q=vuote.filter(c=>s.k[c]&bit(d)).length;return q&&q<=n});
    for(const g of combina(dd,n)){
      const m=g.reduce((x,d)=>x|bit(d),0),p=vuote.filter(c=>s.k[c]&m);if(p.length!==n)continue;
      const t=via(s,p,511&~m);
      if(t.length)return passo(NOMI[n]+' nascosta',2,{togli:t,zona:unita[u],segni:via(s,p,m),testo:`${nella(u)[0].toUpperCase()+nella(u).slice(1)} le cifre ${elenco(g)} stanno solo in ${celle(p)}, che quindi non contengono altro. Si toglie ${dette(t)}.`});
    }
  }
}
const PESCI={2:'X-Wing',3:'Swordfish',4:'Jellyfish'};
function pesci(s,n){
  for(let d=1;d<10;d++)for(const base of[0,9]){
    const alt=base?0:9,pos=base?riga:col;
    const us=[...Array(9).keys()].map(i=>base+i).filter(u=>{const q=unita[u].filter(c=>s.k[c]&bit(d)).length;return q>1&&q<=n});
    for(const g of combina(us,n)){
      const p=g.flatMap(u=>unita[u].filter(c=>s.k[c]&bit(d))),cop=[...new Set(p.map(pos))].sort((a,b)=>a-b);
      if(cop.length!==n)continue;
      const t=via(s,cop.flatMap(i=>unita[alt+i]).filter(c=>!p.includes(c)),bit(d));
      if(t.length)return passo(PESCI[n],3,{togli:t,zona:g.flatMap(u=>unita[u]),segni:p.map(c=>[c,d]),testo:`Nelle ${base?'colonne':'righe'} ${elenco(g.map(u=>u-base+1))} il ${d} cade solo nelle ${base?'righe':'colonne'} ${elenco(cop.map(i=>i+1))}, e le occupa tutte. Quindi si toglie ${dette(t)}.`});
    }}
}
function ali(s){
  const due=[...Array(81).keys()].filter(c=>conta(s.k[c])===2);
  for(let p=0;p<81;p++){const n=conta(s.k[p]);if(n!==2&&n!==3)continue;
    for(const[a,b]of combina(due.filter(c=>vede(c,p)),2)){
      const z=s.k[a]&s.k[b];if(conta(z)!==1)continue;
      if(n===2?(z&s.k[p])||(s.k[a]|s.k[b])!==(s.k[p]|z)||s.k[a]===s.k[p]||s.k[b]===s.k[p]:(s.k[a]|s.k[b])!==s.k[p])continue;
      const t=via(s,pari[a].filter(c=>c!==p&&vede(c,b)&&(n===2||vede(c,p))),z);
      const d=cifre(z)[0];
      if(t.length)return passo(n===2?'XY-Wing':'XYZ-Wing',3,{togli:t,zona:[p,a,b],segni:via(s,[p,a,b],511),testo:`Qualunque cifra vada nel perno ${nomeC(p)}, il ${d} finisce in ${celle(n===2?[a,b]:[p,a,b])}. Chi le vede tutte non può essere ${d}: si toglie ${dette(t)}.`});
    }}
}
// Catene alternate: "se A è falso allora B è vero", quindi almeno uno dei due è vero. Cerca la più corta.
function catene(s){
  const id=(c,d)=>c*9+d-1,N=729,forte=Array(N),debole=Array(N),nodi=[];
  for(let c=0;c<81;c++)for(const d of cifre(s.k[c])){
    const i=id(c,d),f=new Set();nodi.push(i);
    if(conta(s.k[c])===2)f.add(id(c,cifre(s.k[c]&~bit(d))[0]));
    for(const u of[riga(c),9+col(c),18+box(c)]){const p=unita[u].filter(x=>x!==c&&s.k[x]&bit(d));if(p.length===1)f.add(id(p[0],d))}
    forte[i]=[...f];
    debole[i]=[...cifre(s.k[c]&~bit(d)).map(x=>id(c,x)),...pari[c].filter(x=>s.k[x]&bit(d)).map(x=>id(x,d))];
  }
  let best=null,bl=1e9;const da=new Int32Array(N*2),dist=new Int32Array(N*2);
  for(const a of nodi){
    if(!forte[a].length)continue;
    dist.fill(-1);const vicini=new Set(debole[a]),q=[a*2];dist[a*2]=0;da[a*2]=-1;
    for(let h=0;h<q.length;h++){
      const x=q[h],i=x>>1,L=dist[x];if(L+1>=bl)break;
      if(x&1){for(const j of debole[i])if(dist[j*2]<0){dist[j*2]=L+1;da[j*2]=x;q.push(j*2)}}
      else for(const j of forte[i]){const y=j*2+1;if(dist[y]>=0)continue;dist[y]=L+1;da[y]=x;q.push(y);
        const cp=j===a?null:debole[j].filter(k=>vicini.has(k));
        if(cp&&!cp.length)continue;
        const cat=[];for(let z=y;z>=0;z=da[z])cat.unshift([(z>>1)/9|0,(z>>1)%9+1,z&1]);
        best={cat,cp};bl=L+1;break}
    }
  }
  if(!best)return;
  const{cat,cp}=best,[c0,d0]=cat[0],[c1,d1]=cat[cat.length-1];
  const base={catena:cat,zona:[...new Set(cat.map(x=>x[0]))],segni:cat.map(x=>[x[0],x[1]])};
  const inizio=`Supponi che ${nomeC(c0)} non sia ${d0} e segui la catena: `+cat.slice(1).map(([c,d,o])=>`${nomeC(c)} ${o?'è':'non è'} ${d}`).join(', quindi ')+'. ';
  if(!cp)return passo('Catena alternata',4,{...base,metti:[[c0,d0]],testo:inizio+`È una contraddizione, quindi ${nomeC(c0)} è ${d0}.`});
  const t=cp.map(k=>[k/9|0,k%9+1]);
  return passo('Catena alternata',4,{...base,togli:t,testo:inizio+`Almeno uno tra ${d0} in ${nomeC(c0)} e ${d1} in ${nomeC(c1)} è quindi vero: si toglie ${dette(t)}.`});
}
// Ipotesi: prova un candidato e propaga i soli singoli fino a una contraddizione. Cerca la più breve.
function ipotesi(s){
  let best=null,bl=1e9;
  for(let c=0;c<81;c++)for(const d of cifre(s.k[c])){
    const t={v:s.v.slice(),k:s.k.slice()},f=[[c,d]];metti(t,c,d);
    for(;;){
      let rotto=null;
      for(let x=0;x<81&&!rotto;x++)if(!t.v[x]&&!t.k[x])rotto=`${nomeC(x)} resta senza candidati`;
      for(let u=0;u<27&&!rotto;u++)for(let e=1;e<10;e++)if(!unita[u].some(x=>t.v[x]===e||t.k[x]&bit(e))){rotto=`${nella(u)} non c'è più posto per il ${e}`;break}
      if(rotto){best={c,d,f,rotto};bl=f.length;break}
      if(f.length+1>=bl)break;
      const p=singoli(t);if(!p)break;applica(t,p);f.push(p.metti[0]);
    }
  }
  if(!best)return;
  const{c,d,f,rotto}=best;
  return passo('Ipotesi e contraddizione',5,{togli:[[c,d]],zona:f.map(x=>x[0]),segni:f.slice(1),testo:`Prova ${d} in ${nomeC(c)}. `+(f.length>1?`Seguono, a forza di singoli: ${f.slice(1).map(([x,e])=>`${nomeC(x)} = ${e}`).join(', ')}. `:'')+`A quel punto ${rotto}. L'ipotesi è falsa: si toglie il ${d} da ${nomeC(c)}.`});
}
const TECNICHE=[singoli,allineati,s=>gruppi(s,2),s=>gruppi(s,3),s=>gruppi(s,4),s=>pesci(s,2),s=>pesci(s,3),s=>pesci(s,4),ali,catene,ipotesi];
function prossimo(s){for(const t of TECNICHE){const p=t(s);if(p)return p}return null}
// Risolve con la sola logica: livello massimo richiesto e quante volte.
function valuta(v,visita){
  const s=stato(v),n=[0,0,0,0,0,0];
  while(s.v.includes(0)){const p=prossimo(s);if(!p)return{livello:6,n};visita&&visita(p,s);n[p.livello]++;applica(s,p)}
  let l=5;while(l&&!n[l])l--;
  return{livello:l,n};
}
return{bit,conta,cifre,riga,col,box,vede,pari,unita,nomeC,candidati,stato,metti,applica,risolvi,prossimo,valuta};
})();
if(typeof module!=='undefined')module.exports=Motore;
