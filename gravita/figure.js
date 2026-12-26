// FIGURE. Ognuna: {cap: didascalia, par: cursore facoltativo, anima, dis(t,k): contenuto SVG in un riquadro 400x280}
const _n=x=>(+x).toFixed(1);
const ln=(a,b,c,d,col='ink',w=2,ex='')=>`<line x1="${_n(a)}" y1="${_n(b)}" x2="${_n(c)}" y2="${_n(d)}" stroke="var(--${col})" stroke-width="${w}" ${ex}/>`;
const ci=(x,y,r,col='ink',fill=1,w=2,ex='')=>`<circle cx="${_n(x)}" cy="${_n(y)}" r="${_n(Math.max(0,r))}" ${fill?`fill="var(--${col})"`:`fill="none" stroke="var(--${col})" stroke-width="${w}"`} ${ex}/>`;
const tx=(x,y,s,col='ink',an='start',sz=14)=>`<text x="${_n(x)}" y="${_n(y)}" fill="var(--${col})" text-anchor="${an}" font-size="${sz}">${s}</text>`;
const pl=(p,col='ink',w=2,ex='')=>`<polyline points="${p.map(q=>_n(q[0])+','+_n(q[1])).join(' ')}" fill="none" stroke="var(--${col})" stroke-width="${w}" ${ex}/>`;
const po=(p,col,op=.15)=>`<polygon points="${p.map(q=>_n(q[0])+','+_n(q[1])).join(' ')}" fill="var(--${col})" fill-opacity="${op}" stroke="var(--${col})" stroke-width="2"/>`;
const re=(x,y,w,h,col='ink',ex='')=>`<rect x="${_n(x)}" y="${_n(y)}" width="${_n(w)}" height="${_n(h)}" fill="none" stroke="var(--${col})" stroke-width="2" rx="4" ${ex}/>`;
const ar=(a,b,c,d,col='red',w=3)=>{const L=Math.hypot(c-a,d-b);if(L<3)return'';const u=(c-a)/L,v=(d-b)/L,h=Math.min(10,L*.5);
  return ln(a,b,c-u*h*.7,d-v*h*.7,col,w)+`<polygon points="${_n(c)},${_n(d)} ${_n(c-u*h-v*h*.5)},${_n(d-v*h+u*h*.5)} ${_n(c-u*h+v*h*.5)},${_n(d-v*h-u*h*.5)}" fill="var(--${col})"/>`};
const it=(x,d=2)=>x.toFixed(d).replace('.',',').replace('-','−');
const serie=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const orol=(x,y,r,giri,col)=>ci(x,y,r,col,0,3)+serie(12,i=>{const a=i*Math.PI/6;return ln(x+Math.sin(a)*r*.82,y-Math.cos(a)*r*.82,x+Math.sin(a)*r*.93,y-Math.cos(a)*r*.93,'mute',1.5)}).join('')+ar(x,y,x+Math.sin(giri*6.283)*r*.75,y-Math.cos(giri*6.283)*r*.75,col,3);
const PI=Math.PI;

const FIGURE={
nave:{cap:'La stessa caduta vista dal molo e dalla stiva. Cambia la velocità della nave.',par:['Velocità',0,1,.05,.5,k=>k===0?'ferma':it(k*20,0)+' km/h'],anima:1,dis(t,k){
  const T=t%2.4,f=Math.min(1,T/1.6),y=70+100*f*f,x0=50+T*k*75,bx=x0+45;
  return tx(12,22,'Dal molo','mute')+ln(0,205,400,205,'blue',2)+`<path d="M${_n(x0-35)} 185 L${_n(x0+125)} 185 L${_n(x0+105)} 215 L${_n(x0-20)} 215 Z" fill="var(--blue)" fill-opacity=".2" stroke="var(--blue)" stroke-width="2"/>`+ln(bx,55,bx,185,'mute',1,'stroke-dasharray="4 4"')
  +pl(serie(17,i=>{const g=i/16*f;return[95+g*1.6*k*75,70+100*g*g]}),'red',2,'stroke-dasharray="3 4"')+ci(bx,y,8,'red')+tx(12,262,'Traiettoria dal molo: curva. Dalla stiva: verticale.','ink')}},
treno:{cap:'Da terra: la lampada si accende al centro, la luce va a c nei due versi, le pareti si muovono.',par:['v/c',0,.8,.05,.5,k=>it(k)],anima:1,dis(t,k){
  const h=80,c=70,T=(t*1.0)%(h/c/(1-k)+1),x0=k>.6?100:130,m=x0+k*c*T,a=m-h,b=m+h,tc=h/c/(1+k),tt=h/c/(1-k),l=x0-c*Math.min(T,tc),r=x0+c*Math.min(T,tt),s=Math.min(1,390/(x0+k*c*tt+h+10));
  return `<g transform="scale(${s.toFixed(3)} 1)">`+re(a,90,2*h,80,'blue')+ci(x0,130,4,'mute')+ln(x0,130,l,130,'red',3)+ln(x0,130,r,130,'red',3)+ci(T>=tc?a:l,130,6,'red')+ci(T>=tt?b:r,130,6,'red')+(T>=tc?ci(a,130,10,'red',0,3):'')+(T>=tt?ci(b,130,10,'red',0,3):'')+`</g>`+ln(0,184,400,184,'mute')+tx(12,30,'Il treno va verso destra','mute')+tx(12,222,T>=tc?'Coda raggiunta':'Luce in viaggio verso la coda',T>=tc?'red':'mute')+tx(388,222,T>=tt?'Testa raggiunta':'Luce in viaggio verso la testa',T>=tt?'red':'mute','end')+tx(200,256,k===0?'Treno fermo: arrivi simultanei':'t testa / t coda = '+it((1+k)/(1-k)),'ink','middle')}},
orologio:{cap:'Due orologi a luce uguali. Quello in moto, visto da terra, ha un cammino di luce più lungo.',par:['v/c',0,.9,.05,.6,k=>it(k)],anima:1,dis(t,k){
  const h=110,c=110,g=1/Math.sqrt(1-k*k),tri=x=>{x=((x%2)+2)%2;return x<1?x:2-x},P=2*g,T=t%(P*1.0001),f=tri(t*c/h),fm=tri(T*c/h/g),W=k*c*P,s=Math.min(1,230/(W+40)),x0=140,X=u=>x0+20+k*c*u*s;
  const y=u=>210-h*u,pts=[[X(0),y(0)]];if(T>g)pts.push([X(g),y(1)]);pts.push([X(T),y(fm)]);
  return ln(30,210,80,210,'blue',4)+ln(30,100,80,100,'blue',4)+ln(55,210,55,100,'line',2)+ci(55,y(f),7,'red')+tx(55,236,'fermo','mute','middle')+tx(55,84,Math.floor(t*c/h/2)+' tic','ink','middle')
  +ln(X(T)-20,210,X(T)+20,210,'blue',4)+ln(X(T)-20,100,X(T)+20,100,'blue',4)+pl(pts,'red',2,'stroke-dasharray="5 4"')+ci(X(T),y(fm),7,'red')+tx(260,236,'in moto','mute','middle')+tx(260,84,Math.floor(t*c/h/2/g)+' tic','ink','middle')+tx(200,266,'γ = '+it(g),'ink','middle',16)}},
mink:{cap:'Diagramma spaziotempo. In rosso la luce, in blu gli assi di chi si muove a v. Muovi il cursore.',par:['v/c',-.9,.9,.05,.4,k=>it(k)],dis(t,k){
  const X=200,Y=145,L=125,q=Math.min(1,1/Math.max(1,Math.abs(k)))*L;
  const iper=s=>pl(serie(41,i=>{const u=(i-20)/20*1.55;return[X+45*Math.sinh(u),Y-s*45*Math.cosh(u)]}).filter(p=>p[1]>15&&p[1]<275),'mute',1.5,'stroke-dasharray="4 4"');
  return ln(X-L,Y+L,X+L,Y-L,'red',2)+ln(X-L,Y-L,X+L,Y+L,'red',2)+ar(X,Y+L,X,Y-L-8,'ink',2)+ar(X-L-20,Y,X+L+20,Y,'ink',2)+tx(X+8,20,'ct')+tx(X+L+22,Y+18,'x')+iper(1)
  +ar(X-k*q,Y+q,X+k*q,Y-q,'blue',3)+ar(X-q,Y+k*q,X+q,Y-k*q,'blue',3)+(Math.abs(k)>.02?tx(X+k*q+(k>0?6:-22),Y-q+4,'ct′','blue')+tx(X+q+6,Y-k*q+(k>0?-4:16),'x′','blue'):'')+tx(12,24,'γ = '+it(1/Math.sqrt(1-k*k)),'ink')+tx(390,190,'tratteggio: Δs² = −1','mute','end',13)}},
somma:{cap:'Un indice ripetuto, uno in alto e uno in basso, chiede di sommare i quattro prodotti.',anima:1,dis(t){
  const A=[2,1,-1,3],B=[1,4,2,1],n=Math.floor(t/1.1)%6;let s=0,o='';
  for(let i=0;i<4;i++){const y=48+i*46,on=i===n,x=n>i||n>3;o+=re(60,y,54,36,on?'red':'line')+tx(87,y+24,it(A[i],0),'ink','middle',17)+re(160,y,54,36,on?'red':'line')+tx(187,y+24,it(B[i],0),'ink','middle',17)+tx(137,y+23,'·','ink','middle',18);if(on||x){s+=A[i]*B[i];o+=tx(262,y+24,it(A[i]*B[i],0),on?'red':'ink','middle',17)}o+=tx(30,y+23,'μ='+i,'mute','middle',13)}
  return tx(87,34,'A con μ basso','blue','middle',13)+tx(187,34,'B con μ alto','blue','middle',13)+o+tx(262,256,'somma: '+it(s,0),'red','middle',17)}},
unita:{cap:'La stessa freccia e la stessa pendenza, misurate con unità diverse.',par:['Unità più piccola di',1,5,1,2,k=>k+' volte'],dis(t,k){
  let o='';const u=240/3/k;for(let i=0;i<=3*k;i++)o+=ln(70+i*u,130,70+i*u,i%k?138:144,'mute',1.5);
  return ar(70,110,310,110,'red',4)+ln(70,130,310,130,'ink',2)+o+tx(200,40,'Spostamento V = '+3*k+' unità','red','middle',16)+tx(200,66,'freccia sempre lunga uguale','mute','middle',13)
  +`<path d="M70 215 L310 215 L310 165 Z" fill="var(--blue)" fill-opacity=".2" stroke="var(--blue)" stroke-width="2"/>`+tx(200,238,'Pendenza W = '+it(6/k)+' per unità','blue','middle',16)+tx(200,264,'W · V = '+it(6/k*3*k,0)+', sempre','ink','middle',16)}},
settore:{cap:'Lo stesso Δφ vale una lunghezza diversa a ogni r: la metrica è la regola che lo dice.',par:['r',1,5,.25,3,k=>it(k)],dis(t,k){
  const X=50,Y=245,s=58,a=.7,b=.25;const P=(r,f)=>[X+r*s*Math.cos(f),Y-r*s*Math.sin(f)];
  const arc=(r,c,w)=>pl(serie(21,i=>P(r,b+a*i/20)),c,w);
  return serie(5,i=>arc(i+1,'line',2)).join('')+ln(X,Y,...P(5.6,b),'mute',1.5)+ln(X,Y,...P(5.6,a+b),'mute',1.5)+arc(k,'red',5)+tx(X+42,Y-22,'Δφ = 0,7','mute','start',13)+tx(14,28,'g<tspan dy="4" font-size="11">φφ</tspan><tspan dy="-4"> = r² = '+it(k*k)+'</tspan>','ink','start',16)+tx(14,52,'r Δφ = '+it(k*a),'red','start',16)}},
assi:{cap:'La freccia non cambia. Ruotando gli assi cambiano le componenti, non la lunghezza.',par:['Angolo degli assi',0,90,5,25,k=>k+'°'],dis(t,k){
  const X=170,Y=175,a=k*PI/180,V=[110,75],e=[Math.cos(a),Math.sin(a)],f=[-e[1],e[0]],c=V[0]*e[0]+V[1]*e[1],d=V[0]*f[0]+V[1]*f[1],Q=(v,s)=>[X+v[0]*s,Y-v[1]*s];
  return ar(...Q(e,-60),...Q(e,140),'blue',2)+ar(...Q(f,-60),...Q(f,140),'blue',2)+ln(X+V[0],Y-V[1],...Q(e,c),'mute',1.5,'stroke-dasharray="4 4"')+ln(X+V[0],Y-V[1],...Q(f,d),'mute',1.5,'stroke-dasharray="4 4"')+ar(X,Y,X+V[0],Y-V[1],'red',4)+tx(12,254,`V′ = (${it(c/25)}; ${it(d/25)})`,'blue','start',16)+tx(388,254,'|V|² = '+it((c*c+d*d)/625),'red','end',16)}},
triangolo:{cap:'E² = (pc)² + (mc²)²: il cateto verticale non cambia mai, quello orizzontale cresce con la velocità.',par:['v/c',0,.95,.05,.6,k=>it(k)],dis(t,k){
  const g=1/Math.sqrt(1-k*k),s=85,p=g*k*s,X=50,Y=215;
  return po([[X,Y],[X+p,Y],[X,Y-s]],'blue')+ln(X,Y,X,Y-s,'blue',4)+ln(X,Y-s,X+p,Y,'red',4)+tx(X-8,Y-s/2,'mc²','blue','end')+tx(X+Math.max(p/2,20),Y+22,'pc = '+it(g*k)+' mc²','ink','middle')+tx(X+p/2+16,Y-s/2-14,'E = '+it(g)+' mc²','red','start',16)}},
matrice:{cap:'La matrice con 1 sulla diagonale e k fuori trasforma il quadrato. Le colonne sono le nuove basi.',par:['k',-1,1,.05,.4,k=>it(k)],dis(t,k){
  const X=170,Y=165,s=72,P=(x,y)=>[X+(x+k*y)*s,Y-(k*x+y)*s];
  const g=serie(7,i=>ln(...P(i-3,-3),...P(i-3,3),'line',1.5)+ln(...P(-3,i-3),...P(3,i-3),'line',1.5)).join('');
  return `<clipPath id="cm"><rect width="400" height="232"/></clipPath><g clip-path="url(#cm)">`+g+po([P(0,0),P(1,0),P(1,1),P(0,1)],'blue',.25)+ar(...P(0,0),...P(1,0),'red',4)+ar(...P(0,0),...P(0,1),'blue',4)+`</g>`+tx(12,262,`colonne: (1; ${it(k)}) e (${it(k)}; 1)`,'ink')+tx(388,262,'determinante = '+it(1-k*k),'ink','end')}},
gradiente:{cap:'Curve di livello. La freccia rossa è il gradiente: sempre perpendicolare alle curve, più lunga dove si infittiscono.',anima:1,dis(t){
  const X=200,Y=140,el=r=>`<ellipse cx="${X}" cy="${Y}" rx="${_n(r*1.5)}" ry="${_n(r)}" fill="none" stroke="var(--blue)" stroke-width="1.5"/>`;
  const a=t*.5,r=62+16*Math.sin(t*.8),x=1.5*r*Math.cos(a),y=r*Math.sin(a),gx=-x/2.25,gy=-y;
  return [22,40,58,76,94,112].map(el).join('')+tx(X,Y+5,'cima','mute','middle',13)+ar(X+x,Y+y,X+x+gx*.75,Y+y+gy*.75,'red',4)+ci(X+x,Y+y,6,'ink')}},
divergenza:{cap:'Un fluido attraversa il cerchio. Sposta il cursore da pozzo a sorgente e confronta entrate e uscite.',par:['Divergenza',-1,1,.1,.5,k=>k>0?'sorgente, '+it(k,1):k<0?'pozzo, '+it(k,1):'nulla'],anima:1,dis(t,k){
  const s=k*.5,u=22,D=2.4;const o=serie(130,i=>{const a=(i*.618034)%1,b=(i*.414214)%1,ph=((t+i*.377)%D),e=Math.exp(s*(ph-D/2)),m=Math.abs(s)<1e-3?ph-D/2:(e-1)/s;const x=(a-.5)*420*e+u*m,y=(b-.5)*300*e;return ci(200+x,130+y,3,'blue',1,0,`opacity="${(Math.sin(ph/D*PI)).toFixed(2)}"`)}).join('');
  return o+ci(200,130,58,'red',0,3)+'<rect y="246" width="400" height="34" fill="var(--panel)"/>'+tx(200,268,k>0?'Esce più di quanto entra':k<0?'Entra più di quanto esce':'Entra quanto esce','red','middle',16)}},
rotore:{cap:'Il flusso è dritto, ma la velocità cambia con l’altezza. La girandola sente la differenza.',par:['Differenza di velocità',-1,1,.1,.6,k=>it(k,1)],anima:1,dis(t,k){
  const v=y=>45-k*(y-130)*.5;const o=serie(9,r=>{const y=26+r*26;return serie(7,i=>{const x=((i*66+t*v(y))%462+462)%462-30;return ci(x,y,3,'blue')}).join('')+(r%2?'':ar(6,y,6+Math.max(-1,v(y))*.6+4,y,'mute',1.5))}).join('');
  const w=t*k*.9;return o+[0,1,2,3].map(i=>{const a=w+i*PI/2;return ln(200,130,200+48*Math.cos(a),130+48*Math.sin(a),i?'ink':'red',5)}).join('')+ci(200,130,6,'ink')+tx(200,272,Math.abs(k)<.05?'Rotore nullo: non gira':k>0?'Più veloce in alto: gira in senso orario':'Più veloce in basso: gira in senso antiorario','red','middle',15)}},
flusso:{cap:'Campo attorno a una massa. Cambia il raggio della sfera: il campo cala, l’area cresce, il flusso resta uguale.',par:['r',1,3,.1,1.6,k=>it(k,1)],dis(t,k){
  const X=140,Y=140;return serie(12,i=>{const a=i*PI/6+.26;return serie(3,j=>{const r=52+j*38,L=5200/r/r*8+4;return ar(X+Math.cos(a)*(r+Math.min(L,22)),Y+Math.sin(a)*(r+Math.min(L,22)),X+Math.cos(a)*r,Y+Math.sin(a)*r,'blue',2)}).join('')}).join('')+ci(X,Y,18,'ink')+ci(X,Y,40*k,'red',0,3)+tx(292,96,'campo','mute')+tx(292,116,it(1/k/k)+' GM')+tx(292,146,'area','mute')+tx(292,166,it(k*k)+' · 4π')+tx(292,196,'flusso','mute')+tx(292,216,'4πGM','red','start',17)}},
ascensore:{cap:'Un raggio di luce attraversa la cabina di un razzo che accelera. A sinistra da fuori, a destra da dentro.',par:['Accelerazione',0,1,.1,.7,k=>it(k,1)],anima:1,dis(t,k){
  const T=(t%3)/2.4,f=Math.min(1,T),d=70*k*f*f,W=130,x=f*W;
  return tx(95,24,'da fuori','mute','middle')+tx(300,24,'da dentro','mute','middle')+re(30,110-d,W,120,'blue')+ln(30,140,30+x,140,'red',3)+ci(30+x,140,6,'red')+(k?`<polygon points="${70},${_n(232-d)} ${120},${_n(232-d)} 95,${_n(252-d+6*Math.sin(t*30))}" fill="var(--red)" fill-opacity=".5"/>`:'')
  +re(235,110,W,120,'blue')+pl(serie(21,i=>{const g=i/20*f;return[235+g*W,140+70*k*g*g]}),'red',3)+ci(235+x,140+d,6,'red')+tx(200,272,k?'Da dentro il raggio cade':'Senza accelerazione il raggio è dritto','ink','middle',15)}},
sfera:{cap:'Due viaggiatori partono paralleli dall’equatore, vanno sempre dritti e si incontrano al polo.',anima:1,dis(t){
  const f=Math.min(1,(t%5)/4),X=200,Y=145,r=118,P=(la,lo)=>{const x=Math.cos(la)*Math.sin(lo),y=Math.sin(la),z=Math.cos(la)*Math.cos(lo),b=.45;return[X+r*x,Y-r*(y*Math.cos(b)-z*Math.sin(b))]};
  const mer=(lo,c,w,m=1)=>pl(serie(25,i=>P(i/24*PI/2*m,lo)),c,w);const la=f*PI/2,A=P(la,-.55),B=P(la,.55);
  return ci(X,Y,r,'panel')+ci(X,Y,r,'mute',0,2)+pl(serie(41,i=>P(0,-PI/2+i/40*PI)),'mute',2)+[-1.2,0,1.2].map(l=>mer(l,'line',1.5)).join('')+mer(-.55,'red',3,Math.max(.01,f))+mer(.55,'blue',3,Math.max(.01,f))+ln(...A,...B,'ink',1.5,'stroke-dasharray="4 4"')+ci(...A,7,'red')+ci(...B,7,'blue')+tx(12,24,'distanza','mute')+tx(12,44,it(Math.cos(la)*100,0)+' %')}},
polari:{cap:'Il punto va dritto a velocità costante. Le basi delle coordinate polari ruotano lungo il cammino.',anima:1,dis(t){
  const X=200,Y=215,f=(t%6)/6,x=-160+320*f,y=105,r=Math.hypot(x,y),e=[x/r,y/r];
  return [50,95,140,185].map(R=>pl(serie(41,i=>[X+R*Math.cos(i/40*PI),Y-R*Math.sin(i/40*PI)]),'line',1.5)).join('')+ln(20,Y-y,380,Y-y,'mute',1.5,'stroke-dasharray="4 4"')+ln(X,Y,X+x,Y-y,'mute',1.5)+ci(X,Y,4,'ink')+ar(X+x,Y-y,X+x+45*e[0],Y-y-45*e[1],'blue',3)+ar(X+x,Y-y,X+x-45*e[1],Y-y-45*e[0],'blue',3)+ar(X+x,Y-y,X+x+55,Y-y,'red',4)+ci(X+x,Y-y,5,'ink')+tx(12,248,'velocità (rosso): costante','red')+tx(12,270,`componente radiale ${it(e[0])}, tangenziale ${it(-e[1])}`,'blue')}},
trasporto:{cap:'La freccia è trasportata parallelamente a sé stessa attorno a un ottavo di sfera.',anima:1,dis(t){
  const X=200,Y=150,r=120,b=.5,rot=.785;const pr=v=>{const c=Math.cos(rot),s=Math.sin(rot),x=v[0]*s*-1+v[1]*c,z=v[0]*c+v[1]*s,y=v[2];return[X+r*x,Y-r*(y*Math.cos(b)-z*Math.sin(b))]};
  const u=(t%9)/2.6,g=Math.min(2,Math.floor(u)),f=u>=3?1:u-g,a=f*PI/2,C=Math.cos(a),S=Math.sin(a);
  const pos=[[S,0,C],[C,S,0],[0,C,S]][g],v=[[C,0,-S],[0,0,-1],[0,S,-C]][g];
  const lati=[i=>[Math.sin(i),0,Math.cos(i)],i=>[Math.cos(i),Math.sin(i),0],i=>[0,Math.cos(i),Math.sin(i)]].map(h=>pl(serie(21,i=>pr(h(i/20*PI/2))),'blue',2.5)).join('');
  const p=pr(pos),q=pr(pos.map((x,i)=>x+v[i]*.42)),p0=pr([0,0,1]),q0=pr([.42,0,1]);
  return ci(X,Y,r,'panel')+ci(X,Y,r,'mute',0,2)+lati+ar(...p0,...q0,'mute',2)+ar(...p,...q,'red',4)+ci(...p,6,'ink')+tx(12,24,['Dal polo all’equatore','Lungo l’equatore','Ritorno al polo'][g],'ink')+(u>=3?tx(12,46,'Ruotata di 90°','red','start',16):'')}},
maree:{cap:'Una nuvola di polvere in caduta libera verso un pianeta: si allunga in verticale e si stringe ai lati.',anima:1,dis(t){
  const f=Math.min(1,(t%5)/4),y0=60+f*105,d=1+f*f*.9,w=1/Math.sqrt(d);
  return ci(200,560,330,'blue')+serie(24,i=>{const a=i/24*2*PI;return ci(200+34*w*Math.cos(a),y0+34*d*Math.sin(a),3.5,'red')}).join('')+ln(200-34,40,200,230,'line',1.5)+ln(200+34,40,200,230,'line',1.5)+tx(12,28,'altezza × '+it(d),'ink')+tx(12,50,'larghezza × '+it(w),'ink')+tx(12,72,'volume × '+it(d*w*w),'red')}},
fluido:{cap:'La stessa scatola di particelle vista da chi le passa accanto a velocità v.',par:['v/c',0,.9,.05,.5,k=>it(k)],anima:1,dis(t,k){
  const g=1/Math.sqrt(1-k*k),W=190/g,X=200-W/2;return re(X,50,W,120,'blue')+serie(28,i=>{const tr=x=>{x=((x%2)+2)%2;return x<1?x:2-x};return ci(X+6+tr(i*.618+t*.12*((i%5)-2))*(W-12),56+tr(i*.414+t*.12*((i%3)+.5))*108,4,'red')}).join('')+tx(200,30,'larghezza ÷ '+it(g),'mute','middle')+tx(200,204,'energia di ogni particella × '+it(g),'ink','middle')+tx(200,238,'densità di energia × γ² = '+it(g*g),'red','middle',17)}},
pozzo:{cap:'Due orologi: uno lontanissimo e uno fermo a distanza r da una massa compatta.',par:['r / rₛ',1.02,6,.02,1.6,k=>it(k)],anima:1,dis(t,k){
  const s=Math.sqrt(1-1/k),X=60+Math.min(1,(k-1)/5)*170;return ci(30,215,28,'ink')+tx(30,264,'orizzonte','mute','middle',13)+ln(58,215,390,215,'mute',1.5)+ln(X,215,X,150,'line',2)+orol(X,115,34,t*.25*s,'red')+orol(340,115,34,t*.25,'blue')+ln(340,215,340,150,'line',2)+tx(340,64,'lontano','blue','middle')+tx(X,64,'in r','red','middle')+tx(388,254,'ritmo: '+it(s,3),'red','end',17)}},
orbita:{cap:'Orbita con il termine di Einstein, molto ingrandito: l’ellisse non si chiude e il perielio avanza.',par:['Correzione',0,.1,.01,.04,k=>k?it(k*360,0)+'° a giro':'Newton'],anima:1,dis(t,k){
  const X=200,Y=140,e=.55,p=72,q=1-k,A=f=>{const r=p/(1+e*Math.cos(f*q));return[X+r*Math.cos(f),Y-r*Math.sin(f)]},F=(t*1.6)%(2*PI*9),n=Math.min(600,Math.ceil(F*12)+1);
  return pl(serie(n,i=>A(i/12)).concat([A(F)]),'blue',1.5)+ci(X,Y,10,'red')+ci(...A(F),6,'ink')}},
onde:{cap:'Un anello di particelle libere investito da un’onda che esce dallo schermo: polarizzazioni + e ×.',par:['Ampiezza h (esagerata)',0,.8,.05,.5,k=>it(k)],anima:1,dis(t,k){
  const h=k*Math.cos(t*2.2)/2,an=(X,m)=>ci(X,130,62,'line',0,1.5)+serie(20,i=>{const a=i/20*2*PI,x=Math.cos(a),y=Math.sin(a);return ci(X+62*(m?x+h*y:x*(1+h)),130-62*(m?y+h*x:y*(1-h)),5,'red')}).join('');
  return an(105,0)+an(295,1)+tx(105,250,'+','ink','middle',22)+tx(295,250,'×','ink','middle',22)}}
};
// figura associata a ogni concetto
const FIG={galilei:'nave',luce:'treno',gamma:'orologio',matrici:'matrice',lorentz:'mink',intervallo:'mink',indici:'somma',derivate:'gradiente',covettori:'unita',metrica:'settore',tensori:'assi',impulso:'triangolo',equivalenza:'ascensore',curvo:'sfera',christoffel:'polari',geodetiche:'polari',divergenza:'divergenza',laplaciano:'flusso',newton:'pozzo',rotore:'rotore',riemann:'trasporto',ricci:'maree',energia:'fluido',einstein:'maree',schwarzschild:'pozzo',verifiche:'orbita',onde:'onde'};
