// Contenuti del quaderno. Ogni passo: formule tra $...$ (in linea) o $$...$$ (a capo).
// Per aggiungere una voce: copia un oggetto {id,nome,f,passi} nella sezione giusta.
const R=String.raw;
const LIMITI=[
 {id:'seno',nome:'Seno su x',f:R`\lim_{x\to0}\frac{\sin x}{x}=1`,passi:[
  R`La funzione $\frac{\sin x}{x}$ è pari, quindi basta studiare $x\to0^+$ con $0<x<\frac{\pi}{2}$.`,
  R`Nel cerchio unitario (figura in alto) confrontiamo tre aree: il triangolo interno, il settore circolare e il triangolo con la tangente: $$\frac{\sin x}{2}<\frac{x}{2}<\frac{\tan x}{2}$$`,
  R`Moltiplichiamo per $\frac{2}{\sin x}>0$: $$1<\frac{x}{\sin x}<\frac{1}{\cos x}$$`,
  R`Passiamo ai reciproci (i versi si invertono): $$\cos x<\frac{\sin x}{x}<1$$`,
  R`Per $x\to0$ si ha $\cos x\to1$. Per il teorema del confronto (dei carabinieri): $$\lim_{x\to0}\frac{\sin x}{x}=1 \quad\blacksquare$$`]},
 {id:'coseno',nome:'Uno meno coseno',f:R`\lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12`,passi:[
  R`Moltiplichiamo numeratore e denominatore per $1+\cos x$: $$\frac{1-\cos x}{x^2}=\frac{1-\cos^2 x}{x^2(1+\cos x)}$$`,
  R`Usiamo $1-\cos^2x=\sin^2x$: $$=\left(\frac{\sin x}{x}\right)^2\cdot\frac{1}{1+\cos x}$$`,
  R`Il primo fattore tende a $1^2=1$ (limite del seno), il secondo a $\frac{1}{1+1}=\frac12$.`,
  R`Quindi $$\lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12\quad\blacksquare$$`]},
 {id:'tangente',nome:'Tangente su x',f:R`\lim_{x\to0}\frac{\tan x}{x}=1`,passi:[
  R`Scriviamo la tangente come rapporto: $$\frac{\tan x}{x}=\frac{\sin x}{x}\cdot\frac{1}{\cos x}$$`,
  R`Il primo fattore tende a $1$, il secondo a $\frac{1}{\cos 0}=1$.`,
  R`Il prodotto dei limiti dà $$\lim_{x\to0}\frac{\tan x}{x}=1\quad\blacksquare$$`]},
 {id:'arcoseno',nome:'Arcoseno su x',f:R`\lim_{x\to0}\frac{\arcsin x}{x}=1`,passi:[
  R`Poniamo $t=\arcsin x$, cioè $x=\sin t$. Per $x\to0$ anche $t\to0$ (l'arcoseno è continuo).`,
  R`Il limite diventa $$\lim_{t\to0}\frac{t}{\sin t}$$`,
  R`È il reciproco del limite del seno, quindi vale $\frac11=1\quad\blacksquare$`]},
 {id:'arcotangente',nome:'Arcotangente su x',f:R`\lim_{x\to0}\frac{\arctan x}{x}=1`,passi:[
  R`Poniamo $t=\arctan x$, cioè $x=\tan t$, con $t\to0$.`,
  R`Il limite diventa $$\lim_{t\to0}\frac{t}{\tan t}$$`,
  R`È il reciproco del limite della tangente, quindi vale $1\quad\blacksquare$`]},
 {id:'nepero',nome:'Il numero di Nepero',f:R`\lim_{x\to+\infty}\left(1+\frac1x\right)^x=e`,passi:[
  R`Partiamo dalla definizione di $e$ come limite della successione: $$e=\lim_{n\to\infty}\left(1+\frac1n\right)^n$$`,
  R`Per $x\ge1$ sia $n=\lfloor x\rfloor$, così $n\le x<n+1$. Allora $$\frac{1}{n+1}<\frac1x\le\frac1n$$`,
  R`Poiché la base è maggiore di 1 e la potenza cresce con l'esponente: $$\left(1+\frac{1}{n+1}\right)^{n}\le\left(1+\frac1x\right)^x\le\left(1+\frac1n\right)^{n+1}$$`,
  R`A sinistra: $\left(1+\frac{1}{n+1}\right)^{n+1}\Big/\left(1+\frac{1}{n+1}\right)\to\frac{e}{1}=e$. A destra: $\left(1+\frac1n\right)^n\cdot\left(1+\frac1n\right)\to e\cdot1=e$.`,
  R`Per il teorema del confronto il limite vale $e\quad\blacksquare$. Per $x\to-\infty$ si pone $x=-y$ e si ritrova lo stesso valore.`]},
 {id:'logaritmo',nome:'Logaritmo',f:R`\lim_{x\to0}\frac{\ln(1+x)}{x}=1`,passi:[
  R`Per le proprietà del logaritmo: $$\frac{\ln(1+x)}{x}=\ln\left[(1+x)^{1/x}\right]$$`,
  R`Poniamo $t=\frac1x$: per $x\to0^\pm$ si ha $t\to\pm\infty$ e $(1+x)^{1/x}=\left(1+\frac1t\right)^t\to e$.`,
  R`Il logaritmo è continuo, quindi possiamo portare il limite dentro: $$\lim_{x\to0}\frac{\ln(1+x)}{x}=\ln e=1\quad\blacksquare$$`]},
 {id:'esponenziale',nome:'Esponenziale',f:R`\lim_{x\to0}\frac{e^x-1}{x}=1`,passi:[
  R`Poniamo $t=e^x-1$, quindi $x=\ln(1+t)$. Per $x\to0$ anche $t\to0$.`,
  R`Il limite diventa $$\lim_{t\to0}\frac{t}{\ln(1+t)}$$`,
  R`È il reciproco del limite del logaritmo, quindi vale $1\quad\blacksquare$`]},
 {id:'esponenziale-a',nome:'Esponenziale in base a',f:R`\lim_{x\to0}\frac{a^x-1}{x}=\ln a`,passi:[
  R`Con $a>0$ scriviamo $a^x=e^{x\ln a}$. Se $a=1$ il limite è $0=\ln1$; altrimenti $\ln a\ne0$.`,
  R`Moltiplichiamo e dividiamo per $\ln a$: $$\frac{a^x-1}{x}=\frac{e^{x\ln a}-1}{x\ln a}\cdot\ln a$$`,
  R`Con $t=x\ln a\to0$ il primo fattore è il limite dell'esponenziale e tende a $1$.`,
  R`Quindi il limite vale $\ln a\quad\blacksquare$`]},
 {id:'potenza',nome:'Potenza',f:R`\lim_{x\to0}\frac{(1+x)^\alpha-1}{x}=\alpha`,passi:[
  R`Scriviamo $(1+x)^\alpha=e^{\alpha\ln(1+x)}$. Per $\alpha=0$ il limite è $0$; supponiamo $\alpha\ne0$.`,
  R`Moltiplichiamo e dividiamo per $\alpha\ln(1+x)$: $$\frac{e^{\alpha\ln(1+x)}-1}{\alpha\ln(1+x)}\cdot\frac{\alpha\ln(1+x)}{x}$$`,
  R`Il primo fattore tende a $1$ (limite dell'esponenziale, con $t=\alpha\ln(1+x)\to0$). Il secondo tende a $\alpha\cdot1$ (limite del logaritmo).`,
  R`Quindi il limite vale $\alpha\quad\blacksquare$`]},
 {id:'seno-iperbolico',nome:'Seno iperbolico',f:R`\lim_{x\to0}\frac{\sinh x}{x}=1`,passi:[
  R`Per definizione $\sinh x=\frac{e^x-e^{-x}}{2}$. Sommiamo e sottraiamo $1$ al numeratore: $$\frac{\sinh x}{x}=\frac12\left[\frac{e^x-1}{x}+\frac{e^{-x}-1}{-x}\right]$$`,
  R`Entrambe le frazioni sono il limite dell'esponenziale (la seconda con $t=-x$) e tendono a $1$.`,
  R`Quindi il limite vale $\frac12(1+1)=1\quad\blacksquare$`]},
 {id:'log-potenza',nome:'Logaritmo contro potenza',f:R`\lim_{x\to+\infty}\frac{\ln x}{x^a}=0\quad(a>0)`,passi:[
  R`Usiamo la disuguaglianza $\ln t<t$, valida per ogni $t>0$.`,
  R`Applichiamola a $t=x^{a/2}$: $$\ln x=\frac2a\ln x^{a/2}<\frac2a\,x^{a/2}$$`,
  R`Per $x>1$ dividiamo per $x^a$: $$0<\frac{\ln x}{x^a}<\frac2a\,x^{-a/2}$$`,
  R`Il termine a destra tende a $0$, quindi per confronto il limite è $0\quad\blacksquare$. Il logaritmo cresce più lentamente di qualsiasi potenza.`]},
 {id:'radice-n',nome:'Radice n-esima di n',f:R`\lim_{n\to\infty}\sqrt[n]{n}=1`,passi:[
  R`Scriviamo $\sqrt[n]{n}=n^{1/n}=e^{\frac{\ln n}{n}}$.`,
  R`Per il limite "logaritmo contro potenza" con $a=1$ abbiamo $\frac{\ln n}{n}\to0$.`,
  R`L'esponenziale è continuo, quindi $\sqrt[n]{n}\to e^0=1\quad\blacksquare$`]},
 {id:'x-alla-x',nome:'x alla x',f:R`\lim_{x\to0^+}x^x=1`,passi:[
  R`Scriviamo $x^x=e^{x\ln x}$.`,
  R`Con $t=\frac1x\to+\infty$: $$x\ln x=-\frac{\ln t}{t}\to0$$ per il limite "logaritmo contro potenza".`,
  R`Quindi $x^x\to e^0=1\quad\blacksquare$`]}
];

const SERIE=[
 {id:'necessaria',nome:'Condizione necessaria',f:R`\sum a_n \text{ converge}\;\Rightarrow\;a_n\to0`,passi:[
  R`Sia $S_n=a_1+\dots+a_n$ e supponiamo $S_n\to S$ finito.`,
  R`Ogni termine è la differenza di due somme parziali: $$a_n=S_n-S_{n-1}$$`,
  R`Entrambe tendono a $S$, quindi $a_n\to S-S=0\quad\blacksquare$. Il viceversa è falso: la serie armonica ha $\frac1n\to0$ ma diverge.`]},
 {id:'geometrica',nome:'Serie geometrica',f:R`\sum_{n=0}^{\infty}q^n=\frac{1}{1-q}\quad(|q|<1)`,passi:[
  R`Sia $S_N=1+q+\dots+q^N$. Moltiplichiamo per $q$: $$qS_N=q+q^2+\dots+q^{N+1}$$`,
  R`Sottraendo, quasi tutto si cancella: $(1-q)S_N=1-q^{N+1}$, quindi per $q\ne1$ $$S_N=\frac{1-q^{N+1}}{1-q}$$`,
  R`Se $|q|<1$ allora $q^{N+1}\to0$ e $S_N\to\frac{1}{1-q}\quad\blacksquare$`,
  R`Se $|q|\ge1$ il termine $q^n$ non tende a $0$, quindi la serie non converge (condizione necessaria).`]},
 {id:'mengoli',nome:'Serie di Mengoli',f:R`\sum_{n=1}^{\infty}\frac{1}{n(n+1)}=1`,passi:[
  R`Scomponiamo in fratti semplici: $$\frac{1}{n(n+1)}=\frac1n-\frac{1}{n+1}$$`,
  R`La somma parziale è telescopica: $$S_N=\left(1-\tfrac12\right)+\left(\tfrac12-\tfrac13\right)+\dots+\left(\tfrac1N-\tfrac{1}{N+1}\right)=1-\frac{1}{N+1}$$`,
  R`Per $N\to\infty$ si ottiene $S_N\to1\quad\blacksquare$`]},
 {id:'armonica',nome:'Serie armonica',f:R`\sum_{n=1}^{\infty}\frac1n=+\infty`,passi:[
  R`Raggruppiamo i termini in blocchi che finiscono in una potenza di 2 (idea di Oresme): $$1+\tfrac12+\left(\tfrac13+\tfrac14\right)+\left(\tfrac15+\dots+\tfrac18\right)+\dots$$`,
  R`Ogni blocco da $\frac{1}{2^{k-1}+1}$ a $\frac{1}{2^k}$ ha $2^{k-1}$ termini, ognuno almeno $\frac{1}{2^k}$, quindi vale almeno $\frac12$.`,
  R`Dopo $k$ blocchi: $$S_{2^k}\ge1+\frac k2$$`,
  R`Le somme parziali crescono e superano ogni numero, quindi la serie diverge a $+\infty\quad\blacksquare$`]},
 {id:'armonica-generalizzata',nome:'Armonica generalizzata',f:R`\sum_{n=1}^{\infty}\frac{1}{n^p}<\infty\iff p>1`,passi:[
  R`Per $p\le0$ il termine non tende a $0$: diverge. Per $p>0$ la funzione $f(x)=x^{-p}$ è positiva e decrescente, quindi vale il criterio dell'integrale.`,
  R`Calcoliamo l'integrale improprio. Per $p\ne1$: $$\int_1^{M}x^{-p}\,dx=\frac{M^{1-p}-1}{1-p}$$ che ha limite finito $\frac{1}{p-1}$ se e solo se $p>1$.`,
  R`Per $p=1$: $\int_1^M\frac{dx}{x}=\ln M\to\infty$.`,
  R`Quindi la serie converge esattamente quando $p>1\quad\blacksquare$`]},
 {id:'criterio-integrale',nome:'Criterio dell\'integrale',f:R`\sum f(n)<\infty\iff\int_1^{\infty}f(x)\,dx<\infty`,passi:[
  R`Ipotesi: $f$ è positiva e decrescente su $[1,\infty)$.`,
  R`Su ogni intervallo $[k,k+1]$ la funzione sta tra i valori agli estremi: $$f(k+1)\le\int_k^{k+1}f(x)\,dx\le f(k)$$`,
  R`Sommando per $k=1,\dots,N-1$: $$\sum_{n=2}^{N}f(n)\le\int_1^{N}f(x)\,dx\le\sum_{n=1}^{N-1}f(n)$$`,
  R`Le somme parziali e l'integrale sono crescenti: se uno è limitato lo è anche l'altro. Quindi convergono o divergono insieme $\quad\blacksquare$`]},
 {id:'confronto',nome:'Criterio del confronto',f:R`0\le a_n\le b_n,\;\sum b_n<\infty\;\Rightarrow\;\sum a_n<\infty`,passi:[
  R`Le somme parziali $A_N=\sum_{n\le N}a_n$ sono crescenti perché $a_n\ge0$.`,
  R`Sono anche limitate: $$A_N\le\sum_{n\le N}b_n\le\sum_{n=1}^{\infty}b_n$$`,
  R`Una successione crescente e limitata converge, quindi $\sum a_n$ converge $\quad\blacksquare$`,
  R`Versione asintotica: se $\frac{a_n}{b_n}\to L\in(0,\infty)$, da un certo punto $\frac L2 b_n\le a_n\le 2Lb_n$ e le due serie hanno lo stesso carattere.`]},
 {id:'rapporto',nome:'Criterio del rapporto',f:R`\frac{a_{n+1}}{a_n}\to L<1\;\Rightarrow\;\sum a_n<\infty`,passi:[
  R`Ipotesi: $a_n>0$. Scegliamo $q$ con $L<q<1$.`,
  R`Da un certo indice $N$ in poi vale $a_{n+1}\le q\,a_n$. Iterando: $$a_n\le a_N\,q^{\,n-N}$$`,
  R`La serie è dominata da una serie geometrica di ragione $q<1$, quindi converge per confronto $\quad\blacksquare$`,
  R`Se invece $L>1$ i termini da un certo punto crescono, non tendono a $0$ e la serie diverge. Se $L=1$ il criterio non decide.`]},
 {id:'radice',nome:'Criterio della radice',f:R`\sqrt[n]{a_n}\to L<1\;\Rightarrow\;\sum a_n<\infty`,passi:[
  R`Ipotesi: $a_n\ge0$. Scegliamo $q$ con $L<q<1$.`,
  R`Da un certo punto $\sqrt[n]{a_n}\le q$, cioè $a_n\le q^n$.`,
  R`Per confronto con la serie geometrica la serie converge $\quad\blacksquare$`,
  R`Se $L>1$, da un certo punto $a_n\ge1$: i termini non tendono a $0$ e la serie diverge.`]},
 {id:'leibniz-criterio',nome:'Criterio di Leibniz',f:R`a_n\downarrow0\;\Rightarrow\;\sum_{n=0}^{\infty}(-1)^n a_n \text{ converge}`,passi:[
  R`Le somme parziali di indice pari decrescono: $$S_{2N+2}=S_{2N}-(a_{2N+1}-a_{2N+2})\le S_{2N}$$`,
  R`Quelle di indice dispari crescono: $$S_{2N+3}=S_{2N+1}+(a_{2N+2}-a_{2N+3})\ge S_{2N+1}$$`,
  R`Inoltre $S_{2N+1}=S_{2N}-a_{2N+1}\le S_{2N}$, quindi $S_1\le S_{2N+1}\le S_{2N}\le S_0$: entrambe sono monotone e limitate, quindi convergono.`,
  R`La loro differenza è $a_{2N+1}\to0$, quindi hanno lo stesso limite e la serie converge $\quad\blacksquare$. In più l'errore commesso fermandosi a $S_N$ è al massimo $a_{N+1}$.`]},
 {id:'esponenziale-serie',nome:'Serie esponenziale',f:R`e^x=\sum_{n=0}^{\infty}\frac{x^n}{n!}`,passi:[
  R`Sviluppiamo $e^x$ con Taylor in $0$, con resto di Lagrange: $$e^x=\sum_{n=0}^{N}\frac{x^n}{n!}+\frac{e^{\xi}}{(N+1)!}x^{N+1}$$ per qualche $\xi$ tra $0$ e $x$.`,
  R`Il resto si stima così: $$|R_N|\le e^{|x|}\frac{|x|^{N+1}}{(N+1)!}$$`,
  R`Il fattoriale cresce più di ogni potenza: $\frac{|x|^{N+1}}{(N+1)!}\to0$ (è il termine di una serie che converge per il criterio del rapporto).`,
  R`Quindi il resto tende a $0$ e la serie vale $e^x$ per ogni $x$ reale $\quad\blacksquare$. Con $x=1$: $e=\sum\frac{1}{n!}$.`]},
 {id:'ln2',nome:'Serie armonica a segni alterni',f:R`\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{n}=\ln2`,passi:[
  R`Dalla somma geometrica finita, per $t\ge0$: $$\frac{1}{1+t}=\sum_{k=0}^{N-1}(-t)^k+\frac{(-t)^N}{1+t}$$`,
  R`Integriamo da $0$ a $1$: $$\ln2=\sum_{k=1}^{N}\frac{(-1)^{k+1}}{k}+(-1)^N\int_0^1\frac{t^N}{1+t}\,dt$$`,
  R`Il resto è piccolo: $$0\le\int_0^1\frac{t^N}{1+t}\,dt\le\int_0^1t^N\,dt=\frac{1}{N+1}\to0$$`,
  R`Quindi le somme parziali tendono a $\ln2\quad\blacksquare$`]},
 {id:'leibniz-pi',nome:'Serie di Leibniz per π',f:R`\sum_{n=0}^{\infty}\frac{(-1)^n}{2n+1}=\frac\pi4`,passi:[
  R`Come prima, con $t^2$ al posto di $t$: $$\frac{1}{1+t^2}=\sum_{k=0}^{N-1}(-1)^k t^{2k}+\frac{(-1)^N t^{2N}}{1+t^2}$$`,
  R`Integriamo da $0$ a $1$, ricordando $\int_0^1\frac{dt}{1+t^2}=\arctan1=\frac\pi4$: $$\frac\pi4=\sum_{k=0}^{N-1}\frac{(-1)^k}{2k+1}+(-1)^N\int_0^1\frac{t^{2N}}{1+t^2}\,dt$$`,
  R`Il resto è al massimo $\int_0^1t^{2N}dt=\frac{1}{2N+1}\to0$.`,
  R`Quindi $1-\frac13+\frac15-\frac17+\dots=\frac\pi4\quad\blacksquare$`]},
 {id:'basilea',nome:'Problema di Basilea',f:R`\sum_{n=1}^{\infty}\frac{1}{n^2}=\frac{\pi^2}{6}`,passi:[
  R`Per $0<x<\frac\pi2$ si ha $\sin x<x<\tan x$. Elevando al quadrato e prendendo i reciproci: $$\cot^2x<\frac{1}{x^2}<1+\cot^2x$$`,
  R`Sia $n=2m+1$ e $x_k=\frac{k\pi}{n}$ per $k=1,\dots,m$. Dalla formula di De Moivre, la parte immaginaria di $(\cos x+i\sin x)^n$ dà $$\sin(nx)=\sin^n x\sum_{j=0}^{m}(-1)^j\binom{n}{2j+1}\cot^{\,n-2j-1}x$$`,
  R`In $x_k$ si ha $\sin(nx_k)=0$, quindi i numeri $\cot^2x_k$ sono le $m$ radici distinte del polinomio $$\binom n1t^m-\binom n3t^{m-1}+\dots$$`,
  R`Per le formule di Viète la loro somma è $$\sum_{k=1}^m\cot^2x_k=\frac{\binom n3}{\binom n1}=\frac{m(2m-1)}{3}$$`,
  R`Sommiamo la disuguaglianza del primo passo su $x_k$, con $\frac{1}{x_k^2}=\frac{n^2}{\pi^2k^2}$: $$\frac{m(2m-1)}{3}<\frac{(2m+1)^2}{\pi^2}\sum_{k=1}^m\frac{1}{k^2}<m+\frac{m(2m-1)}{3}$$`,
  R`Moltiplichiamo per $\frac{\pi^2}{(2m+1)^2}$ e mandiamo $m\to\infty$: entrambi gli estremi tendono a $\frac{\pi^2}{4}\cdot\frac{2}{3}=\frac{\pi^2}{6}$.`,
  R`Per confronto $$\sum_{k=1}^{\infty}\frac{1}{k^2}=\frac{\pi^2}{6}\quad\blacksquare$$`]}
];

const INTEGRALI=[
 {id:'arctan-integrale',nome:'Integrale di Cauchy',f:R`\int_{-\infty}^{\infty}\frac{dx}{1+x^2}=\pi`,passi:[
  R`Una primitiva di $\frac{1}{1+x^2}$ è $\arctan x$.`,
  R`Quindi $$\int_{-M}^{M}\frac{dx}{1+x^2}=\arctan M-\arctan(-M)=2\arctan M$$`,
  R`Per $M\to\infty$, $\arctan M\to\frac\pi2$, e l'integrale vale $\pi\quad\blacksquare$`]},
 {id:'gauss',nome:'Integrale di Gauss',f:R`\int_{-\infty}^{\infty}e^{-x^2}\,dx=\sqrt\pi`,passi:[
  R`Chiamiamo $I$ l'integrale (converge perché $e^{-x^2}\le e^{1-2|x|}$). Il trucco è calcolarne il quadrato: $$I^2=\int_{\mathbb R}e^{-x^2}dx\int_{\mathbb R}e^{-y^2}dy=\iint_{\mathbb R^2}e^{-(x^2+y^2)}\,dx\,dy$$`,
  R`Passiamo in coordinate polari $x=r\cos\theta$, $y=r\sin\theta$, con $dx\,dy=r\,dr\,d\theta$: $$I^2=\int_0^{2\pi}\!\!\int_0^{\infty}e^{-r^2}r\,dr\,d\theta$$`,
  R`Ora l'integrale si fa: $\int_0^\infty re^{-r^2}dr=\left[-\tfrac12e^{-r^2}\right]_0^\infty=\tfrac12$, quindi $I^2=2\pi\cdot\tfrac12=\pi$.`,
  R`Poiché $I>0$, $$I=\sqrt\pi\quad\blacksquare$$`]},
 {id:'dirichlet',nome:'Integrale di Dirichlet',f:R`\int_0^{\infty}\frac{\sin x}{x}\,dx=\frac\pi2`,passi:[
  R`Introduciamo un parametro (trucco di Feynman): $$I(a)=\int_0^\infty e^{-ax}\frac{\sin x}{x}\,dx,\quad a\ge0$$ L'integrale cercato è $I(0)$.`,
  R`Per $a>0$ deriviamo sotto il segno di integrale: $$I'(a)=-\int_0^\infty e^{-ax}\sin x\,dx=-\frac{1}{1+a^2}$$ (l'ultimo integrale si calcola per parti due volte).`,
  R`Integrando: $I(a)=C-\arctan a$. Per $a\to\infty$ si ha $|I(a)|\le\int_0^\infty e^{-ax}dx=\frac1a\to0$, quindi $C=\frac\pi2$.`,
  R`Mandando $a\to0^+$ (la funzione $I$ è continua in $0$, si dimostra con il criterio di Dirichlet per integrali impropri): $$\int_0^\infty\frac{\sin x}{x}\,dx=\frac\pi2\quad\blacksquare$$`]},
 {id:'wallis-integrale',nome:'Integrali di Wallis',f:R`I_n=\int_0^{\pi/2}\sin^n x\,dx=\frac{n-1}{n}\,I_{n-2}`,passi:[
  R`Scriviamo $\sin^nx=\sin^{n-1}x\cdot\sin x$ e integriamo per parti: $$I_n=\Big[-\sin^{n-1}x\cos x\Big]_0^{\pi/2}+(n-1)\int_0^{\pi/2}\sin^{n-2}x\cos^2x\,dx$$`,
  R`Il termine di bordo è $0$. Usiamo $\cos^2x=1-\sin^2x$: $$I_n=(n-1)(I_{n-2}-I_n)$$`,
  R`Risolvendo: $$I_n=\frac{n-1}{n}I_{n-2}\quad\blacksquare$$`,
  R`Partendo da $I_0=\frac\pi2$ e $I_1=1$ si ottiene per esempio $I_{2m}=\frac{(2m-1)!!}{(2m)!!}\cdot\frac\pi2$. Da qui segue il prodotto di Wallis $\frac\pi2=\prod_{k\ge1}\frac{4k^2}{4k^2-1}$.`]},
 {id:'log-seno',nome:'Logaritmo del seno',f:R`\int_0^{\pi/2}\ln(\sin x)\,dx=-\frac\pi2\ln2`,passi:[
  R`Sia $I$ l'integrale (converge, perché vicino a $0$ si ha $\ln\sin x\approx\ln x$). Con $x\mapsto\frac\pi2-x$ si vede che anche $\int_0^{\pi/2}\ln(\cos x)\,dx=I$.`,
  R`Sommiamo e usiamo $\sin x\cos x=\frac12\sin2x$: $$2I=\int_0^{\pi/2}\ln\left(\frac{\sin2x}{2}\right)dx=\int_0^{\pi/2}\ln(\sin2x)\,dx-\frac\pi2\ln2$$`,
  R`Con $u=2x$: $\int_0^{\pi/2}\ln(\sin2x)\,dx=\frac12\int_0^{\pi}\ln(\sin u)\,du=\frac12\cdot2I=I$, per la simmetria del seno attorno a $\frac\pi2$.`,
  R`Quindi $2I=I-\frac\pi2\ln2$, cioè $$I=-\frac\pi2\ln2\quad\blacksquare$$`]},
 {id:'sogno',nome:'Sogno dello studente',f:R`\int_0^1x^{-x}\,dx=\sum_{n=1}^{\infty}n^{-n}`,passi:[
  R`Scriviamo $x^{-x}=e^{-x\ln x}$ e sviluppiamo l'esponenziale in serie: $$x^{-x}=\sum_{n=0}^{\infty}\frac{(-x\ln x)^n}{n!}$$`,
  R`Su $(0,1]$ vale $|x\ln x|\le\frac1e$, quindi la serie converge uniformemente e possiamo integrare termine a termine.`,
  R`Calcoliamo ogni termine con $x=e^{-u}$, poi $u=\frac{t}{n+1}$: $$\int_0^1x^n(-\ln x)^n\,dx=\int_0^\infty u^ne^{-(n+1)u}\,du=\frac{n!}{(n+1)^{n+1}}$$`,
  R`Il termine $n$-esimo vale quindi $\frac{1}{(n+1)^{n+1}}$ e $$\int_0^1x^{-x}\,dx=\sum_{n=0}^\infty\frac{1}{(n+1)^{n+1}}=\sum_{k=1}^\infty\frac{1}{k^k}\approx1{,}2913\quad\blacksquare$$`]},
 {id:'log-uno-piu',nome:'Logaritmo con serie',f:R`\int_0^1\frac{\ln(1+x)}{x}\,dx=\frac{\pi^2}{12}`,passi:[
  R`Per $|x|<1$: $$\frac{\ln(1+x)}{x}=\sum_{n=1}^{\infty}\frac{(-1)^{n+1}x^{n-1}}{n}$$`,
  R`Integriamo termine a termine su $[0,1]$ (la serie delle norme $\sum\frac{1}{n^2}$ converge, quindi è lecito): $$\int_0^1\frac{\ln(1+x)}{x}\,dx=\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n^2}$$`,
  R`Questa è $\eta(2)$. Togliamo due volte i termini pari dalla serie di Basilea: $$\eta(2)=\sum\frac1{n^2}-2\sum\frac{1}{(2n)^2}=\zeta(2)-\frac{\zeta(2)}{2}=\frac{\pi^2}{12}\quad\blacksquare$$`]},
 {id:'log-uno-meno',nome:'Logaritmo su 1 − x',f:R`\int_0^1\frac{\ln x}{1-x}\,dx=-\frac{\pi^2}{6}`,passi:[
  R`Sviluppiamo $\frac{1}{1-x}=\sum_{n\ge0}x^n$. Tutti i termini $x^n\ln x$ hanno lo stesso segno, quindi per convergenza monotona si può integrare termine a termine.`,
  R`Per parti: $$\int_0^1x^n\ln x\,dx=\Big[\tfrac{x^{n+1}}{n+1}\ln x\Big]_0^1-\int_0^1\frac{x^n}{n+1}dx=-\frac{1}{(n+1)^2}$$`,
  R`Sommando: $$\int_0^1\frac{\ln x}{1-x}\,dx=-\sum_{n=0}^\infty\frac{1}{(n+1)^2}=-\zeta(2)=-\frac{\pi^2}{6}\quad\blacksquare$$`]},
 {id:'bose',nome:'Integrale di Bose',f:R`\int_0^{\infty}\frac{x}{e^x-1}\,dx=\frac{\pi^2}{6}`,passi:[
  R`Per $x>0$ raccogliamo $e^{-x}$ e usiamo la serie geometrica: $$\frac{1}{e^x-1}=\frac{e^{-x}}{1-e^{-x}}=\sum_{k=1}^{\infty}e^{-kx}$$`,
  R`I termini sono positivi, quindi possiamo scambiare somma e integrale: $$\int_0^\infty\frac{x}{e^x-1}dx=\sum_{k=1}^\infty\int_0^\infty xe^{-kx}\,dx$$`,
  R`Per parti $\int_0^\infty xe^{-kx}dx=\frac{1}{k^2}$, quindi il risultato è $\zeta(2)=\frac{\pi^2}{6}\quad\blacksquare$. Il caso generale è nella formula Zeta e Gamma.`]},
 {id:'frullani',nome:'Integrale di Frullani',f:R`\int_0^{\infty}\frac{e^{-ax}-e^{-bx}}{x}\,dx=\ln\frac ba`,passi:[
  R`Con $a,b>0$ scriviamo la frazione come integrale in un'altra variabile: $$\frac{e^{-ax}-e^{-bx}}{x}=\int_a^b e^{-tx}\,dt$$`,
  R`La funzione $e^{-tx}$ è positiva, quindi per il teorema di Tonelli possiamo scambiare l'ordine: $$\int_0^\infty\!\!\int_a^be^{-tx}\,dt\,dx=\int_a^b\!\!\int_0^\infty e^{-tx}\,dx\,dt$$`,
  R`L'integrale interno vale $\frac1t$, quindi il risultato è $$\int_a^b\frac{dt}{t}=\ln\frac ba\quad\blacksquare$$`]}
];

const SPECIALI=[
 {id:'gamma',nome:'Funzione Gamma',f:R`\Gamma(s)=\int_0^\infty t^{s-1}e^{-t}\,dt,\quad\Gamma(n+1)=n!`,passi:[
  R`L'integrale converge per $s>0$: vicino a $0$ si comporta come $t^{s-1}$, all'infinito vince $e^{-t}$.`,
  R`Integriamo per parti $\Gamma(s+1)$: $$\Gamma(s+1)=\Big[-t^se^{-t}\Big]_0^\infty+s\int_0^\infty t^{s-1}e^{-t}dt=s\,\Gamma(s)$$`,
  R`Inoltre $\Gamma(1)=\int_0^\infty e^{-t}dt=1$.`,
  R`Applicando più volte la relazione: $\Gamma(n+1)=n\,\Gamma(n)=\dots=n!\,\Gamma(1)=n!\quad\blacksquare$ La Gamma estende il fattoriale ai numeri reali.`]},
 {id:'gamma-mezzo',nome:'Gamma di un mezzo',f:R`\Gamma\!\left(\tfrac12\right)=\sqrt\pi`,passi:[
  R`Per definizione $$\Gamma\!\left(\tfrac12\right)=\int_0^\infty t^{-1/2}e^{-t}\,dt$$`,
  R`Poniamo $t=x^2$, $dt=2x\,dx$: $$\Gamma\!\left(\tfrac12\right)=\int_0^\infty\frac1x e^{-x^2}2x\,dx=2\int_0^\infty e^{-x^2}dx$$`,
  R`Per l'integrale di Gauss vale $\sqrt\pi\quad\blacksquare$ Ne segue per esempio $\Gamma\!\left(\tfrac32\right)=\tfrac12\sqrt\pi$.`]},
 {id:'beta',nome:'Funzione Beta',f:R`B(a,b)=\int_0^1t^{a-1}(1-t)^{b-1}dt=\frac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)}`,passi:[
  R`Scriviamo il prodotto delle due Gamma come integrale doppio: $$\Gamma(a)\Gamma(b)=\int_0^\infty\!\!\int_0^\infty x^{a-1}y^{b-1}e^{-(x+y)}\,dx\,dy$$`,
  R`Cambiamo variabili con $x=uv$, $y=u(1-v)$, dove $u>0$ e $0<v<1$. Lo jacobiano vale $u$.`,
  R`L'integrale si separa: $$\Gamma(a)\Gamma(b)=\int_0^\infty u^{a+b-1}e^{-u}du\cdot\int_0^1v^{a-1}(1-v)^{b-1}dv$$`,
  R`Il primo fattore è $\Gamma(a+b)$, il secondo è $B(a,b)$. Dividendo si ottiene la formula $\quad\blacksquare$`]},
 {id:'riflessione',nome:'Formula di riflessione',f:R`\Gamma(s)\,\Gamma(1-s)=\frac{\pi}{\sin\pi s}`,passi:[
  R`Per $0<s<1$ la formula della Beta dà, essendo $\Gamma(1)=1$: $$\Gamma(s)\Gamma(1-s)=B(s,1-s)=\int_0^1t^{s-1}(1-t)^{-s}dt$$`,
  R`Con $t=\frac{x}{1+x}$ l'integrale diventa $$\int_0^\infty\frac{x^{s-1}}{1+x}\,dx$$`,
  R`Questo integrale si calcola con il teorema dei residui su un contorno a buco di serratura: il polo in $x=-1$ ha residuo $e^{i\pi(s-1)}$ e si ottiene $\frac{\pi}{\sin\pi s}$.`,
  R`Quindi $\Gamma(s)\Gamma(1-s)=\frac{\pi}{\sin\pi s}\quad\blacksquare$ Con $s=\tfrac12$ si ritrova $\Gamma(\tfrac12)^2=\pi$.`]},
 {id:'stirling',nome:'Formula di Stirling',f:R`n!\sim\sqrt{2\pi n}\left(\frac ne\right)^n`,passi:[
  R`Partiamo da $n!=\Gamma(n+1)=\int_0^\infty t^ne^{-t}dt$ e poniamo $t=nx$: $$n!=n^{n+1}e^{-n}\int_0^\infty e^{-n\,\varphi(x)}\,dx,\quad\varphi(x)=x-1-\ln x$$`,
  R`La funzione $\varphi$ ha minimo $0$ in $x=1$ e vicino a lì $\varphi(x)\approx\frac{(x-1)^2}{2}$. Per $n$ grande conta solo un intorno di $x=1$ (metodo di Laplace).`,
  R`Sostituendo l'approssimazione e usando l'integrale di Gauss: $$\int_0^\infty e^{-n\varphi(x)}dx\sim\int_{-\infty}^{\infty}e^{-n\frac{(x-1)^2}{2}}dx=\sqrt{\frac{2\pi}{n}}$$`,
  R`Moltiplicando: $n!\sim n^{n+1}e^{-n}\sqrt{\frac{2\pi}{n}}=\sqrt{2\pi n}\left(\frac ne\right)^n\quad\blacksquare$ Questo è uno schizzo: la stima rigorosa delle code completa la prova.`]},
 {id:'zeta',nome:'Funzione Zeta di Riemann',f:R`\zeta(s)=\sum_{n=1}^{\infty}\frac{1}{n^s},\quad s>1`,passi:[
  R`Per la serie armonica generalizzata la serie converge esattamente per $s>1$.`,
  R`Per il criterio dell'integrale si ha anche la stima $$\frac{1}{s-1}\le\zeta(s)\le1+\frac{1}{s-1}$$ quindi $\zeta(s)\to+\infty$ per $s\to1^+$.`,
  R`Valori noti: $\zeta(2)=\frac{\pi^2}{6}$ (Basilea), $\zeta(4)=\frac{\pi^4}{90}$. Riemann l'ha estesa a tutto il piano complesso tranne $s=1$, e la congettura sui suoi zeri è ancora aperta $\quad\blacksquare$`]},
 {id:'eulero',nome:'Prodotto di Eulero',f:R`\zeta(s)=\prod_{p\ \text{primo}}\frac{1}{1-p^{-s}}`,passi:[
  R`Moltiplichiamo $\zeta(s)$ per $\frac{1}{2^s}$: otteniamo la somma sui soli pari. Sottraendo: $$\left(1-2^{-s}\right)\zeta(s)=1+\frac{1}{3^s}+\frac{1}{5^s}+\frac{1}{7^s}+\dots$$ restano solo i numeri non divisibili per 2.`,
  R`Ripetiamo con $3$: $(1-3^{-s})(1-2^{-s})\zeta(s)$ contiene solo i numeri non divisibili per 2 né per 3. È il crivello di Eratostene.`,
  R`Dopo tutti i primi $p\le P$ restano $1$ e i termini $\frac{1}{n^s}$ con $n>P$: $$\left|\prod_{p\le P}(1-p^{-s})\,\zeta(s)-1\right|\le\sum_{n>P}\frac{1}{n^s}\to0$$`,
  R`Quindi $\prod_p(1-p^{-s})\zeta(s)=1$, che è la formula $\quad\blacksquare$ Con $s\to1^+$ segue anche che i numeri primi sono infiniti.`]},
 {id:'zeta-gamma',nome:'Zeta e Gamma',f:R`\Gamma(s)\,\zeta(s)=\int_0^\infty\frac{x^{s-1}}{e^x-1}\,dx`,passi:[
  R`Per $s>1$ sviluppiamo come nell'integrale di Bose: $$\frac{1}{e^x-1}=\sum_{n=1}^\infty e^{-nx}$$`,
  R`I termini sono positivi, quindi scambiamo somma e integrale: $$\int_0^\infty\frac{x^{s-1}}{e^x-1}dx=\sum_{n=1}^\infty\int_0^\infty x^{s-1}e^{-nx}dx$$`,
  R`Con $t=nx$: $\int_0^\infty x^{s-1}e^{-nx}dx=\frac{1}{n^s}\int_0^\infty t^{s-1}e^{-t}dt=\frac{\Gamma(s)}{n^s}$.`,
  R`Sommando su $n$ si ottiene $\Gamma(s)\zeta(s)\quad\blacksquare$ Con $s=4$: $\int_0^\infty\frac{x^3}{e^x-1}dx=6\cdot\frac{\pi^4}{90}=\frac{\pi^4}{15}$ (legge di Stefan-Boltzmann).`]},
 {id:'zeta4',nome:'Zeta di 4 con Fourier',f:R`\zeta(4)=\sum_{n=1}^\infty\frac{1}{n^4}=\frac{\pi^4}{90}`,passi:[
  R`Sviluppiamo $f(x)=x^2$ in serie di Fourier su $[-\pi,\pi]$. Essendo pari, ci sono solo coseni: $$x^2=\frac{\pi^2}{3}+\sum_{n=1}^\infty\frac{4(-1)^n}{n^2}\cos nx$$`,
  R`Per l'identità di Parseval $\frac1\pi\int_{-\pi}^{\pi}f^2=\frac{a_0^2}{2}+\sum a_n^2$, con $a_0=\frac{2\pi^2}{3}$ e $a_n=\frac{4(-1)^n}{n^2}$: $$\frac1\pi\int_{-\pi}^{\pi}x^4dx=\frac{2\pi^4}{9}+16\sum_{n=1}^\infty\frac{1}{n^4}$$`,
  R`Il primo membro vale $\frac1\pi\cdot\frac{2\pi^5}{5}=\frac{2\pi^4}{5}$.`,
  R`Quindi $16\,\zeta(4)=\frac{2\pi^4}{5}-\frac{2\pi^4}{9}=\frac{8\pi^4}{45}$, cioè $$\zeta(4)=\frac{\pi^4}{90}\quad\blacksquare$$ Con $f(x)=x$ lo stesso metodo ridà $\zeta(2)=\frac{\pi^2}{6}$.`]},
 {id:'eta',nome:'Funzione Eta di Dirichlet',f:R`\eta(s)=\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n^s}=\left(1-2^{1-s}\right)\zeta(s)`,passi:[
  R`Per $s>1$ entrambe le serie convergono assolutamente. La serie a segni alterni è quella di $\zeta$ meno due volte i termini pari: $$\eta(s)=\sum_{n}\frac{1}{n^s}-2\sum_{n}\frac{1}{(2n)^s}$$`,
  R`La seconda somma vale $2^{-s}\zeta(s)$, quindi $$\eta(s)=\zeta(s)-2^{1-s}\zeta(s)=\left(1-2^{1-s}\right)\zeta(s)\quad\blacksquare$$`,
  R`La serie $\eta$ converge per $s>0$ (criterio di Leibniz), e la formula serve a estendere $\zeta$ a $0<s<1$. Inoltre $\eta(1)=\ln2$.`]},
 {id:'erf',nome:'Funzione errore',f:R`\operatorname{erf}(x)=\frac{2}{\sqrt\pi}\int_0^xe^{-t^2}dt=\frac{2}{\sqrt\pi}\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{n!\,(2n+1)}`,passi:[
  R`Il fattore $\frac{2}{\sqrt\pi}$ è scelto perché $\operatorname{erf}(x)\to1$ per $x\to\infty$, grazie all'integrale di Gauss.`,
  R`Sviluppiamo l'integranda con la serie esponenziale: $$e^{-t^2}=\sum_{n=0}^\infty\frac{(-1)^nt^{2n}}{n!}$$`,
  R`Una serie di potenze converge uniformemente su $[0,x]$, quindi si integra termine a termine: $$\int_0^xt^{2n}dt=\frac{x^{2n+1}}{2n+1}$$`,
  R`Moltiplicando per $\frac{2}{\sqrt\pi}$ si ottiene la serie $\quad\blacksquare$ È la funzione che dà le probabilità della distribuzione normale.`]},
 {id:'dilogaritmo',nome:'Dilogaritmo',f:R`\operatorname{Li}_2(x)=\sum_{n=1}^\infty\frac{x^n}{n^2}=-\int_0^x\frac{\ln(1-t)}{t}\,dt`,passi:[
  R`Per $|t|<1$ vale $-\ln(1-t)=\sum_{n\ge1}\frac{t^n}{n}$, quindi $$-\frac{\ln(1-t)}{t}=\sum_{n=1}^\infty\frac{t^{n-1}}{n}$$`,
  R`Integriamo termine a termine da $0$ a $x$: $$-\int_0^x\frac{\ln(1-t)}{t}dt=\sum_{n=1}^\infty\frac{x^n}{n^2}\quad\blacksquare$$`,
  R`Casi notevoli: $\operatorname{Li}_2(1)=\zeta(2)=\frac{\pi^2}{6}$ e $\operatorname{Li}_2(-1)=-\eta(2)=-\frac{\pi^2}{12}$. In generale $\operatorname{Li}_s(x)=\sum\frac{x^n}{n^s}$ è il polilogaritmo e $\operatorname{Li}_s(1)=\zeta(s)$.`]}
];

const SEZIONI=[
 {id:'limiti',nome:'Limiti',titolo:'Limiti notevoli',intro:'Tocca un limite per aprire la sua dimostrazione. Puoi seguirla un passo alla volta oppure vederla tutta insieme.',voci:LIMITI},
 {id:'serie',nome:'Serie',titolo:'Serie',intro:'Somme notevoli e criteri di convergenza, dalla serie geometrica al problema di Basilea.',voci:SERIE},
 {id:'integrali',nome:'Integrali',titolo:'Integrali notevoli',intro:'Integrali impropri classici, molti dei quali si calcolano sviluppando l\'integranda in serie.',voci:INTEGRALI},
 {id:'speciali',nome:'Funzioni speciali',titolo:'Funzioni speciali',intro:'Gamma, Beta, Zeta, Eta, funzione errore e polilogaritmo, con i legami che le uniscono.',voci:SPECIALI}
];
