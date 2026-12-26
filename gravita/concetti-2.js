// Parte 2: il linguaggio dei tensori
CONCETTI.push(
{id:'indici',parte:1,nome:'Indici e somma di Einstein',f:R`A_\mu B^\mu=\sum_{\mu=0}^{3}A_\mu B^\mu`,pre:'intervallo',
lez:R`Un evento ha quattro coordinate: $x^\mu=(ct,x,y,z)$, con $\mu=0,1,2,3$ (l'apice è un'etichetta, non una potenza). **Convenzione di Einstein**: un indice che compare due volte in un termine, una volta in alto e una in basso, si somma da 0 a 3. $$A_\mu B^\mu=A_0B^0+A_1B^1+A_2B^2+A_3B^3$$ L'indice sommato è **muto**: puoi rinominarlo. Un indice che compare una volta è **libero**: deve comparire uguale, e alla stessa altezza, in ogni termine. $x'^\mu=\Lambda^\mu{}_\nu x^\nu$ sono quattro equazioni, ciascuna con quattro addendi.`,
i:[
{t:R`Perché conviene scrivere $x^\mu=(ct,x,y,z)$ anziché tenere tempo e spazio separati?`,g:R`Perché le trasformate di Lorentz mescolano le quattro componenti`,s:[
[R`Perché il tempo è uguale allo spazio in tutto`,R`Se fosse uguale in tutto, nell'intervallo avrebbe lo stesso segno. Che cosa succede però quando cambi osservatore?`,0],
[R`È solo un'abbreviazione, senza contenuto fisico`,R`Guarda $ct'=\gamma(ct-\beta x)$: nel tempo di uno entra lo spazio dell'altro.`,0],
[R`Perché la quarta dimensione è invisibile`,R`Il tempo lo misuri ogni giorno. La ragione sta nel cambio di riferimento.`,0]],
a:[R`Pensa a un vettore del piano: ruotando gli assi, $x$ e $y$ si mescolano.`,R`Che cosa mescola una trasformata di Lorentz?`,R`$x'^\mu=\Lambda^\mu{}_\nu x^\nu$: tutte e quattro insieme.`],
p:R`Come una rotazione mescola $x$ e $y$, Lorentz mescola $ct$ e $\vec x$: il vero oggetto è il quadrivettore.`},
{t:R`In un'equazione come $V^\mu=T^{\mu\nu}W_\nu$, che cosa ti dice l'indice **libero** $\mu$?`,g:R`Che sono quattro equazioni, una per ogni valore di $\mu$`,s:[
[R`Che si somma su $\mu$`,R`Si somma quando un indice compare due volte nello stesso termine. Quante volte c'è $\mu$ in ciascun membro?`,1],
[R`Che $\mu$ è un'incognita da trovare`,R`$\mu$ è un'etichetta che vale 0, 1, 2 o 3: scegli un valore e guarda che cosa ottieni.`,1],
[R`Che puoi sostituirlo con 1 senza perdere nulla`,R`Con $\mu=1$ hai un'equazione vera. Ma le altre?`,1]],
a:[R`Conta quante volte compare $\mu$ in ogni termine.`,R`Una volta sola per termine: è libero. Fissa $\mu=0$ e leggi.`,R`Per ogni valore di $\mu$ hai un'equazione diversa.`],
p:R`Indice libero, una famiglia di equazioni. Indice muto ($\nu$), una somma dentro ciascuna.`}],
m:[
{t:R`Quale di queste scritture è **corretta** secondo la convenzione?`,g:R`$V^\mu=\Lambda^\mu{}_\nu W^\nu$`,s:[
[R`$V^\mu=\Lambda^\nu{}_\mu W^\mu$`,R`A destra $\mu$ compare due volte ed è sommato, mentre $\nu$ resta libero. A sinistra chi è libero?`,1],
[R`$V^\mu=\Lambda^\mu{}_\mu W^\mu$`,R`Qui $\mu$ compare tre volte in un termine: chi si somma con chi?`,2],
[R`$V^\mu=W_\mu$`,R`Le etichette coincidono, ma le altezze? Alto e basso, vedremo, si trasformano in modo diverso.`,1]],
a:[R`Controlla: ogni indice compare una volta (libero) o due (uno alto, uno basso).`,R`Gli indici liberi devono coincidere a sinistra e a destra, altezza compresa.`,R`Cerca quella in cui $\nu$ è sommato e $\mu$ è libero in alto da entrambe le parti.`],
p:R`$\mu$ libero in alto nei due membri, $\nu$ muto. È la grammatica che renderà quasi automatiche le equazioni tensoriali.`},
{t:R`Quale espressione equivale ad $A_\mu B^\mu+C_\nu B^\nu$?`,g:R`$(A_\lambda+C_\lambda)B^\lambda$`,s:[
[R`$(A_\mu+C_\nu)B^\mu$`,R`Nella parentesi sommi componenti con etichette diverse, e $\nu$ resta spaiato.`,2],
[R`$A_\mu C_\nu B^\mu B^\nu$`,R`Questo è il prodotto delle due somme, non la somma.`,0],
[R`Non si può semplificare: gli indici sono diversi`,R`Se l'indice è sommato, il suo nome conta? Prova a chiamarlo in un altro modo.`,2]],
a:[R`Gli indici muti si possono rinominare.`,R`$C_\nu B^\nu=C_\mu B^\mu$: stessa somma.`,R`Raccogli $B$, con un nome qualsiasi per l'indice.`],
p:R`Un indice muto è come la variabile di integrazione: il nome è irrilevante. Rinominare e raccogliere sarà il gesto più comune nei calcoli tensoriali.`}],
b:[
{t:R`Con $ct'=\gamma(ct-\beta x)$, se cambio osservatore la componente temporale $x'^0$ dipende da…`,g:R`$x^0$ e $x^1$ insieme`,s:[[R`solo $x^0$`,R`Nella formula c'è anche $\beta x$.`],[R`solo $x^1$`,R`Nella formula c'è anche $ct$.`],[R`né $x^0$ né $x^1$`,R`Rileggi il membro di destra.`]],
a:[R`$x^0=ct$, $x^1=x$.`],p:R`$x'^0=\Lambda^0{}_0x^0+\Lambda^0{}_1x^1$: una somma, cioè $\Lambda^0{}_\nu x^\nu$.`},
{t:R`In $A^\mu{}_\nu B^\nu$, quale indice è sommato e quale libero?`,g:R`$\nu$ sommato, $\mu$ libero`,s:[[R`$\mu$ sommato, $\nu$ libero`,R`Conta le ripetizioni: chi compare due volte?`],[R`Entrambi sommati`,R`$\mu$ compare una volta sola.`],[R`Entrambi liberi`,R`$\nu$ compare in basso su $A$ e in alto su $B$.`]],
a:[R`Sommato è quello che compare due volte.`],p:R`Il risultato ha solo $\mu$ in alto: quattro componenti, come un vettore.`},
{t:R`$\sum_\mu A_\mu B^\mu$ e $\sum_\nu A_\nu B^\nu$ sono…`,g:R`la stessa cosa`,s:[[R`diverse, perché $\mu\neq\nu$`,R`Scrivi per esteso le due somme e confrontale.`],[R`uguali solo se $A=B$`,R`Scrivile per esteso: serve qualche ipotesi?`],[R`opposte`,R`Non compare nessun segno meno.`]],
a:[R`Entrambe valgono $A_0B^0+A_1B^1+A_2B^2+A_3B^3$.`],p:R`L'indice muto è interno alla somma. Per questo non può comparire tre volte: non si capirebbe la coppia.`}],
gen:[()=>{const A=[0,0,0,0].map(()=>caso(-3,4)),B=[0,0,0,0].map(()=>caso(-3,4));const s=A.reduce((q,a,i)=>q+a*B[i],0),m=s-2*A[0]*B[0],v=s-A[0]*B[0];const S=x=>x<0?`(${x})`:x;return{t:R`Se $A_\mu=(${A})$ e $B^\mu=(${B})$, quanto vale $A_\mu B^\mu$?`,g:R`$${s}$`,s:[[R`$${m}$`,R`Hai messo un meno davanti al termine 0. Ma qui un indice è già in basso: il segno è già incorporato. Scriviamo la somma per esteso.`,2],[R`$${v}$`,R`Manca un addendo: da quale valore parte $\mu$?`,2],[R`$(${A.map((a,i)=>a*B[i])})$`,R`Questi sono i quattro prodotti. L'indice ripetuto che cosa ti chiede di farne?`,1]],a:[R`$\mu$ è ripetuto: si somma da 0 a 3.`,R`$A_0B^0=${S(A[0])}\cdot${S(B[0])}=${A[0]*B[0]}$. Continua.`,R`Addendi: $${A.map((a,i)=>a*B[i]).join(',\\ ')}$.`],p:R`$${A.map((a,i)=>S(a*B[i])).join('+')}=${s}$. Il risultato non ha indici: è uno scalare.`}}]},

{id:'covettori',parte:1,nome:'Indici in alto e in basso',f:R`V'^\mu=\frac{\partial x'^\mu}{\partial x^\nu}V^\nu`,pre:'indici',
lez:R`Cambiando coordinate da $x$ a $x'$, uno spostamento segue la regola della catena: $$dx'^\mu=\frac{\partial x'^\mu}{\partial x^\nu}dx^\nu$$ Ciò che si trasforma così è un vettore **controvariante**: indice in alto. Il gradiente segue la catena inversa: $$\partial'_\mu f=\frac{\partial x^\nu}{\partial x'^\mu}\partial_\nu f$$ Ciò che si trasforma così è un **covettore**: indice in basso. Le due matrici sono inverse, quindi $W_\mu V^\mu$ è invariante: ecco perché si somma sempre un indice alto con uno basso. Esempio: passando da metri a centimetri uno spostamento si moltiplica per 100, un gradiente (gradi al metro) si divide per 100.`,
i:[
{t:R`Misuri in centimetri anziché in metri. Come cambiano i numeri di uno **spostamento** e di un **gradiente** di temperatura (°C per unità di lunghezza)?`,g:R`Lo spostamento si moltiplica per 100, il gradiente si divide per 100`,s:[
[R`Entrambi si moltiplicano per 100`,R`Una parete scalda di 5 °C in un metro. Quanti gradi in un solo centimetro?`,0],
[R`Lo spostamento si divide per 100, il gradiente si moltiplica`,R`2 metri quanti centimetri sono? Comincia da lì.`,0],
[R`Non cambia nulla: la fisica è la stessa`,R`La fisica non cambia, ma i numeri che la descrivono sì. In che modo?`,0]],
a:[R`2 m = 200 cm.`,R`5 °C al metro sono 0,05 °C al centimetro.`,R`Uno sale, l'altro scende dello stesso fattore.`],
p:R`Variano in modo opposto: controvariante (alto) e covariante (basso). Il loro prodotto, la variazione di temperatura, non cambia.`},
{t:R`Perché nella convenzione si somma sempre un indice alto con uno basso, e non due alti?`,g:R`Perché solo così il risultato non dipende dalle coordinate`,s:[
[R`È una scelta tipografica`,R`Prova: raddoppia tutte le coordinate. Che cosa fa la somma di due oggetti che raddoppiano entrambi?`,1],
[R`Perché due indici alti danno sempre zero`,R`Un numero diverso da zero lo ottieni comunque. Ma è lo stesso per tutti?`,1],
[R`Perché quelli bassi sono negativi`,R`L'altezza dell'indice non è un segno: indica come le componenti si trasformano.`,1]],
a:[R`Pensa al cambio di unità della domanda metri e centimetri.`,R`Un fattore $k$ per uno, un fattore $1/k$ per l'altro.`,R`Nel prodotto i fattori si cancellano.`],
p:R`Le due matrici di trasformazione sono inverse e si annullano: $W'_\mu V'^\mu=W_\nu V^\nu$. Uno scalare vero.`}],
m:[
{t:R`Per la regola della catena, come si trasforma $\partial_\nu f=\dfrac{\partial f}{\partial x^\nu}$ nelle coordinate $x'$?`,g:R`$\partial'_\mu f=\dfrac{\partial x^\nu}{\partial x'^\mu}\,\partial_\nu f$`,s:[
[R`$\partial'_\mu f=\dfrac{\partial x'^\mu}{\partial x^\nu}\,\partial_\nu f$`,R`Guarda gli indici: a destra $\mu$ è in alto, a sinistra in basso, e $\nu$ è due volte in basso.`,2],
[R`$\partial'_\mu f=\partial_\mu f$`,R`$f$ è uno scalare, ma la sua pendenza per unità di coordinata cambia con l'unità.`,0],
[R`$\partial'_\mu f=\dfrac{\partial x^\mu}{\partial x'^\nu}\,\partial_\nu f$`,R`La matrice è quella giusta, ma gli indici sono scambiati. Chi deve restare libero?`,2]],
a:[R`$f$ dipende da $x'$ attraverso le $x$.`,R`In una dimensione: $\frac{df}{dx'}=\frac{dx}{dx'}\frac{df}{dx}$.`,R`In più dimensioni si somma su tutte le $x^\nu$.`],
p:R`È la catena pura. Un indice "alto a denominatore" conta come basso: gli indici tornano da soli.`},
{t:R`Quanto vale $\dfrac{\partial x'^\mu}{\partial x^\nu}\dfrac{\partial x^\nu}{\partial x'^\lambda}$ (somma su $\nu$)?`,g:R`$\delta^\mu_\lambda$`,s:[
[R`$4$`,R`Verrebbe 4 se fosse sommato anche $\mu=\lambda$. Qui $\mu$ e $\lambda$ sono liberi.`,2],
[R`$1$ per ogni $\mu$ e $\lambda$`,R`È la derivata di $x'^\mu$ rispetto a $x'^\lambda$. Se $\mu\ne\lambda$ sono coordinate indipendenti: quanto vale?`,2],
[R`$0$`,R`Quanto vale $\partial x'^1/\partial x'^1$?`,2]],
a:[R`È la catena che porta da $x'$ a $x$ e torna a $x'$.`,R`Il risultato è $\dfrac{\partial x'^\mu}{\partial x'^\lambda}$.`,R`Vale 1 se $\mu=\lambda$, 0 altrimenti.`],
p:R`Le due matrici sono inverse. Da qui $W'_\mu V'^\mu=\delta^\nu_\lambda W_\nu V^\lambda=W_\nu V^\nu$: l'invarianza della contrazione.`}],
b:[
{t:R`Una stanza passa da 20 °C a 25 °C in 1 metro. Quanto vale il gradiente in °C per centimetro?`,g:R`0,05`,s:[[R`500`,R`500 °C in un centimetro? Controlla che in 100 cm si faccia 5 °C.`],[R`5`,R`Questo è per metro.`],[R`0,2`,R`Hai diviso 20 per 100: serve la variazione.`]],
a:[R`5 °C divisi in 100 cm.`],p:R`Unità più piccola: spostamenti più grandi come numero, gradienti più piccoli.`},
{t:R`Cambi coordinate e $V$ diventa $3V$, $W$ diventa $\frac13W$. Quali tra $VW$, $VV$, $WW$ non cambiano?`,g:R`Solo $VW$`,s:[[R`Tutti`,R`$VV\to9VV$.`],[R`Solo $VV$`,R`$3\cdot3=9$, non 1.`],[R`Nessuno`,R`Calcola $3\cdot\frac13$.`]],
a:[R`Moltiplica i fattori in ciascun caso.`],p:R`Alto con basso: i fattori si cancellano e il risultato vale per tutti.`},
{t:R`Per $y=2x$, quanto valgono $\dfrac{dy}{dx}$ e $\dfrac{dx}{dy}$, e il loro prodotto?`,g:R`$2$, $\frac12$, prodotto $1$`,s:[[R`$2$, $2$, prodotto $4$`,R`Ricava $x$ in funzione di $y$ e deriva.`],[R`$2$, $-2$, prodotto $-4$`,R`$x=y/2$: non ci sono segni negativi.`],[R`$2$, $\frac12$, prodotto $0$`,R`$2\cdot\frac12$.`]],
a:[R`$x=y/2$.`],p:R`Le derivate di andata e ritorno sono inverse. In più dimensioni sono matrici inverse, e il prodotto è l'identità $\delta^\mu_\lambda$: 1 sulla diagonale, 0 fuori.`}],
gen:[()=>{const k=caso(2,9),h=caso(2,9),v=caso(1,6)*k*h,w=caso(1,6)*k*h;if(k===h&&0)return;return{t:R`Nuove coordinate: $x'=${k}x$, $y'=\tfrac{y}{${h}}$. Un vettore ha $V^\mu=(${v},${v})$ e un covettore $W_\mu=(${w},${w})$. Quanto valgono $V'^\mu$ e $W'_\mu$?`,g:R`$V'=(${v*k},\ ${v/h}),\quad W'=(${w/k},\ ${w*h})$`,s:[[R`$V'=(${v*k},\ ${v/h}),\quad W'=(${w*k},\ ${w/h})$`,R`Li hai trasformati allo stesso modo. Se fosse così, $W_\mu V^\mu$ resterebbe uguale?`,1],[R`$V'=(${v/k},\ ${v*h}),\quad W'=(${w*k},\ ${w/h})$`,R`Le regole sono scambiate: uno spostamento $dx$ quanto diventa, se $x'=${k}x$?`,0],[R`$V'=(${v},\ ${v}),\quad W'=(${w},\ ${w})$`,R`Il vettore come freccia non cambia, ma le componenti dipendono dalle coordinate.`,0]],a:[R`$V'^\mu=\frac{\partial x'^\mu}{\partial x^\nu}V^\nu$: calcola le derivate.`,R`$\frac{\partial x'}{\partial x}=${k}$, $\frac{\partial y'}{\partial y}=\tfrac1{${h}}$.`,R`Per $W$ usa le derivate inverse: $\tfrac1{${k}}$ e $${h}$.`],p:R`Verifica: $W'_\mu V'^\mu=${w/k}\cdot${v*k}+${w*h}\cdot${v/h}=${2*v*w}=W_\mu V^\mu$. Invariante.`}}]},

{id:'metrica',parte:1,nome:'La metrica alza e abbassa',f:R`V_\mu=g_{\mu\nu}V^\nu`,pre:'covettori',
lez:R`La **metrica** $g_{\mu\nu}$ trasforma componenti in lunghezze: $ds^2=g_{\mu\nu}dx^\mu dx^\nu$. Nello spaziotempo piatto è $$\eta_{\mu\nu}=\mathrm{diag}(-1,1,1,1)$$ Con lei si abbassa un indice, $V_\mu=g_{\mu\nu}V^\nu$, e con l'inversa si alza, $V^\mu=g^{\mu\nu}V_\nu$, dove $g^{\mu\lambda}g_{\lambda\nu}=\delta^\mu_\nu$. Con $\eta$: $V_0=-V^0$, $V_i=V^i$. Il prodotto scalare è $$A\cdot B=g_{\mu\nu}A^\mu B^\nu=A_\mu B^\mu$$ La metrica è simmetrica: in 4 dimensioni ha 10 componenti indipendenti. In relatività generale $g_{\mu\nu}$ diventa una funzione del punto: sarà il campo gravitazionale.`,
i:[
{t:R`Che cosa contiene, in sostanza, la metrica $g_{\mu\nu}$?`,g:R`La regola per ricavare distanze e tempi dalle coordinate`,s:[
[R`Le coordinate dei punti`,R`Le coordinate sono etichette, come numeri civici. Chi dice quanti metri ci sono tra il 3 e il 5?`,0],
[R`Le forze che agiscono in quel punto`,R`In $ds^2=g_{\mu\nu}dx^\mu dx^\nu$ non compare nessuna forza. Che cosa calcola?`,0],
[R`La velocità dell'osservatore`,R`La metrica non riguarda un osservatore particolare. Guarda $ds^2$.`,0]],
a:[R`Guarda la formula $ds^2=g_{\mu\nu}dx^\mu dx^\nu$.`,R`A destra entrano differenze di coordinate; a sinistra esce…`,R`…una distanza (o un tempo proprio) al quadrato.`],
p:R`Le coordinate sono solo etichette; la metrica dice quanto è lungo davvero un passo.`},
{t:R`$V^\mu$ e $V_\mu=g_{\mu\nu}V^\nu$: che relazione c'è?`,g:R`Sono due descrizioni dello stesso oggetto`,s:[
[R`Sono due vettori fisici diversi`,R`Se conosci $V^\mu$ e la metrica, $V_\mu$ aggiunge informazioni nuove?`,1],
[R`Hanno sempre le stesse componenti`,R`Prova con $\eta=\mathrm{diag}(-1,1,1,1)$ e $V^\mu=(5,0,0,0)$.`,1],
[R`$V_\mu$ è sempre l'opposto di $V^\mu$`,R`Con $\eta$ cambia segno una sola componente. Quale?`,1]],
a:[R`Dall'uno passi all'altro con $g_{\mu\nu}$, e torni indietro con $g^{\mu\nu}$.`,R`Nessuna informazione si perde o si aggiunge.`,R`Però i numeri, in generale, sono diversi.`],
p:R`Stesso oggetto geometrico, componenti diverse. La metrica è il dizionario.`}],
m:[
{t:R`Quanto vale $g_{\mu\nu}g^{\mu\nu}$ in uno spaziotempo a 4 dimensioni?`,g:R`$4$`,s:[
[R`$1$`,R`Una matrice per la sua inversa dà l'identità. Ma qui sono sommati **entrambi** gli indici: che cosa sommi dell'identità?`,2],
[R`$2$`,R`$2$ è la traccia della matrice $\eta$ da sola: $-1+1+1+1$. Qui c'è anche l'inversa.`,2],
[R`$\delta^\mu_\nu$`,R`Restano indici liberi? In $g_{\mu\nu}g^{\mu\nu}$ sono tutti accoppiati.`,2]],
a:[R`Prima contrai un solo indice: $g_{\mu\nu}g^{\mu\lambda}=\delta^\lambda_\nu$.`,R`Poi poni $\lambda=\nu$ e somma.`,R`$\delta^\nu_\nu=1+1+1+1$.`],
p:R`$\delta^\nu_\nu$ è il numero di dimensioni. Servirà per fare la traccia dell'equazione di Einstein.`},
{t:R`Quale espressione equivale ad $A_\mu B^\mu$?`,g:R`$A^\mu B_\mu$`,s:[
[R`$A^\mu B^\mu$`,R`Due indici alti non si contraggono. Con $\eta$, che fine fa il segno meno?`,1],
[R`$-A^\mu B_\mu$`,R`Il segno del termine 0 compare in tutte e due le scritture. Scrivi $A_\mu=g_{\mu\nu}A^\nu$.`,1],
[R`$g^{\mu\nu}A^\mu B^\nu$`,R`Ora $\mu$ e $\nu$ stanno tutti in alto. Quale metrica si contrae con vettori alti?`,1]],
a:[R`Scrivi $A_\mu=g_{\mu\nu}A^\nu$.`,R`$g_{\mu\nu}A^\nu B^\mu$: ora associa $g$ a $B$.`,R`$g_{\mu\nu}B^\mu=B_\nu$, perché $g$ è simmetrica.`],
p:R`$A_\mu B^\mu=g_{\mu\nu}A^\nu B^\mu=A^\nu B_\nu$. In una contrazione si può alzare un indice abbassando il compagno.`}],
b:[
{t:R`Su una carta geografica, un grado di longitudine vale 111 km all'equatore e molti meno a Roma. Che cosa serve, oltre alle coordinate, per avere le distanze?`,g:R`Una regola che dipende dal punto`,s:[[R`Nulla: bastano le differenze di gradi`,R`Lo stesso grado vale lunghezze diverse a latitudini diverse.`],[R`Un fattore unico per tutta la carta`,R`111 km va bene all'equatore ma non a Roma.`],[R`La velocità del viaggiatore`,R`La distanza tra due città non dipende da chi viaggia.`]],
a:[R`Il fattore cambia con la latitudine.`],p:R`Quella regola è la metrica: $ds^2=g_{\mu\nu}(x)\,dx^\mu dx^\nu$.`},
{t:R`Con $\eta=\mathrm{diag}(-1,1,1,1)$ e $V^\mu=(5,2,0,0)$, quanto vale $V_\mu$?`,g:R`$(-5,2,0,0)$`,s:[[R`$(5,2,0,0)$`,R`$V_0=\eta_{00}V^0$: quanto vale $\eta_{00}$?`],[R`$(-5,-2,0,0)$`,R`Il meno sta solo in $\eta_{00}$.`],[R`$(5,-2,0,0)$`,R`Questa è la convenzione opposta $(+,-,-,-)$, usata in altri libri.`]],
a:[R`Moltiplica ogni componente per l'elemento diagonale.`],p:R`Cambia segno solo la componente temporale. Quindi $V_\mu V^\mu=-25+4$: il meno dell'intervallo è nascosto nell'indice basso.`},
{t:R`Quanto vale $\delta^\mu_\mu$ in 4 dimensioni?`,g:R`$4$`,s:[[R`$1$`,R`L'indice è ripetuto: si somma su $\mu=0,1,2,3$.`],[R`$0$`,R`Ogni elemento diagonale vale 1.`],[R`$16$`,R`16 sono gli elementi della matrice, ma solo 4 sono non nulli.`]],
a:[R`$\delta^0_0+\delta^1_1+\delta^2_2+\delta^3_3$.`],p:R`È la traccia dell'identità, cioè il numero di dimensioni.`}],
gen:[()=>{const a=caso(1,6),b=caso(1,6),c=caso(1,6),d=caso(1,6);const g=-a*c+b*d;return{t:R`Nello spaziotempo piatto $A^\mu=(${a},${b},0,0)$ e $B^\mu=(${c},${d},0,0)$. Quanto vale $A_\mu B^\mu$?`,g:R`$${g}$`,s:[[R`$${a*c+b*d}$`,R`È il prodotto scalare euclideo. Prima di sommare devi abbassare l'indice di $A$: che cosa cambia?`,1],[R`$${a*c-b*d}$`,R`Il segno è rovesciato: nella nostra convenzione chi porta il meno?`,1],[R`$${-a*c-b*d}$`,R`Hai cambiato segno a tutte le componenti: $\eta$ ne cambia una sola.`,1]],a:[R`$A_\mu=\eta_{\mu\nu}A^\nu$.`,R`$A_\mu=(-${a},${b},0,0)$.`,R`$-${a}\cdot${c}+${b}\cdot${d}$.`],p:R`$A_\mu B^\mu=-${a*c}+${b*d}=${g}$.`}},
()=>{const r=caso(2,6),a=caso(1,5),b=caso(1,5);return{t:R`Nel piano in coordinate polari $g_{rr}=1$, $g_{\varphi\varphi}=r^2$. Nel punto $r=${r}$ un vettore ha $V^r=${a}$, $V^\varphi=${b}$. Quanto vale $V_\varphi$?`,g:R`$${r*r*b}$`,s:[[R`$${b}$`,R`Uguali sarebbero solo con $g_{\varphi\varphi}=1$. Qui quanto vale la metrica?`,1],[R`$${r*b}$`,R`Hai usato $r$: nella metrica compare $r^2$.`,1],[R`$\tfrac{${b}}{${r*r}}$`,R`Hai diviso: così si alza un indice, con la metrica inversa.`,1]],a:[R`$V_\varphi=g_{\varphi\nu}V^\nu$.`,R`La metrica è diagonale: resta $g_{\varphi\varphi}V^\varphi$.`,R`$g_{\varphi\varphi}=${r}^2=${r*r}$.`],p:R`$V_\varphi=r^2V^\varphi=${r*r}\cdot${b}=${r*r*b}$. Qui la metrica dipende dal punto anche se lo spazio è piatto.`}}]},

{id:'tensori',parte:1,nome:'Tensori ed equazioni tensoriali',f:R`T'^{\mu\nu}=\frac{\partial x'^\mu}{\partial x^\alpha}\frac{\partial x'^\nu}{\partial x^\beta}T^{\alpha\beta}`,pre:'metrica',
lez:R`Un **tensore** è un oggetto le cui componenti si trasformano con una matrice per ogni indice: quella diretta per gli indici alti, l'inversa per quelli bassi. $$T'^\mu{}_\nu=\frac{\partial x'^\mu}{\partial x^\alpha}\frac{\partial x^\beta}{\partial x'^\nu}T^\alpha{}_\beta$$ La trasformazione è lineare e omogenea: se un tensore è **zero** in un sistema di coordinate, è zero in tutti. Quindi se $A^{\mu\nu}=B^{\mu\nu}$ vale per un osservatore, $A-B=0$ vale per tutti. È lo strumento di Einstein: una legge scritta come uguaglianza di tensori ha la stessa forma per chiunque. **Contrarre** un indice alto con uno basso toglie due indici e dà ancora un tensore.`,
i:[
{t:R`Dimostri che $A_{\mu\nu}=B_{\mu\nu}$ (tensori) usando le coordinate più comode che hai. Che cosa puoi concludere?`,g:R`Vale in tutti i sistemi di coordinate`,s:[
[R`Vale solo in quelle coordinate`,R`Considera $C=A-B$, tutto zero. Applica la legge di trasformazione a una tabella di zeri.`,0],
[R`Vale in tutti i riferimenti inerziali, ma non in quelli accelerati`,R`La legge di trasformazione con le derivate parziali vale per coordinate qualsiasi. Che cosa fa allo zero?`,0],
[R`Vale se la metrica è piatta`,R`La trasformazione dei tensori non usa la metrica. Riparti dal caso $C=A-B$.`,0]],
a:[R`Poni $C_{\mu\nu}=A_{\mu\nu}-B_{\mu\nu}$.`,R`$C'$ è una somma di termini, ciascuno proporzionale a qualche $C$.`,R`Se tutti i $C$ sono zero, $C'$ è zero.`],
p:R`Un tensore nullo è nullo per tutti. È il trucco più usato in relatività generale: dimostra nelle coordinate comode, concludi ovunque.`},
{t:R`Perché Einstein voleva scrivere le leggi della fisica come equazioni tra tensori?`,g:R`Perché mantengano la stessa forma per ogni osservatore`,s:[
[R`Perché le grandezze abbiano lo stesso valore per tutti`,R`Le componenti cambiano eccome, da un osservatore all'altro. Che cosa resta uguale?`,1],
[R`Perché i conti siano più facili`,R`Magari! I conti spesso si complicano. Il vantaggio è un altro: chi garantisce che la legge valga anche per te?`,0],
[R`Perché le coordinate giuste sono quelle inerziali`,R`È quasi il contrario: con i tensori nessuna coordinata è privilegiata.`,0]],
a:[R`Pensa al principio di relatività, esteso a tutti gli osservatori.`,R`Se i due membri si trasformano allo stesso modo, l'uguaglianza sopravvive.`,R`Le componenti cambiano, la forma dell'equazione no.`],
p:R`Si chiama **covarianza generale**: i due membri cambiano insieme e l'equazione resta la stessa.`}],
m:[
{t:R`Come si trasforma $T_{\mu\nu}$, con due indici in basso?`,g:R`$T'_{\mu\nu}=\dfrac{\partial x^\alpha}{\partial x'^\mu}\dfrac{\partial x^\beta}{\partial x'^\nu}T_{\alpha\beta}$`,s:[
[R`$T'_{\mu\nu}=\dfrac{\partial x'^\alpha}{\partial x^\mu}\dfrac{\partial x'^\beta}{\partial x^\nu}T_{\alpha\beta}$`,R`Quali coordinate deve avere l'indice libero di $T'$: quelle con l'apice o senza?`,1],
[R`$T'_{\mu\nu}=\dfrac{\partial x^\alpha}{\partial x'^\mu}T_{\alpha\nu}$`,R`Hai trasformato un solo indice. L'altro è rimasto nelle vecchie coordinate.`,1],
[R`$T'_{\mu\nu}=\dfrac{\partial x^\alpha}{\partial x'^\mu}+\dfrac{\partial x^\beta}{\partial x'^\nu}+T_{\alpha\beta}$`,R`Somme e indici non tornano: $\alpha$ è libero in un solo addendo. Quante matrici per quanti indici?`,1]],
a:[R`Una matrice per ogni indice.`,R`Gli indici bassi usano la matrice del gradiente: vecchie coordinate sopra, nuove sotto.`,R`Controlla: $\alpha$ e $\beta$ sommati, $\mu$ e $\nu$ liberi in basso.`],
p:R`Ogni indice basso si trasforma come un gradiente. La grammatica degli indici ti costringe alla formula corretta.`},
{t:R`Quale di queste può essere una legge fisica scritta correttamente come equazione tensoriale?`,g:R`$F^{\mu\nu}U_\nu=k\,A^\mu$`,s:[
[R`$F^{\mu\nu}U_\nu=k\,A_\mu$`,R`A sinistra $\mu$ è in alto, a destra in basso. I due membri si trasformano allo stesso modo?`,2],
[R`$F^{\mu\nu}U_\nu=k\,A^{\mu\nu}$`,R`Conta gli indici liberi a sinistra: $\nu$ è libero?`,2],
[R`$F^{\mu\nu}+U^\mu=0$`,R`Puoi sommare una tabella $4\times4$ e una lista di 4 numeri?`,2]],
a:[R`Elenca gli indici liberi di ogni termine.`,R`A sinistra, in $F^{\mu\nu}U_\nu$, l'unico libero è $\mu$, in alto.`,R`Il membro di destra deve avere esattamente $\mu$ in alto.`],
p:R`Stessi indici liberi alla stessa altezza in ogni termine: allora l'equazione resta vera in ogni riferimento. Questa somiglia alla forza di Lorentz.`}],
b:[
{t:R`Una trasformazione lineare manda ogni componente in $C'=a\,C_1+b\,C_2$. Se $C_1=C_2=0$, quanto vale $C'$?`,g:R`$0$, qualunque siano $a$ e $b$`,s:[[R`$a+b$`,R`$a\cdot0+b\cdot0$.`],[R`Dipende da $a$ e $b$`,R`Qualunque numero moltiplicato per zero…`],[R`Non si può sapere`,R`Hai tutti i dati: sostituisci.`]],
a:[R`Sostituisci gli zeri.`],p:R`È il motivo per cui un'uguaglianza tra tensori vale per tutti oppure per nessuno.`},
{t:R`Quante matrici $\frac{\partial x}{\partial x'}$ o $\frac{\partial x'}{\partial x}$ servono per trasformare un tensore con 3 indici?`,g:R`3`,s:[[R`1`,R`Una bastava per i vettori, che hanno un indice.`],[R`9`,R`Una per ogni indice, non per ogni coppia.`],[R`Nessuna`,R`Nessuna per uno scalare, che non ha indici.`]],
a:[R`Una per indice.`],p:R`Le componenti cambiano, dunque, con una matrice per indice: quella con le nuove coordinate sotto per gli indici bassi, sopra per quelli alti.`},
{t:R`In $T^{\mu\nu}W_\nu$ quali indici restano liberi?`,g:R`Solo $\mu$, in alto`,s:[[R`$\mu$ e $\nu$`,R`$\nu$ è ripetuto: viene sommato e sparisce.`],[R`Solo $\nu$`,R`$\nu$ compare due volte. Chi compare una volta?`],[R`Nessuno`,R`Per restare senza indici servirebbe contrarre anche $\mu$.`]],
a:[R`L'indice ripetuto è muto.`],p:R`Il risultato è un vettore. Può essere uguagliato solo a un altro oggetto con $\mu$ in alto.`}],
gen:[()=>{const casi=[[R`R^{\lambda}{}_{\mu\lambda\nu}`,R`2 bassi ($\mu,\nu$)`,[R`4: uno alto e tre bassi`,R`1 alto ($\lambda$)`,R`3 bassi ($\mu,\lambda,\nu$)`]],[R`g^{\mu\nu}R_{\mu\nu}`,R`nessuno: è uno scalare`,[R`4: due alti e due bassi`,R`2 alti ($\mu,\nu$)`,R`2 bassi ($\mu,\nu$)`]],[R`T^{\mu\nu}g_{\nu\lambda}`,R`1 alto ($\mu$) e 1 basso ($\lambda$)`,[R`2 alti ($\mu,\nu$)`,R`nessuno: è uno scalare`,R`4: due alti e due bassi`]],[R`A^{\mu}B_{\nu}C^{\nu}`,R`1 alto ($\mu$)`,[R`2 alti ($\mu,\nu$)`,R`1 alto e 1 basso ($\mu,\nu$)`,R`nessuno: è uno scalare`]],[R`F^{\mu\nu}F_{\mu\nu}`,R`nessuno: è uno scalare`,[R`2 alti ($\mu,\nu$)`,R`2 bassi ($\mu,\nu$)`,R`4: due alti e due bassi`]],[R`g_{\alpha\mu}g_{\beta\nu}T^{\mu\nu}`,R`2 bassi ($\alpha,\beta$)`,[R`2 alti ($\mu,\nu$)`,R`nessuno: è uno scalare`,R`6: quattro bassi e due alti`]]];const c=uno(casi);const sp=[R`Rifai il conto: cancella ogni coppia alto-basso con la stessa lettera.`,R`Una lettera ripetuta è sommata e non resta nel risultato.`,R`Segna con un tratto le lettere che compaiono due volte. Che cosa rimane?`];return{t:R`Quali indici liberi ha $${c[0]}$?`,g:c[1],s:c[2].map((x,j)=>[x,sp[j],2]),a:[R`Cerca le lettere che compaiono due volte.`,R`Quelle sono sommate: cancellale.`,R`Le lettere rimaste, con la loro altezza, sono la risposta.`],p:R`Contraendo $${c[0]}$ restano: ${c[1]}. Ogni contrazione toglie un indice alto e uno basso.`}}]},

{id:'impulso',parte:1,nome:'Quadrivelocità ed energia',f:R`p_\mu p^\mu=-m^2c^2`,pre:'tensori',
lez:R`La velocità ordinaria $dx/dt$ non è un quadrivettore perché $dt$ cambia con l'osservatore. Si deriva allora rispetto al tempo proprio: $$u^\mu=\frac{dx^\mu}{d\tau}=\gamma(c,\vec v),\qquad u_\mu u^\mu=-c^2$$ Il quadrimpulso è $p^\mu=mu^\mu=\left(\frac Ec,\vec p\right)$, con $E=\gamma mc^2$ e $\vec p=\gamma m\vec v$. La sua norma è invariante: $$p_\mu p^\mu=-\frac{E^2}{c^2}+p^2=-m^2c^2\ \Rightarrow\ E^2=(pc)^2+(mc^2)^2$$ Da fermo $E=mc^2$; per la luce $m=0$ ed $E=pc$. In gravità a generare il campo sarà l'energia intera, non la sola massa.`,
i:[
{t:R`Perché la quadrivelocità si definisce con $d\tau$ e non con $dt$?`,g:R`Perché $d\tau$ è uguale per tutti gli osservatori`,s:[
[R`Perché $d\tau$ è più facile da misurare`,R`Il punto non è la comodità. Se dividi un quadrivettore per una quantità che cambia con l'osservatore, che cosa ottieni?`,0],
[R`Perché $dt$ è nullo per un corpo fermo`,R`Per un corpo fermo il tempo scorre: $dt\ne0$, è $d\vec x$ a essere nullo.`,0],
[R`Perché così la velocità può superare $c$`,R`Le componenti $\gamma v$ possono superare $c$, ma non è lo scopo. Che cosa deve restare un quadrivettore?`,0]],
a:[R`$dx^\mu$ è un quadrivettore. Diviso per che cosa resta tale?`,R`Per uno scalare, cioè un invariante.`,R`Quale dei due tempi è invariante: quello coordinato o quello proprio?`],
p:R`Quadrivettore diviso scalare dà quadrivettore. $dt$ cambia da un osservatore all'altro, $d\tau$ no.`},
{t:R`Scaldi un mattone sigillato, senza aggiungere materia. La sua massa (a riposo)…`,g:R`aumenta di $\Delta E/c^2$`,s:[
[R`resta identica: gli atomi sono gli stessi`,R`Gli atomi sono gli stessi, ma si agitano di più. Nel riferimento del mattone, che cosa è $E$ divisa per $c^2$?`,2],
[R`diminuisce, perché il calore disperde massa`,R`Hai fornito energia, non tolta.`,2],
[R`aumenta solo se si dilata`,R`Il volume non entra in $E=mc^2$. Che cosa entra?`,2]],
a:[R`Nel riferimento in cui il mattone è fermo $p=0$.`,R`Allora $E^2=(mc^2)^2$.`,R`Più energia interna, più $m$.`],
p:R`La massa di un sistema è la sua energia a riposo divisa per $c^2$. Quindi anche l'energia termica pesa, e in relatività generale curva lo spaziotempo.`}],
m:[
{t:R`Con $u^\mu=\gamma(c,\vec v)$ e $\eta=\mathrm{diag}(-1,1,1,1)$, quanto vale $u_\mu u^\mu$?`,g:R`$-c^2$`,s:[
[R`$\gamma^2(c^2+v^2)$`,R`Hai sommato i quadrati senza il segno meno della metrica.`,1],
[R`$v^2-c^2$`,R`Dov'è finito il fattore $\gamma^2$?`,1],
[R`$0$`,R`Zero vale per la luce. Per un corpo massivo resta $\gamma^2(v^2-c^2)$: quanto fa?`,1]],
a:[R`$u_\mu u^\mu=\gamma^2(-c^2+v^2)$.`,R`Raccogli $-c^2$.`,R`$-c^2\gamma^2(1-v^2/c^2)$, e $\gamma^2(1-v^2/c^2)=1$.`],
p:R`Il modulo è lo stesso per qualunque corpo massivo: "tutti viaggiano a $c$ nello spaziotempo". Si verifica anche subito nel riferimento di quiete, $u^\mu=(c,0,0,0)$.`},
{t:R`Da $p^\mu=(E/c,\vec p)$ e $p_\mu p^\mu=-m^2c^2$, quale relazione si ottiene?`,g:R`$E^2=(pc)^2+(mc^2)^2$`,s:[
[R`$E=pc+mc^2$`,R`Non si può togliere il quadrato a una somma di quadrati: $\sqrt{9+16}\ne3+4$.`,2],
[R`$E^2=(mc^2)^2-(pc)^2$`,R`Un corpo in moto avrebbe meno energia che da fermo. Controlla i segni.`,1],
[R`$E=mc^2$ sempre`,R`Questo vale per $p=0$. E se si muove?`,2]],
a:[R`Scrivi la norma: $-E^2/c^2+p^2=-m^2c^2$.`,R`Isola $E^2/c^2$.`,R`Moltiplica per $c^2$.`],
p:R`È un "teorema di Pitagora" tra energia, impulso e massa.`}],
b:[
{t:R`Due osservatori in moto relativo misurano la durata tra due rintocchi di un orologio e poi leggono che cosa segna l'orologio. Su che cosa sono d'accordo?`,g:R`Su quanto segna l'orologio ($\Delta\tau$)`,s:[[R`Sulla durata $\Delta t$`,R`Le durate coordinate differiscono di un fattore $\gamma$.`],[R`Su entrambe`,R`Allora non ci sarebbe dilatazione del tempo.`],[R`Su nessuna`,R`Il numero scritto sul quadrante è lo stesso per chiunque lo legga.`]],
a:[R`Il quadrante mostra un numero: può dipendere da chi lo guarda?`],p:R`$d\tau$ è invariante, $dt$ no: per restare quadrivettore si divide per $d\tau$.`},
{t:R`Un corpo è fermo: $u^\mu=(c,0,0,0)$. Quanto vale $u_\mu u^\mu$, con $\eta_{00}=-1$?`,g:R`$-c^2$`,s:[[R`$c^2$`,R`Abbassando l'indice 0 compare un segno.`],[R`$0$`,R`La componente temporale è $c$, non zero.`],[R`$-c$`,R`Il prodotto contiene $c$ due volte.`]],
a:[R`$u_0=-c$, $u^0=c$.`],p:R`È uno scalare: vale $-c^2$ per ogni osservatore, anche quando $\gamma\ne1$. Moltiplicando per $m^2$: $p_\mu p^\mu=-m^2c^2$.`},
{t:R`In $E^2=(pc)^2+(mc^2)^2$, che cosa resta per un corpo fermo e per un fotone ($m=0$)?`,g:R`$E=mc^2$ e $E=pc$`,s:[[R`$E=0$ e $E=pc$`,R`Un corpo fermo ha $p=0$, ma il secondo termine rimane.`],[R`$E=mc^2$ ed $E=0$`,R`Il fotone ha $m=0$, ma ha impulso.`],[R`$E=mc^2$ in entrambi i casi`,R`Con $m=0$ darebbe zero: eppure la luce scalda.`]],
a:[R`Annulla un termine alla volta.`],p:R`Fermo: tutta l'energia è massa, e ogni energia interna aggiunta la aumenta. Fotone: energia senza massa.`}],
gen:[()=>{const [a,b,h]=uno([[3,4,5],[4,3,5],[5,12,13],[12,5,13],[8,15,17],[15,8,17],[7,24,25],[24,7,25]]);const k=caso(1,3);return{t:R`Una particella ha $pc=${a*k}$ GeV ed energia a riposo $mc^2=${b*k}$ GeV. Quanto vale la sua energia totale $E$?`,g:R`$${h*k}$ GeV`,s:[[R`$${(a+b)*k}$ GeV`,R`Hai sommato direttamente, ma la relazione lega i quadrati.`,2],[R`$${b*k}$ GeV`,R`Questa è l'energia da ferma. Ma l'impulso non è zero.`,2],[R`$${num(Math.sqrt(Math.abs(a*a-b*b))*k)}$ GeV`,R`Hai sottratto i quadrati. Partiamo dalla norma e controlliamo i segni.`,1]],a:[R`$E^2=(pc)^2+(mc^2)^2$.`,R`$E^2=${a*a*k*k}+${b*b*k*k}$.`,R`$E=\sqrt{${h*h*k*k}}$.`],p:R`$E=\sqrt{${a*k}^2+${b*k}^2}=${h*k}$ GeV, e quindi $\gamma=E/mc^2=${fr(h,b)}$.`}}]}
);
