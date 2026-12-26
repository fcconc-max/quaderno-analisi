// MOTORE ADATTIVO. Nessun legame con la pagina: riceve e modifica lo stato S.
// Per ogni concetto stima due probabilità (Bayesian Knowledge Tracing):
//   pi = "ha capito l'idea"    pm = "sa usare la matematica"
// Una risposta giusta le alza, ma meno se ci sono voluti aiuti o se la domanda era già vista.
const SOGLIA={i:.8,m:.9};
const conc=id=>CONCETTI.find(c=>c.id===id);
const prereq=c=>[].concat(c.pre||[]);
const strumento=c=>c.parte===4;

function statoNuovo(){return{v:1,epoca:Date.now(),n:0,attuale:CONCETTI[0].id,forza:null,ritorni:[],pila:[],c:{},q:null,scheda:null}}
function sc(S,id){
  // agli strumenti matematici si dà più credito iniziale: bastano meno conferme
  return S.c[id]||(S.c[id]=strumento(conc(id))?{pi:.5,pm:.4,ok:0,gok:0,visti:{},consec:0,sond:[]}:{pi:.2,pm:.15,ok:0,gok:0,visti:{},consec:0,sond:[]});
}
function aggiorna(p,ok,indovina){
  const post=ok?p*.9/(p*.9+(1-p)*indovina):p*.1/(p*.1+(1-p)*.75);
  return Math.min(.99,post+(1-post)*(ok?.1:.04));
}
const mescola=l=>{l=l.slice();for(let i=l.length-1;i>0;i--){const j=caso(0,i);[l[i],l[j]]=[l[j],l[i]]}return l};

// ref = [id concetto, 'i'|'m'|'b'|'g', indice]
function grezza(ref){
  const c=conc(ref[0]);
  if(ref[1]!=='g')return c[ref[1]][ref[2]];
  for(let k=0;k<200;k++){const d=c.gen[ref[2]]();if(d&&new Set([d.g,...d.s.map(x=>x[0])]).size===4)return d}
  throw Error('generatore bloccato: '+ref);
}
function poni(S,ref,motivo,extra){
  const d=grezza(ref),k=ref.slice(1).join(''),s=sc(S,ref[0]);
  const vista=ref[1]!=='g'&&!!s.visti[k];
  s.visti[k]=(s.visti[k]||0)+1;
  S.q=Object.assign({ref,motivo,t:d.t,a:d.a,p:d.p,vista,aiuti:0,scelta:null,
    o:mescola([{x:d.g,ok:1},...d.s.map(x=>({x:x[0],sp:x[1],b:x[2]}))])},extra||{});
  return S.q;
}

function scegli(S,id){
  const c=conc(id),s=sc(S,id),ult=S.q&&S.q.ref.join();
  const mancaI=s.pi<SOGLIA.i,mancaM=s.pm<SOGLIA.m||!s.gok;
  const nuove=t=>c[t].map((_,n)=>[id,t,n]).filter(r=>!s.visti[t+r[2]]);
  if(mancaI&&nuove('i').length&&(!mancaM||s.pi<=s.pm+.1||s.pi<.5))return nuove('i')[0];
  const gen=c.gen.map((_,n)=>[id,'g',n]);
  if(mancaM){
    const m=nuove('m');
    // prima il ragionamento, poi un calcolo con numeri sempre nuovi
    if(m.length&&(s.gok||s.pm<.6))return m[0];
    return uno(gen);
  }
  if(nuove('i').length)return nuove('i')[0];
  const viste=c.i.map((_,n)=>[id,'i',n]).sort((a,b)=>s.visti['i'+a[2]]-s.visti['i'+b[2]]);
  return viste.find(r=>r.join()!==ult)||viste[0];
}
const acquisito=(S,id)=>{const s=sc(S,id);return s.pi>=SOGLIA.i&&s.pm>=SOGLIA.m&&s.gok>0};

function vai(S,id,motivo){ // entra in un concetto, passando prima dalle basi mancanti
  if(S.forza!==id){
    const manca=prereq(conc(id)).find(p=>!sc(S,p).ok);
    if(manca){if(S.ritorni[S.ritorni.length-1]!==id)S.ritorni.push(id);return vai(S,manca)}
  }
  S.attuale=id;S.pila=[];
  const c=conc(id);
  return poni(S,scegli(S,id),motivo||(strumento(c)&&!sc(S,id).ok?`Prima di proseguire mi accerto di uno strumento: ${c.nome.toLowerCase()}.`:`Nuovo concetto: ${c.nome}.`));
}
function successivo(S){
  S.forza=null;
  while(S.ritorni.length){const r=S.ritorni.pop();if(!sc(S,r).ok)return r}
  const i=CONCETTI.findIndex(c=>c.id===S.attuale);
  const giro=CONCETTI.slice(i+1).concat(CONCETTI.slice(0,i+1));
  const c=giro.find(c=>!sc(S,c.id).ok);
  return c&&c.id;
}

function rispondi(S,i){ // i = indice dell'opzione, oppure -1 per "non lo so ancora"
  const q=S.q,[id,tipo]=q.ref,s=sc(S,id),ok=i>=0&&!!q.o[i].ok;
  q.scelta=i;S.n++;
  const ind=Math.min(.85,(q.vista?.5:tipo==='b'?.45:.25)+.18*q.aiuti);
  const tr=tipo==='i'?'pi':'pm';
  if(q.sonda){ // domanda di controllo su un prerequisito o ripasso
    if(!ok){s.ok=0;s.pm=Math.min(s.pm,.3);s.pi=Math.min(s.pi,.6);s.gok=0}
    else s.rip=S.n;
    return ok;
  }
  if(i>=0||tipo!=='b')s[tr]=i<0?s[tr]*.8:aggiorna(s[tr],ok,ind);
  if(ok){
    if(tipo==='g'&&q.aiuti<2)s.gok++;
    s.consec=tipo==='b'?Math.max(0,s.consec-1):0;
    if(S.pila.length&&tipo==='b')S.pila[0].pronto=1;
  }else{
    s.consec++;s.err=(s.err||0)+1;
    const b=i>=0?q.o[i].b:0;
    if(tipo!=='b')S.pila=[{ref:q.ref,base:b||0,usate:[]}];
  }
  return ok;
}

function prossima(S){
  const q=S.q,id=S.attuale,c=conc(id),s=sc(S,id);
  if(!q)return vai(S,id);
  const giusta=q.scelta>=0&&!!q.o[q.scelta].ok;
  if(q.sonda){
    if(giusta){
      if(q.sonda==='ripasso')return vai(S,q.torna);
      S.pila[0].pronto=0; // la base c'è: si riprende la scomposizione, con la spiegazione
    }else{
      if(!S.ritorni.includes(q.torna))S.ritorni.push(q.torna);
      S.forza=q.ref[0];
      vai(S,q.ref[0],`Rivediamo una base: ${conc(q.ref[0]).nome.toLowerCase()}. Poi torniamo dov’eravamo.`);
      S.q.lezione=q.ref[0];return S.q;
    }
  }
  const t=S.pila[0];
  if(t){
    if(t.pronto){S.pila=[];return poni(S,t.ref,t.ref[1]==='g'?'Riproviamo lo stesso ragionamento, con numeri nuovi.':'Riprendiamo la domanda di partenza, con quello che hai appena visto.')}
    // difficoltà ripetuta: controllo un prerequisito, il più debole non ancora sondato
    if(s.consec>=3&&!q.sonda){
      const p=prereq(c).filter(x=>!s.sond.includes(x)).sort((a,b)=>sc(S,a).pm-sc(S,b).pm)[0];
      if(p){s.sond.push(p);const cp=conc(p);
        return poni(S,uno([...cp.gen.map((_,n)=>[p,'g',n]),...cp.b.map((_,n)=>[p,'b',n])]),`Forse l’ostacolo sta prima. Mi accerto di una base: ${cp.nome.toLowerCase()}.`,{sonda:'base',torna:id})}
    }
    if(t.usate.length>=c.b.length)t.usate=[];
    let n=t.usate.includes(t.base)?c.b.findIndex((_,j)=>!t.usate.includes(j)):t.base;
    t.usate.push(n);
    const lez=s.consec>=2;
    return poni(S,[id,'b',n],lez?'Fermiamoci un momento: leggi la spiegazione, poi una domanda più piccola.':'Guardiamo la stessa cosa da un altro lato, con una domanda più semplice.',lez?{lezione:id}:{});
  }
  if(acquisito(S,id)){
    if(!s.ok){s.ok=1;s.rip=S.n;S.scheda=id;return null} // la pagina mostra il riepilogo
    return avanti(S);
  }
  return poni(S,scegli(S,id),giusta?'Bene. Vediamo se regge da un altro punto di vista.':'Proviamo ancora.');
}
function avanti(S){ // dopo il riepilogo: ogni tanto un ripasso, poi il concetto seguente
  S.scheda=null;
  const dopo=successivo(S);
  if(!dopo){S.fine=1;S.q=null;return null}
  const vecchi=CONCETTI.filter(c=>c.id!==S.attuale&&sc(S,c.id).ok&&S.n-(sc(S,c.id).rip||0)>=12).sort((a,b)=>sc(S,a.id).rip-sc(S,b.id).rip);
  if(vecchi.length){const v=vecchi[0];return poni(S,[v.id,'g',caso(0,v.gen.length-1)],`Un ripasso veloce: ${v.nome.toLowerCase()}.`,{sonda:'ripasso',torna:dopo})}
  return vai(S,dopo);
}
function apri(S,id){S.scheda=null;S.fine=0;S.ritorni=[];S.forza=id;const s=sc(S,id);if(s.ok){s.ok=0;s.pm=Math.min(s.pm,.5);s.pi=Math.min(s.pi,.6);s.gok=0}s.consec=0;s.sond=[];return vai(S,id)}
