// Parte 5: strumenti matematici, verificati prima dei concetti che li usano
CONCETTI.push(
{id:'matrici',parte:4,nome:'Matrici',f:R`y_i=\sum_j M_{ij}x_j`,
lez:R`Una **matrice** è una tabella di numeri che rappresenta una trasformazione lineare: prende un vettore e ne restituisce un altro. Ogni riga si moltiplica per il vettore: $$\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}ax+by\\cx+dy\end{pmatrix}$$ Le colonne dicono dove finiscono i vettori di base. Il prodotto $MN$ vuol dire "prima $N$, poi $M$", e in generale $MN\ne NM$. L'inversa $M^{-1}$ annulla l'effetto di $M$: $M^{-1}M=I$. Esiste solo se il **determinante** $ad-bc$ è diverso da zero: il suo valore assoluto è il fattore con cui cambiano le aree.`,
i:[
{t:R`Che cosa fa una matrice $2\times2$ quando la moltiplichi per un vettore del piano?`,g:R`Lo trasforma in un altro vettore, in modo lineare`,s:[
[R`Ne calcola la lunghezza`,R`La lunghezza è un numero solo. Riga per colonna, quanti numeri ottieni?`,0],
[R`Lo sposta sommando sempre lo stesso vettore`,R`Se fosse una traslazione, dove finirebbe l'origine? Prova $M\cdot(0,0)$.`,0],
[R`Gli aggiunge una dimensione`,R`Entrano due numeri, le righe sono due: quanti ne escono?`,0]],
a:[R`Nella figura muovi il cursore e guarda il quadrato.`,R`Entrano due numeri ed escono due numeri.`,R`L'origine resta ferma e le rette restano rette.`],
p:R`Una matrice è una trasformazione lineare: ruota, allunga, inclina. Cambio di osservatore e cambio di coordinate saranno matrici.`},
{t:R`Le **colonne** di una matrice indicano…`,g:R`dove finiscono i vettori di base`,s:[
[R`le lunghezze dei lati`,R`Moltiplica la matrice per $(1,0)$: che cosa ottieni?`,0],
[R`le equazioni da risolvere`,R`Le equazioni si leggono sulle righe. Per le colonne, prova con $(1,0)$.`,0],
[R`le soluzioni dell'inversa`,R`Senza calcolare inverse: applica $M$ a $(1,0)$ e poi a $(0,1)$.`,0]],
a:[R`Calcola $M\begin{pmatrix}1\\0\end{pmatrix}$.`,R`Ottieni $\begin{pmatrix}a\\c\end{pmatrix}$.`,R`È proprio la prima colonna.`],
p:R`Conoscere l'immagine dei vettori di base basta per conoscere tutto, grazie alla linearità.`}],
m:[
{t:R`$A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ ruota di 90°, $B=\begin{pmatrix}2&0\\0&1\end{pmatrix}$ raddoppia le $x$. $AB$ e $BA$ sono uguali?`,g:R`No, l'ordine delle trasformazioni conta`,s:[
[R`Sì, come per i numeri`,R`Prova con $(1,0)$: prima raddoppia e poi ruota, poi il contrario.`,1],
[R`Sì, perché entrambe sono invertibili`,R`Essere invertibili non garantisce di commutare. Prova con $(1,0)$.`,1],
[R`No, perché uno dei due prodotti non esiste`,R`Due matrici $2\times2$ si moltiplicano in entrambi gli ordini. I risultati coincidono?`,1]],
a:[R`$AB$ applicato a un vettore: prima $B$, poi $A$.`,R`$(1,0)\xrightarrow{B}(2,0)\xrightarrow{A}(0,2)$.`,R`$(1,0)\xrightarrow{A}(0,1)\xrightarrow{B}(0,1)$.`],
p:R`$AB\ne BA$. Tienilo a mente: quando a non commutare saranno le derivate, quel "resto" sarà la curvatura.`},
{t:R`Quale matrice è l'inversa di $\begin{pmatrix}\gamma&-\gamma\beta\\-\gamma\beta&\gamma\end{pmatrix}$, sapendo che $\gamma^2(1-\beta^2)=1$?`,g:R`$\begin{pmatrix}\gamma&\gamma\beta\\\gamma\beta&\gamma\end{pmatrix}$`,s:[
[R`$\begin{pmatrix}1/\gamma&-1/\gamma\beta\\-1/\gamma\beta&1/\gamma\end{pmatrix}$`,R`Invertire gli elementi uno per uno non inverte la matrice. Moltiplicale: viene l'identità?`,2],
[R`$\begin{pmatrix}-\gamma&\gamma\beta\\\gamma\beta&-\gamma\end{pmatrix}$`,R`Cambiare tutti i segni dà $-M$. Il prodotto $M\cdot(-M)$ è l'identità?`,2],
[R`La stessa matrice`,R`Vorrebbe dire che applicandola due volte si torna al punto di partenza.`,2]],
a:[R`Calcola il determinante: $\gamma^2-\gamma^2\beta^2$.`,R`Vale 1.`,R`Per $2\times2$: scambia la diagonale, cambia segno fuori diagonale, dividi per il determinante.`],
p:R`Il determinante è 1 e l'inversa si ottiene con $\beta\to-\beta$. È una trasformata di Lorentz, e tornare indietro vuol dire muoversi a $-v$.`}],
b:[
{t:R`$\begin{pmatrix}2&1\\0&3\end{pmatrix}\begin{pmatrix}1\\0\end{pmatrix}=$ ?`,g:R`$\begin{pmatrix}2\\0\end{pmatrix}$`,s:[[R`$\begin{pmatrix}2\\1\end{pmatrix}$`,R`Hai letto la prima riga. Riga per colonna: $2\cdot1+1\cdot0$, poi la seconda riga.`],[R`$\begin{pmatrix}3\\3\end{pmatrix}$`,R`Hai sommato le righe senza pesarle con il vettore.`],[R`$2$`,R`Due righe, due risultati.`]],
a:[R`Prima componente: $2\cdot1+1\cdot0$. Seconda: $0\cdot1+3\cdot0$.`],p:R`È la prima colonna, cioè l'immagine del primo vettore di base. Dentro un vettore, fuori un vettore.`},
{t:R`Infilarsi i calzini e poi le scarpe, oppure le scarpe e poi i calzini. Quale proprietà delle matrici illustra?`,g:R`Il prodotto in generale non è commutativo`,s:[[R`Il prodotto non è associativo`,R`Per le matrici $(AB)C=A(BC)$ vale sempre. Qui cambia l'ordine, non il raggruppamento.`],[R`Il determinante è nullo`,R`Il determinante parla di aree. Qui si parla di ordine.`],[R`Esiste l'inversa`,R`L'inversa sarebbe togliersi le scarpe. Qui cambia l'ordine.`]],
a:[R`Le operazioni sono le stesse: che cosa è cambiato?`],p:R`L'ordine conta: $AB\neq BA$ in generale.`},
{t:R`Se $M$ ingrandisce tutto 2 volte, che cosa fa $M^{-1}$, e quanto vale $M^{-1}M$?`,g:R`Dimezza tutto, e il prodotto è l'identità`,s:[[R`Cambia tutti i segni, e il prodotto è zero`,R`Il contrario di ingrandire è rimpicciolire. Zero cancellerebbe tutto.`],[R`Dimezza tutto, e il prodotto è zero`,R`Ingrandisci e poi rimpicciolisci: i vettori spariscono o tornano come prima?`],[R`Ingrandisce 4 volte`,R`Questa è $M\cdot M$.`]],
a:[R`$M^{-1}$ annulla l'effetto di $M$.`],p:R`$M^{-1}M=I$: per controllare un'inversa basta moltiplicare e vedere se esce l'identità.`}],
gen:[()=>{const a=caso(1,4),b=caso(-3,3),c=caso(-3,3),d=caso(1,4),x=caso(1,4),y=caso(1,4);const V=(p,q)=>R`$\begin{pmatrix}${p}\\${q}\end{pmatrix}$`,P=n=>n<0?`(${n})`:n;return{t:R`Calcola $\begin{pmatrix}${a}&${b}\\${c}&${d}\end{pmatrix}\begin{pmatrix}${x}\\${y}\end{pmatrix}$.`,g:V(a*x+b*y,c*x+d*y),s:[[V(a*x+c*y,b*x+d*y),R`Hai usato le colonne al posto delle righe. Quale riga produce la prima componente?`,0],[V(a*x,d*y),R`Hai usato solo la diagonale. E gli altri due elementi?`,0],[V((a+b)*x,(c+d)*y),R`Ogni elemento della riga va moltiplicato per la **sua** componente del vettore.`,0]],a:[R`Riga per colonna.`,R`Prima componente: $${a}\cdot${x}+${P(b)}\cdot${y}$.`,R`Seconda componente: $${P(c)}\cdot${x}+${d}\cdot${y}$.`],p:R`$${a}\cdot${x}+${P(b)}\cdot${y}=${a*x+b*y}$ e $${P(c)}\cdot${x}+${d}\cdot${y}=${c*x+d*y}$.`}},
()=>{const a=caso(1,5),b=caso(1,4),c=caso(1,4),d=caso(1,5);return{t:R`Quanto vale il determinante di $\begin{pmatrix}${a}&${b}\\${c}&${d}\end{pmatrix}$?`,g:R`$${a*d-b*c}$`,s:[[R`$${a*d+b*c}$`,R`Manca un segno: due vettori paralleli devono dare area zero. Prova con righe uguali.`,2],[R`$${a*b-c*d}$`,R`I prodotti si fanno in diagonale, non lungo le righe.`,2],[R`$${a+d}$`,R`Questa è la **traccia**, un altro numero importante. Il determinante misura l'area.`,2]],a:[R`Prodotto della diagonale principale meno prodotto dell'altra.`,R`$ad-bc$.`,R`$${a}\cdot${d}-${b}\cdot${c}$.`],p:R`$${a*d}-${b*c}=${a*d-b*c}$. ${a*d===b*c?'È zero: la matrice schiaccia il piano su una retta e non ha inversa.':'È diverso da zero: la matrice è invertibile.'}`}}]},

{id:'derivate',parte:4,nome:'Derivate parziali e gradiente',f:R`df=\frac{\partial f}{\partial x}dx+\frac{\partial f}{\partial y}dy`,
lez:R`La **derivata parziale** $\partial f/\partial x$ dice quanto varia $f$ spostandosi solo lungo $x$, con le altre variabili ferme. Per uno spostamento qualsiasi le variazioni si sommano: $$df=\frac{\partial f}{\partial x}dx+\frac{\partial f}{\partial y}dy$$ Il **gradiente** $\nabla f=(\partial_xf,\partial_yf)$ punta nella direzione di massima crescita ed è perpendicolare alle curve di livello. Se $x$ e $y$ dipendono da $s$, dividendo per $ds$ si ha la **regola della catena**: $\frac{df}{ds}=\partial_xf\,\frac{dx}{ds}+\partial_yf\,\frac{dy}{ds}$. Per funzioni regolari l'ordine non conta: $\partial_x\partial_yf=\partial_y\partial_xf$.`,
i:[
{t:R`Su una carta con le curve di livello di una montagna, dove punta il gradiente della quota?`,g:R`Verso la salita più ripida, perpendicolare alle curve`,s:[
[R`Lungo le curve di livello`,R`Lungo una curva di livello la quota è costante: quanto cresce $f$?`,1],
[R`Verso la discesa più ripida`,R`La discesa è $-\nabla f$, e ci servirà per la forza. In che verso $f$ cresce?`,1],
[R`Sempre verso la cima`,R`La cima può essere altrove rispetto alla salita più ripida del punto in cui sei. Il gradiente è locale.`,1]],
a:[R`Osserva le frecce nella figura.`,R`$df=\nabla f\cdot d\vec x$: per quale direzione è massimo?`,R`È massimo quando $d\vec x$ è parallelo a $\nabla f$.`],
p:R`$df=\nabla f\cdot d\vec x$ è massimo per spostamenti paralleli al gradiente e nullo lungo le curve di livello. In gravità la forza sarà $-m\nabla\Phi$.`},
{t:R`Che cosa significa $\dfrac{\partial T}{\partial x}$ se $T(x,t)$ è la temperatura lungo una sbarra?`,g:R`Come cambia $T$ da un punto all'altro nello stesso istante`,s:[
[R`Come cambia $T$ nel tempo in un punto fisso`,R`Questa è $\partial T/\partial t$. Nella derivata rispetto a $x$, chi resta fermo?`,0],
[R`Come cambia $T$ per chi cammina lungo la sbarra`,R`Chi cammina vede cambiare sia $x$ sia $t$. Nella derivata parziale una variabile è congelata.`,0],
[R`La temperatura media della sbarra`,R`Una media è un integrale. La derivata è una pendenza.`,0]],
a:[R`Il simbolo $\partial$ dice: varia solo una variabile.`,R`Qui varia $x$ e $t$ è bloccato.`,R`Immagina una fotografia della sbarra: ne leggi la pendenza.`],
p:R`Si fotografa la sbarra a $t$ fissato e si legge la pendenza lungo $x$.`}],
m:[
{t:R`Quanto vale $\dfrac{\partial}{\partial x}\left(x^2y+y^3\right)$?`,g:R`$2xy$`,s:[
[R`$2xy+3y^2$`,R`Hai derivato anche $y^3$ rispetto a $y$. Che cosa fa $y$ mentre varia $x$?`,0],
[R`$2x$`,R`$y$ è una costante moltiplicativa: derivando $5x^2$ il 5 sparisce?`,0],
[R`$x^2+3y^2$`,R`Questa è la derivata rispetto a $y$.`,0]],
a:[R`Tratta $y$ come un numero, per esempio 7.`,R`$\frac{d}{dx}(7x^2+343)=14x$.`,R`Rimetti $y$ al posto di 7.`],
p:R`$y$ è costante: $x^2y\to2xy$, $y^3\to0$.`},
{t:R`$f(x,y)$ è valutata lungo una traiettoria $x(s),y(s)$. Quanto vale $\dfrac{df}{ds}$?`,g:R`$\dfrac{\partial f}{\partial x}\dfrac{dx}{ds}+\dfrac{\partial f}{\partial y}\dfrac{dy}{ds}$`,s:[
[R`$\dfrac{\partial f}{\partial x}+\dfrac{\partial f}{\partial y}$`,R`Manca la rapidità con cui ti muovi: camminando al doppio, $f$ cambia più in fretta.`,2],
[R`$\dfrac{\partial f}{\partial x}\dfrac{\partial f}{\partial y}\dfrac{dx}{ds}\dfrac{dy}{ds}$`,R`I contributi delle due direzioni si sommano o si moltiplicano? Prova con $y$ costante.`,2],
[R`$\dfrac{dx}{ds}+\dfrac{dy}{ds}$`,R`Qui $f$ non compare più.`,2]],
a:[R`Parti da $df=\partial_xf\,dx+\partial_yf\,dy$.`,R`Dividi tutto per $ds$.`,R`Nota che con gli indici è $\frac{dx^i}{ds}\partial_if$.`],
p:R`È la regola della catena, cioè $\frac{dx^\mu}{ds}\partial_\mu f$: è la formula che cambia le coordinate ai tensori.`}],
b:[
{t:R`Quanto vale $\dfrac{\partial}{\partial x}(3xy)$, tenendo $y$ fermo?`,g:R`$3y$`,s:[[R`$3$`,R`Se $y=2$ la funzione è $6x$ e la derivata 6, non 3.`],[R`$3x$`,R`Questa è la derivata rispetto a $y$.`],[R`$3x+3y$`,R`Hai derivato rispetto a entrambe.`]],
a:[R`Fingi che $y$ sia 2.`],p:R`La variabile ferma si comporta come una costante: è tutta qui la derivata parziale.`},
{t:R`Per $f=x$ (un piano inclinato che sale verso destra), il gradiente è…`,g:R`$(1,0)$, verso destra`,s:[[R`$(0,1)$, verso l'alto della carta`,R`Muovendoti lungo $y$ la quota non cambia.`],[R`$(-1,0)$, verso sinistra`,R`Verso sinistra si scende.`],[R`$(1,1)$`,R`$\partial_yx=0$.`]],
a:[R`Calcola $\partial_xf$ e $\partial_yf$.`],p:R`Punta dove si sale; le curve di livello sono verticali, perpendicolari a lui.`},
{t:R`La quota sale di 2 m per ogni metro verso est e di 3 m per ogni metro verso nord. Vai a 1 m/s verso est e **insieme** a 1 m/s verso nord. Quanto sali al secondo?`,g:R`5 m`,s:[[R`6 m`,R`Hai moltiplicato. In un secondo sali 2 m per l'est, e per il nord?`],[R`3 m`,R`Conta entrambe le direzioni.`],[R`1 m`,R`Entrambe le direzioni salgono: i contributi hanno lo stesso segno.`]],
a:[R`Fai prima il metro a est, poi quello a nord.`],p:R`$2\cdot1+3\cdot1$: pendenza per velocità, sommate sulle direzioni. È la regola della catena.`}],
gen:[()=>{const a=caso(2,5),b=caso(2,5),x=caso(1,3),y=caso(1,3);return{t:R`$f(x,y)=${a}x^2+${b}xy$. Quanto vale il gradiente nel punto $(${x},${y})$?`,g:R`$(${2*a*x+b*y},\ ${b*x})$`,s:[[R`$(${2*a*x},\ ${b*x})$`,R`Nella derivata rispetto a $x$ contribuisce anche $${b}xy$.`,0],[R`$(${b*x},\ ${2*a*x+b*y})$`,R`Le componenti sono scambiate: la prima è la derivata rispetto a…?`,1],[R`$${a*x*x+b*x*y}$`,R`Questo è il valore di $f$. Il gradiente ha quante componenti?`,1]],a:[R`$\nabla f=(\partial_xf,\partial_yf)$.`,R`$\partial_xf=${2*a}x+${b}y$, $\partial_yf=${b}x$.`,R`Sostituisci $x=${x}$, $y=${y}$.`],p:R`$(${2*a}\cdot${x}+${b}\cdot${y},\ ${b}\cdot${x})=(${2*a*x+b*y},${b*x})$.`}}]},

{id:'divergenza',parte:4,nome:'Divergenza',f:R`\nabla\!\cdot\vec V=\partial_xV^x+\partial_yV^y+\partial_zV^z`,pre:'derivate',
lez:R`Un campo vettoriale assegna una freccia a ogni punto, come la velocità dell'acqua. La **divergenza** misura quanto esce, al netto di quanto entra, da un volumetto attorno al punto: $$\nabla\cdot\vec V=\partial_xV^x+\partial_yV^y+\partial_zV^z=\partial_iV^i$$ È uno scalare: positiva in una sorgente, negativa in un pozzo, zero se tutto ciò che entra esce. Il teorema di Gauss lega l'interno al bordo: $\int\nabla\cdot\vec V\,dV=\oint\vec V\cdot d\vec S$. Una legge di conservazione si scrive così: $\partial_t\rho+\nabla\cdot\vec J=0$, cioè la densità cala solo se qualcosa esce.`,
i:[
{t:R`In un punto la divergenza del campo di velocità dell'acqua è **positiva**. Che cosa succede lì?`,g:R`Esce più acqua di quanta ne entri`,s:[
[R`L'acqua scorre veloce`,R`Un fiume veloce e uniforme ha divergenza nulla. Conta la velocità o la differenza tra entrata e uscita?`,0],
[R`L'acqua gira in un vortice`,R`La rotazione la misura un altro operatore, il rotore. Nella figura guarda il saldo attraverso il cerchio.`,0],
[R`Entra più acqua di quanta ne esca`,R`Quello è un pozzo. Con che segno lo indicheresti?`,0]],
a:[R`Muovi il cursore della figura e guarda il cerchietto.`,R`Divergenza: le frecce "divergono" dal punto.`,R`Positiva equivale a sorgente.`],
p:R`Divergenza positiva: il punto è una sorgente. È un bilancio locale, non una velocità.`},
{t:R`Che cosa afferma $\dfrac{\partial\rho}{\partial t}+\nabla\cdot\vec J=0$, con $\rho$ densità e $\vec J$ corrente?`,g:R`La quantità in un volume cambia solo se attraversa il bordo`,s:[
[R`La densità è costante nel tempo`,R`Lo sarebbe se $\nabla\cdot\vec J$ fosse zero. Se la corrente esce, che cosa fa $\rho$?`,1],
[R`Non c'è alcuna corrente`,R`La corrente può esserci: l'equazione la lega alla variazione di densità.`,1],
[R`La quantità si crea dove $\vec J$ è grande`,R`Se si creasse, a destra non ci sarebbe zero.`,1]],
a:[R`Porta la divergenza a destra: $\partial_t\rho=-\nabla\cdot\vec J$.`,R`Se la corrente esce ($\nabla\cdot\vec J>0$), $\rho$ diminuisce.`,R`Nulla si crea e nulla si distrugge: ci si sposta.`],
p:R`È la conservazione locale. Con quattro dimensioni diventa $\partial_\mu J^\mu=0$: la useremo per l'energia.`}],
m:[
{t:R`$\vec V=(x^2,\ xy,\ 3z)$. Quanto vale $\nabla\cdot\vec V$?`,g:R`$3x+3$`,s:[
[R`$(2x,\ x,\ 3)$`,R`Le tre derivate sono giuste, ma la divergenza è uno scalare. Che cosa devi farne?`,2],
[R`$2x+y+3$`,R`Per $V^y=xy$, rispetto a quale variabile devi derivare?`,2],
[R`$x^2+xy+3z$`,R`Hai sommato le componenti senza derivarle.`,2]],
a:[R`Ogni componente si deriva rispetto alla **sua** variabile.`,R`$\partial_x(x^2)=2x$, $\partial_y(xy)=x$, $\partial_z(3z)=3$.`,R`Somma.`],
p:R`$2x+x+3=3x+3$: un numero in ogni punto.`},
{t:R`Con $J^\mu=(c\rho,\vec J)$ e $x^0=ct$, come si scrive in una riga $\partial_t\rho+\nabla\cdot\vec J=0$?`,g:R`$\partial_\mu J^\mu=0$`,s:[
[R`$\partial_\mu J^\nu=0$`,R`Qui $\mu$ e $\nu$ sono liberi: sono 16 equazioni e ogni derivata sarebbe nulla. Ce ne serve una.`,2],
[R`$\partial^\mu J^\mu=0$`,R`La somma va fatta tra un indice alto e uno basso.`,2],
[R`$J_\mu J^\mu=0$`,R`Le derivate sono sparite.`,2]],
a:[R`$\partial_0=\frac1c\partial_t$ e $J^0=c\rho$.`,R`$\partial_0J^0=\partial_t\rho$.`,R`Aggiungi $\partial_iJ^i$ e usa la somma sugli indici.`],
p:R`$\partial_0J^0+\partial_iJ^i=0$: è una divergenza quadridimensionale. Una sola scrittura, valida per ogni osservatore inerziale.`}],
b:[
{t:R`In una stanza entrano 5 persone al minuto e ne escono 8. Come sono la "divergenza" del flusso e il numero di presenti?`,g:R`Positiva, e il numero cala`,s:[[R`Negativa, e il numero cala`,R`La divergenza conta l'uscita meno l'entrata.`],[R`Positiva, e il numero cresce`,R`Escono in più di quanti entrano.`],[R`Nulla, e il numero è costante`,R`Sarebbe così con 5 e 5.`]],
a:[R`Uscita netta: $8-5$.`],p:R`Uscita netta positiva, densità in calo: $\partial_t\rho=-\nabla\cdot\vec J$. Non conta quanto è veloce il flusso, ma il saldo.`},
{t:R`Un conto corrente perde 100 €. Se il denaro si conserva **localmente**, che cosa è successo?`,g:R`100 € sono passati attraverso il confine del conto`,s:[[R`100 € sono svaniti`,R`Allora non si conserverebbe.`],[R`100 € sono ricomparsi altrove senza passare da nessuna parte`,R`Il totale si conserverebbe, ma non localmente: serve un flusso.`],[R`La valuta è cambiata`,R`Il valore è diminuito: dove è andato?`]],
a:[R`Conservazione locale: ogni variazione ha un flusso al bordo.`],p:R`Variazione interna uguale al flusso entrante: è il senso di $\partial_t\rho+\nabla\cdot\vec J=0$.`},
{t:R`Per esteso, $\partial_iV^i$ (con $i=1,2,3$) è…`,g:R`$\partial_xV^x+\partial_yV^y+\partial_zV^z$`,s:[[R`$(\partial_xV^x,\partial_yV^y,\partial_zV^z)$`,R`L'indice ripetuto chiede di sommare: ne esce un numero solo.`],[R`$\partial_xV^y+\partial_yV^z+\partial_zV^x$`,R`Lo stesso indice sta sulla derivata e sulla componente.`],[R`$\partial_x\partial_y\partial_zV$`,R`Non è un prodotto di derivate.`]],
a:[R`Poni $i=1$, poi 2, poi 3, e somma.`],p:R`La divergenza è una contrazione: derivata con indice basso, vettore con indice alto. Il risultato è uno scalare.`}],
gen:[()=>{const a=caso(-4,5)||2,b=caso(-4,5)||3,c=caso(1,5);const s=a+b;return{t:R`$\vec V=(${a===1?'':a===-1?'-':a}x+${c}y,\ ${b===1?'':b===-1?'-':b}y)$. Quanto vale la divergenza, e il punto è…`,g:R`$${s}$: ${s>0?'una sorgente':s<0?'un pozzo':'né sorgente né pozzo'}`,s:[[R`$${s+c}$: ${s+c>0?'una sorgente':s+c<0?'un pozzo':'né sorgente né pozzo'}`,R`Il termine $${c}y$ sta nella componente $x$: derivandolo rispetto a $x$ che cosa dà?`,2],[R`$${s}$: ${s>0?'un pozzo':s<0?'una sorgente':'un vortice'}`,R`Il numero è giusto. Ora il segno: divergenza positiva vuol dire che esce o che entra?`,0],[R`$${a*b}$: ${a*b>0?'una sorgente':'un pozzo'}`,R`Le derivate si sommano, non si moltiplicano.`,2]],a:[R`$\partial_xV^x+\partial_yV^y$.`,R`$\partial_xV^x=${a}$ (il termine in $y$ non conta).`,R`$${a}+(${b})$, poi guarda il segno.`],p:R`$${a}+(${b})=${s}$. Positivo: esce più di quanto entra. Negativo: il contrario.`}}]},

{id:'rotore',parte:4,nome:'Rotore',f:R`(\nabla\times\vec V)_z=\partial_xV^y-\partial_yV^x`,pre:'derivate',
lez:R`Il **rotore** misura quanto un campo fa girare una piccola girandola immersa in lui: $$(\nabla\times\vec V)_z=\partial_xV^y-\partial_yV^x$$ e permutando gli indici si hanno le altre due componenti. È un vettore: la direzione è l'asse di rotazione. Un gradiente non ha mai rotore, perché le derivate parziali commutano: $\partial_x\partial_yf-\partial_y\partial_xf=0$. Per questo una forza conservativa $\vec F=-\nabla U$ soddisfa $\nabla\times\vec F=0$. Con gli indici il rotore è la combinazione **antisimmetrica** $\partial_iV_j-\partial_jV_i$: in 4 dimensioni è così che si scrive il campo elettromagnetico, e un'idea simile (derivare in due ordini e sottrarre) darà la curvatura.`,
i:[
{t:R`Una girandola è immersa in un fiume che scorre dritto, ma più veloce al centro che a riva. Messa tra riva e centro, gira?`,g:R`Sì: un lato è spinto più dell'altro`,s:[
[R`No: l'acqua scorre dritta`,R`Il rotore è locale. Confronta la spinta sulle due palette, una più vicina al centro e l'altra alla riva.`,0],
[R`No: per girare serve un vortice visibile`,R`Le linee di flusso possono essere dritte. Guarda la differenza di velocità tra i due lati.`,0],
[R`Sì, ma solo se l'acqua accelera nel tempo`,R`Il flusso può essere stazionario. Quello che conta è la variazione nello spazio.`,0]],
a:[R`Immagina le due palette opposte.`,R`Su quella verso il centro l'acqua è più veloce.`,R`Spinte diverse sui due lati fanno ruotare.`],
p:R`$\partial_yV^x\neq0$ basta per avere rotore. Non serve che le linee di flusso siano curve.`},
{t:R`Il campo di gravità di Newton è $\vec g=-\nabla\Phi$. Quanto vale il suo rotore, e che cosa significa?`,g:R`Zero: su un percorso chiuso il lavoro è nullo`,s:[
[R`Diverso da zero, perché i pianeti girano`,R`I pianeti girano per inerzia e attrazione, non perché il campo circoli. Quanto vale il rotore di un gradiente?`,1],
[R`Zero: il campo è uniforme`,R`Il campo cala come $1/r^2$, quindi non è uniforme. Da quale proprietà viene lo zero?`,1],
[R`Uguale alla densità di massa`,R`Alla densità è legata la **divergenza** di $\vec g$. Il rotore di un gradiente quanto fa?`,1]],
a:[R`Scrivi $\partial_xg^y-\partial_yg^x$ con $\vec g=-\nabla\Phi$.`,R`$-\partial_x\partial_y\Phi+\partial_y\partial_x\Phi$.`,R`Le derivate parziali commutano.`],
p:R`Rotore nullo equivale (in regioni semplici) all'esistenza di un potenziale. Salire e tornare al punto di partenza costa lavoro zero.`}],
m:[
{t:R`$\vec V=(-y,\ x,\ 0)$. Quanto vale $(\nabla\times\vec V)_z$?`,g:R`$2$`,s:[
[R`$0$`,R`Calcola con cura: $\partial_xV^y=1$ e $\partial_yV^x=-1$. Che cosa fa il meno?`,2],
[R`$1$`,R`Hai contato un solo termine. L'altro quanto vale?`,2],
[R`$x-y$`,R`Questa è la somma delle componenti. Devi derivarle in modo incrociato.`,2]],
a:[R`$\partial_xV^y-\partial_yV^x$.`,R`$V^y=x$, $V^x=-y$.`,R`$1-(-1)$.`],
p:R`È una rotazione rigida con velocità angolare 1, e il rotore è il doppio della velocità angolare. La divergenza invece è zero.`},
{t:R`Quale di queste identità è sempre vera, per $f$ regolare?`,g:R`$\nabla\times(\nabla f)=0$`,s:[
[R`$\nabla\cdot(\nabla f)=0$`,R`Questa è $\partial_x^2f+\partial_y^2f+\partial_z^2f$. Prova con $f=x^2$.`,1],
[R`$\nabla\times\vec V=0$ per ogni $\vec V$`,R`Prova con $\vec V=(-y,x,0)$.`,2],
[R`$\nabla(\nabla\cdot\vec V)=0$`,R`La divergenza può variare da punto a punto: il suo gradiente non è nullo.`,1]],
a:[R`Quale sfrutta $\partial_x\partial_y=\partial_y\partial_x$?`,R`Scrivi la componente $z$ del rotore di un gradiente.`,R`$\partial_x\partial_yf-\partial_y\partial_xf$.`],
p:R`Vale perché le derivate parziali commutano. Le derivate "covarianti", vedremo, non commutano: il resto sarà il tensore di Riemann.`}],
b:[
{t:R`Una paletta è spinta a destra in alto e, con la stessa intensità, a destra in basso. Che cosa fa la girandola?`,g:R`Viene trascinata senza girare`,s:[[R`Gira in senso orario`,R`Per girare serve una differenza tra sopra e sotto.`],[R`Gira in senso antiorario`,R`Per girare serve una differenza tra sopra e sotto.`],[R`Resta ferma`,R`È spinta a destra da entrambe le parti.`]],
a:[R`Confronta le due spinte.`],p:R`Conta la **differenza** di velocità tra i lati: se c'è, la girandola gira anche in un flusso dritto.`},
{t:R`Per $f=x^2y$, calcola $\partial_x\partial_yf$ e $\partial_y\partial_xf$.`,g:R`Entrambe $2x$`,s:[[R`$2x$ e $2y$`,R`$\partial_xf=2xy$: derivalo rispetto a $y$.`],[R`$2x$ e $-2x$`,R`Nessuna derivata introduce un segno meno.`],[R`Entrambe $2xy$`,R`Questa è solo $\partial_xf$: manca una derivata.`]],
a:[R`$\partial_yf=x^2$ e $\partial_xf=2xy$.`],p:R`L'ordine non conta: la differenza è zero. Per questo il rotore di un gradiente è nullo.`},
{t:R`Quanto vale $\partial_xV^y-\partial_yV^x$ se $V^x=3y$ e $V^y=5x$?`,g:R`$2$`,s:[[R`$8$`,R`C'è un meno tra i due termini.`],[R`$-2$`,R`L'ordine: prima $\partial_xV^y$.`],[R`$0$`,R`$\partial_x(5x)=5$ e $\partial_y(3y)=3$.`]],
a:[R`$5-3$.`],p:R`Derivate incrociate, poi differenza.`}],
gen:[()=>{let a=caso(-5,5),b=caso(-5,5);if(!a)a=1;if(!b)b=2;const T=(n,v)=>(n===1?'':n===-1?'-':n)+v;return{t:R`$\vec V=(${T(a,'y')},\ ${T(b,'x')},\ 0)$. Quanto vale la componente $z$ del rotore?`,g:R`$${b-a}$`,s:[[R`$${a+b}$`,R`Il rotore è una differenza: è ciò che lo distingue da una somma simmetrica.`,2],[R`$${a-b}$`,R`I termini sono giusti ma l'ordine è rovesciato: viene prima $\partial_xV^y$.`,2],[R`$0$`,R`Zero è la **divergenza** di questo campo. Qui le derivate sono incrociate.`,2]],a:[R`$(\nabla\times\vec V)_z=\partial_xV^y-\partial_yV^x$.`,R`$\partial_xV^y=${b}$, $\partial_yV^x=${a}$.`,R`$${b}-(${a})$.`],p:R`$${b}-(${a})=${b-a}$. ${a===b?'Rotore nullo: il campo è un gradiente, di $f='+T(a,'xy')+'$.':b>a?'Positivo: rotazione antioraria.':'Negativo: rotazione oraria.'}`}}]},

{id:'laplaciano',parte:4,nome:'Laplaciano e gravità di Newton',f:R`\nabla^2\Phi=4\pi G\rho`,pre:'divergenza',
lez:R`Il **laplaciano** è la divergenza del gradiente: $$\nabla^2f=\nabla\cdot\nabla f=\partial_x^2f+\partial_y^2f+\partial_z^2f$$ Confronta $f$ in un punto con la media attorno: se è zero, il valore coincide con la media dei vicini. Il potenziale di Newton fuori da una massa è $\Phi=-GM/r$, e la forza per unità di massa è $\vec g=-\nabla\Phi$. Con il teorema di Gauss si ottiene l'**equazione di Poisson** $$\nabla^2\Phi=4\pi G\rho$$ Dove c'è materia, $\rho>0$, il potenziale si incava. Dove è vuoto, $\nabla^2\Phi=0$, ma il campo può esserci lo stesso. L'equazione di Einstein sarà la sua erede: a sinistra derivate seconde della metrica, a destra la materia.`,
i:[
{t:R`Che cosa dice $\nabla^2\Phi=4\pi G\rho$ sulla gravità di Newton?`,g:R`La materia determina come si incurva il potenziale in quel punto`,s:[
[R`Il potenziale è proporzionale alla densità`,R`A essere proporzionale è una combinazione di derivate seconde. Fuori dalla Terra $\rho=0$: $\Phi$ è zero?`,0],
[R`Dove non c'è materia non c'è gravità`,R`La Luna sta nel vuoto eppure orbita. Che cosa vuol dire $\nabla^2\Phi=0$?`,0],
[R`La gravità si propaga alla velocità della luce`,R`Cerca una derivata rispetto al tempo nell'equazione. C'è?`,0]],
a:[R`A sinistra ci sono derivate seconde: una specie di incurvatura.`,R`A destra c'è la sorgente nello stesso punto.`,R`Fuori dalla materia la curvatura media è zero, ma $\Phi$ può variare.`],
p:R`Sorgente a destra, incurvatura del potenziale a sinistra. Non contiene il tempo: la gravità di Newton è istantanea, in conflitto con la relatività. Einstein deve ripararla.`},
{t:R`Nel vuoto $\nabla^2\Phi=0$. Allora il campo $\vec g$ nel vuoto…`,g:R`può essere diverso da zero`,s:[
[R`è zero`,R`Dal laplaciano nullo segue il gradiente nullo? Prova con $\Phi=-GM/r$.`,0],
[R`è uniforme`,R`Intorno alla Terra cala con la distanza, eppure lì è vuoto.`,0],
[R`non è definito`,R`I satelliti lo sentono benissimo.`,0]],
a:[R`Il laplaciano è la divergenza del campo (a meno del segno).`,R`Divergenza zero: nessuna sorgente in quel punto.`,R`L'acqua può scorrere anche dove non ci sono rubinetti.`],
p:R`Zero sorgenti qui non vuol dire zero campo qui. Allo stesso modo, in Einstein il vuoto avrà $R_{\mu\nu}=0$ ma potrà essere curvo.`}],
m:[
{t:R`Da $\Phi=-\dfrac{GM}{r}$ e $\vec g=-\nabla\Phi$, quanto vale la componente radiale di $\vec g$?`,g:R`$-\dfrac{GM}{r^2}$`,s:[
[R`$+\dfrac{GM}{r^2}$`,R`Verso l'esterno sarebbe repulsione. Conta i segni: due meno più quello della derivata di $1/r$.`,1],
[R`$-\dfrac{GM}{r}$`,R`Questo è il potenziale: manca la derivata.`,1],
[R`$\dfrac{2GM}{r^3}$`,R`Questa è legata alla derivata **seconda**: la ritroveremo nelle forze di marea.`,1]],
a:[R`Deriva $-GM\,r^{-1}$ rispetto a $r$.`,R`Ottieni $+GM/r^2$.`,R`Ora applica il meno di $\vec g=-\nabla\Phi$.`],
p:R`$\partial_r\Phi=+GM/r^2$, quindi $g_r=-GM/r^2$: verso il centro.`},
{t:R`Per un campo che dipende solo da $r$, $\nabla^2\Phi=\dfrac{1}{r^2}\dfrac{d}{dr}\left(r^2\dfrac{d\Phi}{dr}\right)$. Che cosa dà $\Phi=-\dfrac{GM}{r}$ per $r>0$?`,g:R`$0$`,s:[
[R`$-\dfrac{2GM}{r^3}$`,R`Questa è solo la derivata seconda $d^2\Phi/dr^2$. La formula ha $r^2$ dentro la parentesi.`,1],
[R`$4\pi GM$`,R`Questo è il flusso totale attraverso una sfera, non il laplaciano in un punto vuoto.`,2],
[R`$\dfrac{GM}{r^2}$`,R`Questa è la derivata prima. Moltiplicala per $r^2$: dipende ancora da $r$?`,1]],
a:[R`$d\Phi/dr=GM/r^2$.`,R`$r^2\cdot GM/r^2=GM$.`,R`La derivata di una costante.`],
p:R`$r^2\Phi'=GM$ è costante, la sua derivata è zero: soluzione del vuoto. Il legame con la dimensione 3 dello spazio è esattamente l'$1/r^2$.`}],
b:[
{t:R`In mezzo a un fiume lontano dalla sorgente, la divergenza è zero. L'acqua si muove?`,g:R`Sì, può scorrere`,s:[[R`No`,R`Divergenza zero: entra quanto esce. Ma entrare e uscire è muoversi.`],[R`Solo se c'è un vortice`,R`Basta che scorra uniforme.`],[R`Solo se la densità cambia`,R`Se entra quanto esce, la densità è costante, e l'acqua passa.`]],
a:[R`Entra quanto esce.`],p:R`Così è per la gravità nel vuoto: nessuna sorgente in quel punto, ma il campo c'è. Dove invece c'è materia, il laplaciano è $4\pi G\rho$.`},
{t:R`Quanto vale $\dfrac{d}{dr}\left(\dfrac1r\right)$?`,g:R`$-\dfrac{1}{r^2}$`,s:[[R`$\dfrac{1}{r^2}$`,R`$1/r$ cresce o decresce con $r$?`],[R`$\ln r$`,R`Questo è l'integrale.`],[R`$-\dfrac1r$`,R`$r^{-1}$: l'esponente scende di uno.`]],
a:[R`$r^{-1}\to-1\cdot r^{-2}$.`],p:R`Quindi $\frac{d}{dr}\left(-\frac{GM}{r}\right)=+\frac{GM}{r^2}$, e moltiplicando per $r^2$ resta la costante $GM$.`},
{t:R`Attraverso una sfera di raggio $r$ attorno a una massa, il flusso di $\vec g$ è campo per area: $\dfrac{GM}{r^2}\cdot4\pi r^2$. Dipende da $r$?`,g:R`No, vale $4\pi GM$ per ogni $r$`,s:[[R`Sì, diminuisce`,R`Semplifica $r^2$.`],[R`Sì, aumenta`,R`L'area cresce come $r^2$, ma il campo cala come $1/r^2$.`],[R`No, è nullo`,R`C'è massa all'interno: il flusso la conta.`]],
a:[R`Semplifica.`],p:R`Il flusso conta la massa racchiusa. Tra due sfere non c'è massa: il flusso netto è zero, e il laplaciano lì è zero.`}],
gen:[()=>{const a=caso(1,5),b=caso(1,5),c=caso(-6,-1);return{t:R`Quanto vale il laplaciano di $f=${a}x^2+${b}y^2${c}z^2$?`,g:R`$${2*(a+b+c)}$`,s:[[R`$${2*a}x+${2*b}y${2*c}z$`,R`Hai derivato una volta sola. Quante derivate servono?`,1],[R`$${a+b+c}$`,R`La derivata seconda di $x^2$ è 1 oppure 2?`,1],[R`$(${2*a},\ ${2*b},\ ${2*c})$`,R`Le derivate seconde sono giuste, ma il laplaciano è la divergenza del gradiente: che tipo di oggetto è?`,0]],a:[R`$\partial_x^2f+\partial_y^2f+\partial_z^2f$.`,R`$\partial_x^2(${a}x^2)=${2*a}$.`,R`$${2*a}+${2*b}${2*c}$.`],p:R`$${2*a}+${2*b}${2*c}=${2*(a+b+c)}$.${a+b+c===0?' Zero: potrebbe essere un potenziale nel vuoto.':''}`}}]}
);
