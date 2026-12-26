// Parte 1: relatività ristretta
CONCETTI.push(
{id:'galilei',parte:0,nome:'Il principio di relatività',f:R`x'=x-vt`,
lez:R`Un riferimento è **inerziale** se un corpo libero da forze vi si muove di moto rettilineo uniforme. Due riferimenti inerziali sono equivalenti: nessun esperimento meccanico interno rivela la velocità. Per Galilei si passa dall'uno all'altro con $$x'=x-vt,\qquad t'=t$$ Derivando una volta: $u'=u-v$. Derivando due volte, poiché $v$ è costante: $a'=a$. Le leggi di Newton, che parlano di accelerazioni, restano identiche. La velocità invece cambia, e qui nascerà il problema con la luce.`,
i:[
{t:R`Sei nella stiva di una nave senza finestrini che avanza dritta a velocità costante. Lasci cadere una palla da ferma. Che cosa vedi?`,g:R`Cade ai tuoi piedi, come se la nave fosse ferma`,s:[
[R`Cade verso poppa, perché la nave avanza mentre lei è in aria`,R`Prova a chiederti che velocità orizzontale aveva la palla un istante prima che tu la lasciassi, vista dal molo.`,0],
[R`Cade verso prua, spinta dal moto della nave`,R`Una spinta è una forza. Dopo che hai aperto la mano, chi spinge la palla in orizzontale?`,1],
[R`Dipende da quanto è veloce la nave`,R`Se dipendesse dalla velocità, la palla sarebbe un tachimetro. Confrontiamo la palla e la nave visti dal molo.`,0]],
a:[R`Guarda la scena dal molo: prima del rilascio la palla è ferma rispetto a te, quindi rispetto al molo si muove.`,R`Nessuna forza orizzontale agisce sulla palla dopo il rilascio.`,R`Palla e nave conservano la stessa velocità orizzontale: la distanza orizzontale tra palla e piedi non cambia.`],
p:R`La palla conserva la velocità orizzontale della nave. È il principio di relatività: dall'interno il moto uniforme non si può rivelare.`},
{t:R`Quale di questi osservatori può accorgersi di muoversi **senza guardare fuori**?`,g:R`Chi è su una giostra che gira a velocità angolare costante`,s:[
[R`Chi è su un treno a 300 km/h su binario rettilineo, a velocità costante`,R`Su quel treno il caffè nella tazza resta piatto. Che cosa servirebbe per inclinarlo?`,2],
[R`Chi è su una sonda a motori spenti, lontana da tutto, a 50 km/s`,R`Rispetto a chi sono quei 50 km/s? Cerchiamo che cosa si avverte davvero dall'interno.`,2],
[R`Nessuno dei tre: il moto non si avverte mai`,R`Eppure in curva ti senti spingere di lato. Quale grandezza è diversa da zero in curva?`,2]],
a:[R`Il moto uniforme non si avverte. Quale di questi moti non è uniforme?`,R`Anche se il modulo della velocità è costante, la sua direzione può cambiare.`,R`Chi gira ha un'accelerazione centripeta $\omega^2r$, e quella si misura.`],
p:R`La rotazione è un moto accelerato: il riferimento non è inerziale e compaiono effetti misurabili. La velocità è relativa, l'accelerazione no (per ora: con la gravità Einstein rimetterà tutto in discussione).`}],
m:[
{t:R`Da $x'=x-vt$ con $v$ costante e $t'=t$, come si trasforma l'**accelerazione**?`,g:R`$a'=a$`,s:[
[R`$a'=a-v$`,R`Controlla le unità: puoi sottrarre metri al secondo da metri al secondo quadrato? Deriviamo un passo alla volta.`,1],
[R`$a'=a-vt$`,R`Hai conservato il termine $vt$ così com'è: che cosa diventa quando lo derivi rispetto a $t$?`,1],
[R`$a'=0$`,R`Se la derivata seconda di $x$ non è nulla, perché sparirebbe? Vediamo che cosa sparisce davvero.`,1]],
a:[R`Deriva due volte rispetto al tempo entrambi i membri.`,R`Prima derivata: $u'=u-v$.`,R`La derivata di una costante $v$ è zero.`],
p:R`$\frac{d^2x'}{dt^2}=\frac{d^2x}{dt^2}-\frac{d}{dt}v=a$. Perciò $F=ma$ ha la stessa forma nei due riferimenti.`},
{t:R`Un'onda piana che si propaga verso destra a velocità $c$ ha fase $x-ct$. Nel riferimento di Galilei $x=x'+vt'$, $t=t'$. Con quale velocità si propaga nel nuovo riferimento?`,g:R`$c-v$`,s:[
[R`$c+v$`,R`Se corri nello stesso verso dell'onda, ti sorpassa più in fretta o più lentamente?`,0],
[R`$c$`,R`È quello che dicono gli esperimenti per la luce, ma non quello che dicono queste trasformazioni. Sostituisci nella fase e guarda.`,1],
[R`$\dfrac{c}{v}$`,R`Un rapporto tra velocità è un numero puro. Torniamo alla composizione delle velocità.`,0]],
a:[R`Sostituisci $x$ e $t$ nella fase $x-ct$.`,R`Ottieni $x'+vt'-ct'$.`,R`Raccogli $t'$: $x'-(c-v)t'$. Un'onda $x'-wt'$ viaggia a velocità $w$.`],
p:R`La fase diventa $x'-(c-v)t'$. Se Galilei fosse esatto, la velocità della luce dipenderebbe dall'osservatore: le equazioni di Maxwell, che contengono un solo valore $c$, non sarebbero valide in tutti i riferimenti.`}],
b:[
{t:R`Cammini a 5 km/h verso la prua di un treno che va a 100 km/h. Con la regola di Galilei, a che velocità ti vede chi è sul marciapiede?`,g:R`105 km/h`,s:[[R`95 km/h`,R`95 sarebbe se camminassi verso la coda.`],[R`5 km/h`,R`Questa è la tua velocità rispetto al treno. Chi è a terra vede muoversi anche il pavimento.`],[R`100 km/h`,R`Questa è la velocità del pavimento del treno: tu ti sposti anche rispetto al pavimento.`]],
a:[R`In un'ora, di quanto avanza il treno? E tu lungo il treno?`],p:R`Le velocità si sommano: $u=u'+v$, cioè $u'=u-v$.`},
{t:R`Se $v$ è costante, quanto vale $\dfrac{d}{dt}(x-vt)$, chiamando $u=\dfrac{dx}{dt}$?`,g:R`$u-v$`,s:[[R`$u-vt$`,R`Il termine $vt$ è lineare in $t$: la sua derivata è il coefficiente.`],[R`$u$`,R`La derivata di $vt$ non è zero: cresce con il tempo.`],[R`$-v$`,R`Hai derivato il secondo termine; manca il primo, $x(t)$.`]],
a:[R`Deriva termine per termine: $\frac{d}{dt}x$ e $\frac{d}{dt}(vt)$.`],p:R`$\frac{d}{dt}(vt)=v$. Derivando ancora, $\frac{dv}{dt}=0$: solo l'accelerazione sopravvive invariata.`},
{t:R`Un bicchiere d'acqua sta sul tavolino di un treno. In quale caso la superficie dell'acqua si inclina?`,g:R`Quando il treno frena`,s:[[R`Quando il treno va veloce ma a velocità costante`,R`Pensa a un aereo in crociera a 900 km/h: il bicchiere è tranquillo.`],[R`Sempre, se il treno si muove`,R`Anche la Terra si muove, a 30 km/s attorno al Sole, e il tuo bicchiere sta fermo.`],[R`Mai`,R`Ricorda che cosa succede al caffè in una frenata brusca.`]],
a:[R`Cerca il caso in cui la velocità cambia.`],p:R`Si avverte la variazione di velocità, non la velocità.`}],
gen:[()=>{const v=caso(2,9)*10,u=v+caso(1,9)*5;return{t:R`Un'auto viaggia a $u=${u}$ km/h e un treno, nello stesso verso, a $v=${v}$ km/h. Secondo Galilei, qual è la velocità dell'auto nel riferimento del treno?`,g:R`$u'=${u-v}$ km/h`,s:[[R`$u'=${u+v}$ km/h`,R`Una somma varrebbe se si venissero incontro. Qui il treno insegue l'auto.`,0],[R`$u'=${v-u}$ km/h`,R`Il numero è quello, ma che verso indica il segno? Dal treno l'auto si allontana in avanti.`,1],[R`$u'=${u}$ km/h`,R`Questa è la velocità rispetto alla strada. Quale grandezza è la stessa nei due riferimenti: velocità o accelerazione?`,1]],a:[R`Usa $x'=x-vt$ e deriva.`,R`$u'=u-v$.`,R`$${u}-${v}$.`],p:R`$u'=u-v=${u}-${v}=${u-v}$ km/h.`}}]},

{id:'luce',parte:0,nome:'La luce e la simultaneità',f:R`c'=c`,pre:'galilei',
lez:R`Einstein parte da due postulati: le leggi della fisica sono uguali in tutti i riferimenti inerziali; la velocità della luce nel vuoto è $c$ per tutti. Prendi una lampada al centro di un vagone lungo $L$ (misurato da terra). Da terra la luce viaggia a $c$ in entrambi i versi, ma la parete di coda le viene incontro e quella di testa fugge: $$t_{coda}=\frac{L/2}{c+v},\qquad t_{testa}=\frac{L/2}{c-v}$$ Per chi è a bordo i due arrivi sono simultanei, per chi è a terra no. Se $c$ è uguale per tutti, il **tempo** non può esserlo.`,
i:[
{t:R`Un'astronave si avvicina alla Terra a $0{,}5\,c$ e accende un faro in avanti. A che velocità si misura quella luce dalla Terra?`,g:R`$c$`,s:[
[R`$1{,}5\,c$`,R`Hai applicato Galilei. Ma è proprio quella regola che il secondo postulato mette in dubbio.`,0],
[R`$0{,}5\,c$`,R`Questa è la velocità della nave. Che cosa dice il postulato sulla luce e sulla sua sorgente?`,0],
[R`Un valore tra $c$ e $1{,}5\,c$`,R`Una via di mezzo dipenderebbe ancora dal moto della sorgente. Rileggiamo il postulato.`,0]],
a:[R`Il risultato di Michelson e Morley e il secondo postulato riguardano proprio questo caso.`,R`La velocità della luce non dipende dal moto della sorgente né da quello dell'osservatore.`,R`Vale lo stesso numero misurato dalla nave.`],
p:R`La luce viaggia a $c$ per tutti gli osservatori inerziali. Il conto con la somma delle velocità non è valido a queste velocità.`},
{t:R`Al centro di un vagone in moto verso destra si accende una lampada. A bordo la luce raggiunge le due pareti **insieme**. Che cosa osserva chi è a terra?`,g:R`La luce arriva prima alla parete di coda`,s:[
[R`Anche per lui arriva insieme`,R`Da terra la luce va a $c$ in entrambi i versi, ma le pareti stanno ferme durante il viaggio?`,1],
[R`La luce arriva prima alla parete di testa`,R`La testa si allontana dal punto del lampo oppure gli va incontro?`,1],
[R`Arriva insieme, ma l'osservatore si inganna per il ritardo con cui vede`,R`Non è questione di vedere: tolti i ritardi dei segnali, restano i tempi di arrivo calcolati nel suo riferimento. Calcoliamoli.`,2]],
a:[R`Da terra, il lampo parte da un punto fisso e si allarga a velocità $c$ in entrambi i versi.`,R`Mentre la luce viaggia, la coda avanza verso il punto del lampo.`,R`La luce verso la coda percorre meno strada alla stessa velocità.`],
p:R`Stessa velocità $c$, strade diverse, tempi diversi. La simultaneità di eventi distanti dipende dal riferimento: nessuno dei due sbaglia.`}],
m:[
{t:R`Da terra il vagone è lungo $L$ e va a $v$. La luce parte dal centro. Quale equazione dà il tempo $t$ di arrivo alla parete di **testa**?`,g:R`$ct=\dfrac L2+vt$`,s:[
[R`$ct=\dfrac L2-vt$`,R`Con il segno meno la parete si avvicina al lampo. È la testa o la coda?`,1],
[R`$(c+v)t=\dfrac L2+vt$`,R`Qui la luce è stata trascinata dal treno. Quanto vale la velocità della luce vista da terra?`,0],
[R`$ct=\dfrac L2$`,R`Questa vale se la parete resta ferma, cioè a bordo. E da terra?`,1]],
a:[R`Scrivi la posizione della luce e quella della parete in funzione di $t$, poi uguagliale.`,R`Luce: $x=ct$.`,R`Parete di testa: parte da $L/2$ e avanza a velocità $v$.`],
p:R`Luce in $ct$, parete in $L/2+vt$. Si incontrano a $t=\frac{L/2}{c-v}$.`},
{t:R`Con $t_{testa}=\dfrac{L/2}{c-v}$ e $t_{coda}=\dfrac{L/2}{c+v}$, quanto vale $\Delta t=t_{testa}-t_{coda}$?`,g:R`$\dfrac{Lv}{c^2-v^2}$`,s:[
[R`$\dfrac{Lc}{c^2-v^2}$`,R`Prova $v=0$: con il treno fermo gli arrivi devono essere simultanei. La tua formula dà zero?`,2],
[R`$\dfrac{L}{2v}$`,R`Per $v\to0$ questa esplode, mentre lo scarto dovrebbe annullarsi. Rifacciamo la differenza di frazioni.`,2],
[R`$0$`,R`Zero vale solo se i denominatori sono uguali. Quando succede?`,1]],
a:[R`Raccogli $L/2$ e porta a denominatore comune.`,R`$\dfrac{1}{c-v}-\dfrac{1}{c+v}=\dfrac{(c+v)-(c-v)}{(c-v)(c+v)}$.`,R`Il numeratore è $2v$.`],
p:R`$\Delta t=\frac L2\cdot\frac{2v}{c^2-v^2}=\frac{Lv}{c^2-v^2}$. È nullo solo per $v=0$: il termine $\frac{vL}{c^2}$ ricomparirà nelle trasformate di Lorentz.`}],
b:[
{t:R`Che cosa afferma il secondo postulato di Einstein?`,g:R`La luce nel vuoto ha velocità $c$ in ogni riferimento inerziale`,s:[[R`La luce ha velocità $c$ solo rispetto alla sua sorgente`,R`Questa è la vecchia teoria "balistica", smentita osservando le stelle doppie.`],[R`La luce ha velocità $c$ solo rispetto all'etere`,R`L'esperimento di Michelson e Morley cercava proprio l'etere e non lo ha trovato.`],[R`Niente può essere in quiete`,R`Ogni corpo è in quiete nel proprio riferimento. Il postulato parla di luce.`]],
a:[R`La parola decisiva è "ogni".`],p:R`$c$ è uguale per tutti gli osservatori inerziali, qualunque sia il moto della sorgente.`},
{t:R`Lanci una palla verso un muro che **si allontana** da te. Rispetto a un muro fermo, la palla ci mette…`,g:R`più tempo`,s:[[R`meno tempo`,R`Meno tempo se il muro ti venisse incontro.`],[R`lo stesso tempo`,R`Mentre la palla vola, il muro si è spostato: la strada è cambiata.`],[R`più tempo solo se la palla rallenta`,R`La velocità della palla è fissa. Guarda la strada da percorrere.`]],
a:[R`A pari velocità, conta solo la strada.`],p:R`Strada più lunga alla stessa velocità, tempo maggiore. Per la luce e la parete di testa succede lo stesso.`},
{t:R`Quanto vale $\dfrac{1}{3}-\dfrac{1}{5}$, e quale regola generale illustra?`,g:R`$\dfrac{2}{15}$, cioè $\dfrac1a-\dfrac1b=\dfrac{b-a}{ab}$`,s:[[R`$-\dfrac12$, cioè $\dfrac1a-\dfrac1b=\dfrac{1}{a-b}$`,R`$\frac13$ è maggiore di $\frac15$: il risultato può essere negativo?`],[R`$0$, perché i numeratori sono uguali`,R`Contano anche i denominatori: un terzo di torta non è un quinto.`],[R`$\dfrac{8}{15}$, cioè $\dfrac1a-\dfrac1b=\dfrac{a+b}{ab}$`,R`Quella è la somma delle due frazioni.`]],
a:[R`Porta a denominatore comune 15.`],p:R`Con $a=c-v$ e $b=c+v$ si ottiene $\frac{2v}{c^2-v^2}$: due strade diverse danno due tempi diversi.`}],
gen:[()=>{const [n,d]=uno([[1,2],[3,5],[4,5],[1,5],[1,3],[2,3],[1,4],[3,4]]);const k=fr(d+n,d-n);return{t:R`Un vagone viaggia a $v=\tfrac{${n}}{${d}}c$ e la luce parte dal suo centro. Da terra, quanto vale il rapporto $\dfrac{t_{testa}}{t_{coda}}$?`,g:R`$${k}$`,s:[[R`$${fr(d-n,d+n)}$`,R`Un rapporto minore di 1 direbbe che la testa è raggiunta per prima. La testa fugge o viene incontro?`,1],[R`$1$`,R`1 vorrebbe dire simultanei. Lo sono a bordo, ma da terra le due strade sono uguali?`,1],[R`$${fr(d+n,d)}$`,R`Hai corretto una sola delle due strade. Scrivi entrambi i tempi prima di dividere.`,2]],a:[R`Scrivi i due tempi: $\frac{L/2}{c-v}$ e $\frac{L/2}{c+v}$.`,R`Nel rapporto $L/2$ si semplifica: resta $\dfrac{c+v}{c-v}$.`,R`Dividi per $c$: $\dfrac{1+${n}/${d}}{1-${n}/${d}}$.`],p:R`$\dfrac{c+v}{c-v}=\dfrac{1+${n}/${d}}{1-${n}/${d}}=${k}$.`}}]},

{id:'gamma',parte:0,nome:'Dilatazione del tempo',f:R`\Delta t=\gamma\,\Delta\tau`,pre:'luce',
lez:R`Un orologio a luce: un raggio rimbalza tra due specchi distanti $h$. A bordo un tratto dura $\Delta\tau=h/c$. Da terra lo specchio si sposta di $v\Delta t$, e la luce percorre l'ipotenusa: $$(c\Delta t)^2=h^2+(v\Delta t)^2$$ Risolvendo con $h=c\,\Delta\tau$: $$\Delta t=\gamma\,\Delta\tau,\qquad\gamma=\frac{1}{\sqrt{1-v^2/c^2}}\ge1$$ $\Delta\tau$ è il **tempo proprio**, misurato da un solo orologio presente a entrambi gli eventi. Le lunghezze nel verso del moto si contraggono: $\ell=\ell_0/\gamma$.`,
i:[
{t:R`Un'astronave ti passa accanto a $0{,}8\,c$. Che cosa nota chi sta **a bordo** guardando il proprio orologio?`,g:R`Nulla di strano: batte come sempre`,s:[
[R`Lo vede rallentare`,R`Se lo notasse, avrebbe scoperto di muoversi senza guardare fuori. È permesso?`,0],
[R`Lo vede accelerare`,R`Anche questo tradirebbe il moto assoluto. Riguardiamo il principio di relatività.`,0],
[R`Dipende dal tipo di orologio`,R`Se due orologi a bordo si sfasassero, basterebbe confrontarli per misurare la velocità assoluta.`,0]],
a:[R`A bordo, la nave è ferma.`,R`Il primo postulato vieta di scoprire il moto uniforme dall'interno.`,R`L'effetto si vede solo confrontando gli orologi di due riferimenti in moto relativo.`],
p:R`Ogni osservatore vede normale il proprio orologio. La dilatazione è una relazione tra riferimenti, non un guasto dell'orologio.`},
{t:R`I muoni creati a 15 km di quota vivono in media 2,2 μs: a velocità quasi $c$ percorrerebbero circa 660 m, eppure molti arrivano al suolo. Come lo spiega un muone **nel suo riferimento**?`,g:R`La sua vita è normale, ma l'atmosfera è contratta`,s:[
[R`La sua vita si allunga rispetto al suo stesso orologio`,R`Nel proprio riferimento il muone è fermo. Il suo orologio può andare piano per lui?`,0],
[R`Viaggia più veloce della luce`,R`Basterebbe un fattore $\gamma$ grande, senza superare $c$. Che cosa cambia nelle distanze?`,2],
[R`Non può spiegarlo: ha ragione solo chi sta a terra`,R`Se arriva al suolo, ci arriva per tutti. Ogni riferimento deve avere una spiegazione coerente.`,2]],
a:[R`Da terra si dice: la vita del muone è dilatata. Nel suo riferimento la vita è quella propria.`,R`Per il muone è la Terra che gli corre incontro.`,R`Un oggetto in moto è più corto nel verso del moto: qui l'oggetto è l'atmosfera.`],
p:R`Da terra: vita dilatata di $\gamma$. Per il muone: distanza contratta di $\gamma$. Stesso fattore, stesso esito: è lo stesso fatto descritto in due riferimenti.`}],
m:[
{t:R`Orologio a luce con specchi a distanza $h$, in moto a $v$ perpendicolare al raggio. Nel riferimento di terra, quale relazione lega il tempo $\Delta t$ di un solo tratto?`,g:R`$(c\Delta t)^2=h^2+(v\Delta t)^2$`,s:[
[R`$(c\Delta t)^2=h^2-(v\Delta t)^2$`,R`Così l'ipotenusa sarebbe più corta del cateto. Disegniamo il triangolo.`,1],
[R`$c\Delta t=h+v\Delta t$`,R`Hai sommato i cateti come se fossero allineati: qui sono perpendicolari.`,1],
[R`$(\sqrt{c^2+v^2}\,\Delta t)^2=h^2+(v\Delta t)^2$`,R`Questa è la velocità che darebbe Galilei al raggio obliquo. Quanto vale invece per il secondo postulato?`,1]],
a:[R`Da terra il raggio è obliquo: ipotenusa di un triangolo rettangolo.`,R`Cateto verticale $h$, cateto orizzontale $v\Delta t$.`,R`L'ipotenusa è percorsa a velocità $c$: vale $c\Delta t$.`],
p:R`È Pitagora, con l'ipotenusa $c\Delta t$ grazie al secondo postulato. Tutta la dilatazione del tempo nasce da qui.`},
{t:R`Da $(c\Delta t)^2=(c\Delta\tau)^2+(v\Delta t)^2$, ricava $\Delta t$.`,g:R`$\Delta t=\dfrac{\Delta\tau}{\sqrt{1-v^2/c^2}}$`,s:[
[R`$\Delta t=\Delta\tau\sqrt{1-v^2/c^2}$`,R`Così $\Delta t$ sarebbe minore di $\Delta\tau$: ma dall'equazione $c\Delta t$ è l'ipotenusa.`,2],
[R`$\Delta t=\dfrac{\Delta\tau}{1-v^2/c^2}$`,R`Ci sei quasi: questa relazione vale per i quadrati.`,2],
[R`$\Delta t=\dfrac{\Delta\tau}{\sqrt{1+v^2/c^2}}$`,R`Guarda il segno quando porti $(v\Delta t)^2$ dall'altra parte.`,2]],
a:[R`Porta a sinistra tutti i termini con $\Delta t$.`,R`$(c^2-v^2)\,\Delta t^2=c^2\,\Delta\tau^2$.`,R`Dividi per $c^2$, poi estrai la radice.`],
p:R`$(1-v^2/c^2)\Delta t^2=\Delta\tau^2$, da cui $\Delta t=\gamma\Delta\tau$ con $\gamma\ge1$.`}],
b:[
{t:R`Sei in una cabina chiusa in moto uniforme. Quale strumento interno ti dice a che velocità vai?`,g:R`Nessuno`,s:[[R`Un orologio molto preciso`,R`Se bastasse, esisterebbe un riferimento privilegiato, contro il primo postulato.`],[R`Un accelerometro`,R`L'accelerometro segna zero per qualunque velocità costante.`],[R`Un righello`,R`Anche il righello è fermo rispetto a te e ti appare normale.`]],
a:[R`Pensa alla stiva della nave.`],p:R`Dall'interno, orologi e righelli appaiono normali. Gli effetti emergono solo nel confronto tra riferimenti.`},
{t:R`Uno specchio sta a 3 m sopra la sorgente. Durante il volo della luce si sposta di 4 m di lato. Quanta strada fa la luce, vista da terra, e a quale velocità?`,g:R`5 m, a velocità $c$`,s:[[R`7 m, a velocità $c$`,R`La luce taglia in diagonale, non segue i due lati.`],[R`5 m, a velocità maggiore di $c$`,R`La strada è giusta, ma la velocità della luce è uguale per tutti.`],[R`3 m, a velocità $c$`,R`3 m è la strada vista a bordo, dove lo specchio non si sposta.`]],
a:[R`Triangolo rettangolo con cateti 3 e 4.`],p:R`$\sqrt{3^2+4^2}=5$. Strada più lunga alla stessa velocità: da terra il ticchettio dura di più.`},
{t:R`Quanto vale $\gamma=\dfrac{1}{\sqrt{1-v^2/c^2}}$ per $v=0$, e come varia al crescere di $v$?`,g:R`Vale 1 e cresce, senza limite per $v\to c$`,s:[[R`Vale 0 e cresce fino a 1`,R`Metti $v=0$: $1/\sqrt{1}$.`],[R`Vale 1 e diminuisce fino a 0`,R`Il denominatore si rimpicciolisce: che cosa fa la frazione?`],[R`Vale 1 e cresce fino a 2 per $v=c$`,R`Per $v=c$ il denominatore si annulla.`]],
a:[R`Studia il denominatore quando $v^2/c^2$ va da 0 a 1.`],p:R`$\gamma\ge1$ sempre: moltiplica i tempi ($\Delta t=\gamma\Delta\tau$) e divide le lunghezze ($\ell=\ell_0/\gamma$).`}],
gen:[()=>{const [a,b,h]=uno([[3,4,5],[4,3,5],[5,12,13],[12,5,13],[8,15,17],[15,8,17]]);const T=b*caso(1,4);return{t:R`Un'astronave viaggia a $v=\tfrac{${a}}{${h}}c$. A bordo passano $${T}$ minuti tra due rintocchi dello stesso orologio. Quanti ne passano per la Terra?`,g:R`$${T*h/b}$ minuti`,s:[[R`$${num(T*b/h)}$ minuti`,R`È meno del tempo proprio. Il tempo proprio è il più lungo o il più breve?`,2],[R`$${T}$ minuti`,R`Sarebbe così se il tempo fosse assoluto. Riguarda la strada della luce vista da terra.`,1],[R`$${fr(T*h*h,b*b)}$ minuti`,R`Hai usato $\gamma^2$: manca una radice.`,2]],a:[R`Calcola prima $1-v^2/c^2$.`,R`$1-\left(\tfrac{${a}}{${h}}\right)^2=\left(\tfrac{${b}}{${h}}\right)^2$.`,R`Quindi $\gamma=\tfrac{${h}}{${b}}$, e $\Delta t=\gamma\Delta\tau$.`],p:R`$\gamma=\tfrac{${h}}{${b}}$, quindi $\Delta t=\tfrac{${h}}{${b}}\cdot${T}=${T*h/b}$ minuti.`}}]},

{id:'lorentz',parte:0,nome:'Trasformate di Lorentz',f:R`x'=\gamma(x-vt)`,pre:'gamma',
lez:R`Cerchiamo una trasformazione lineare che lasci $c$ uguale per tutti. Per simmetria: $x'=\gamma(x-vt)$ e, scambiando i ruoli, $x=\gamma(x'+vt')$. Imponendo che $x=ct$ diventi $x'=ct'$ si trova $\gamma=1/\sqrt{1-\beta^2}$, con $\beta=v/c$: $$ct'=\gamma(ct-\beta x),\qquad x'=\gamma(x-\beta ct)$$ In forma di matrice: $$\begin{pmatrix}ct'\\x'\end{pmatrix}=\begin{pmatrix}\gamma&-\gamma\beta\\-\gamma\beta&\gamma\end{pmatrix}\begin{pmatrix}ct\\x\end{pmatrix}$$ Tempo e spazio si mescolano: il termine $-\gamma\beta x$ è la relatività della simultaneità.`,
i:[
{t:R`Nella formula $t'=\gamma\left(t-\dfrac{vx}{c^2}\right)$, che cosa esprime fisicamente il termine $\dfrac{vx}{c^2}$?`,g:R`Eventi simultanei per me in luoghi diversi non lo sono per te`,s:[
[R`Il ritardo con cui la luce dell'evento arriva ai miei occhi`,R`Il ritardo ottico sarebbe $x/c$ e non dipenderebbe da $v$. Prova con due eventi allo stesso $t$.`,0],
[R`Il rallentamento degli orologi in moto`,R`Quello sta nel fattore $\gamma$. Qui c'è una $x$: che cosa succede cambiando luogo?`,0],
[R`La contrazione delle lunghezze`,R`Siamo nella formula del tempo. Prendi due eventi con lo stesso $t$ e $x$ diverso.`,0]],
a:[R`Prendi due eventi con lo stesso $t$, uno in $x=0$ e uno in $x=L$.`,R`Calcola $t'$ per entrambi.`,R`Differiscono di $-\gamma vL/c^2$.`],
p:R`Con $\Delta t=0$ si ha $\Delta t'=-\gamma v\Delta x/c^2\ne0$: è il vagone di prima, ora in formula.`},
{t:R`Sposta il cursore nel diagramma: quando $v$ cresce, come si muovono gli assi $ct'$ e $x'$ rispetto alla linea della luce?`,g:R`Si chiudono entrambi verso la linea della luce`,s:[
[R`Ruotano insieme nello stesso verso, restando perpendicolari`,R`Quella è una rotazione ordinaria: cambierebbe l'inclinazione della linea di luce rispetto agli assi. Può essere?`,1],
[R`Si inclina solo $ct'$, mentre $x'$ resta fermo`,R`Succede con Galilei, dove $t'=t$. E in Lorentz il tempo cambia?`,0],
[R`Si allontanano dalla linea della luce`,R`L'asse $ct'$ è la traiettoria di chi va a $v$. Se $v\to c$, a che cosa si avvicina?`,2]],
a:[R`L'asse $ct'$ è l'insieme dei punti con $x'=0$.`,R`$x'=0$ dà $x=\beta\,ct$; $ct'=0$ dà $ct=\beta x$.`,R`Le due rette sono simmetriche rispetto a $x=ct$.`],
p:R`Gli assi si chiudono a forbice in modo simmetrico, così la luce resta la bisettrice: $c$ è uguale per tutti.`}],
m:[
{t:R`Un segnale di luce soddisfa $x=ct$. Applicando $x'=\gamma(x-\beta ct)$ e $ct'=\gamma(ct-\beta x)$, che cosa ottieni?`,g:R`$x'=ct'=\gamma(1-\beta)\,ct$`,s:[
[R`$x'=\gamma(1-\beta)ct$ e $ct'=\gamma(1+\beta)ct$`,R`Allora $x'\neq ct'$ e la luce cambierebbe velocità. Controlla il segno nella seconda.`,1],
[R`$x'=(c-v)\,t'$`,R`Questo è Galilei. Sostituisci $x=ct$ in **entrambe** le formule.`,1],
[R`$x'=ct'=0$`,R`Sarebbe zero solo per $\beta=1$. Raccogli $ct$ con calma.`,1]],
a:[R`Sostituisci $x=ct$ in entrambe.`,R`$x'=\gamma(ct-\beta ct)$.`,R`$ct'=\gamma(ct-\beta ct)$: le due espressioni coincidono.`],
p:R`$x'=ct'$: la luce va a $c$ anche nel nuovo riferimento. Le trasformate sono costruite apposta.`},
{t:R`Che cosa diventano le trasformate di Lorentz se $v\ll c$ (e $x$ non è enorme)?`,g:R`$x'\approx x-vt,\quad t'\approx t$`,s:[
[R`$x'\approx x,\quad t'\approx t$`,R`Hai trascurato anche $vt$: ma con $t$ lungo, $vt$ è grande. Quali termini contengono $1/c^2$?`,2],
[R`$x'\approx x-vt,\quad t'\approx t-vx$`,R`Il termine nel tempo è $vx/c^2$: controlla le unità.`,2],
[R`Perdono senso`,R`La vecchia teoria funzionava bene alle basse velocità: la nuova deve contenerla.`,2]],
a:[R`Quanto vale $\gamma$ per $v/c\to0$?`,R`$\gamma\to1$.`,R`In $t'$, il termine $vx/c^2$ è diviso per un numero enorme.`],
p:R`Si ritrova Galilei. Ogni nuova teoria deve ridare la vecchia nel suo dominio: faremo lo stesso con Einstein e Newton.`},
{t:R`Da $dx'=\gamma(dx-v\,dt)$ e $dt'=\gamma\left(dt-\frac{v\,dx}{c^2}\right)$, come si trasforma la velocità $u=\dfrac{dx}{dt}$?`,g:R`$u'=\dfrac{u-v}{1-uv/c^2}$`,s:[
[R`$u'=u-v$`,R`Funziona se $dt'=dt$. Ma qui anche il denominatore cambia.`,1],
[R`$u'=\gamma(u-v)$`,R`Hai diviso $dx'$ per $dt$ anziché per $dt'$.`,1],
[R`$u'=\dfrac{u-v}{1+uv/c^2}$`,R`Prova con $u=c$: ottieni $c$?`,1]],
a:[R`Fai il rapporto $dx'/dt'$.`,R`I $\gamma$ si semplificano. Dividi numeratore e denominatore per $dt$.`,R`Verifica finale: per $u=c$ deve venire $c$.`],
p:R`Per $u=c$: $\frac{c-v}{1-v/c}=c$. Per velocità piccole il denominatore è circa 1 e torna Galilei.`}],
b:[
{t:R`Due eventi hanno lo stesso $t$ ma $x$ diversa. Con $t'=\gamma(t-vx/c^2)$ e $v\neq0$, i loro $t'$ sono…`,g:R`diversi`,s:[[R`uguali`,R`La formula contiene $x$: se $x$ cambia e $t$ no, il risultato cambia.`],[R`uguali se si corregge il ritardo della luce`,R`Il ritardo non entra: $t'$ è già il tempo dell'evento, non della visione.`],[R`entrambi nulli`,R`Dipende da $t$ e $x$: in generale nessuno dei due è zero.`]],
a:[R`Sostituisci $x=0$ e poi $x=L$ allo stesso $t$.`],p:R`Il tempo dell'altro dipende dal **luogo**: per questo l'asse $x'$ (dove $t'=0$) è inclinato.`},
{t:R`Quanto vale $\dfrac{dx'}{dt'}$ se $dx'=\gamma(dx-v\,dt)$, $dt'=\gamma(dt-v\,dx/c^2)$ e $dx=c\,dt$?`,g:R`$c$`,s:[[R`$c-v$`,R`Questo è solo il numeratore diviso $\gamma\,dt$. E il denominatore?`],[R`$\gamma c$`,R`$\gamma$ sta sopra e sotto.`],[R`$0$`,R`Il numeratore vale $\gamma(c-v)dt$, non nullo se $v<c$.`]],
a:[R`Numeratore: $\gamma(c-v)dt$. Denominatore: $\gamma(1-v/c)dt$.`],p:R`$\frac{c-v}{1-v/c}=c$. Il denominatore corregge proprio quanto serve.`},
{t:R`Con $\beta=\dfrac vc$, quanto vale circa $\beta$ per un aereo a 300 m/s, e quindi $\gamma$?`,g:R`$\beta\approx10^{-6}$, $\gamma\approx1$`,s:[[R`$\beta\approx10^{-6}$, $\gamma\approx0$`,R`$\gamma=1/\sqrt{1-\beta^2}$: con $\beta$ piccolissimo resta $1/\sqrt1$.`],[R`$\beta\approx1$, $\gamma\to\infty$`,R`La luce va a $3\cdot10^8$ m/s: fai il rapporto.`],[R`$\beta\approx10^{6}$, $\gamma\approx1$`,R`Rapporto invertito: l'aereo non è più veloce della luce.`]],
a:[R`$300/(3\cdot10^8)$.`],p:R`Per velocità quotidiane $\gamma-1\sim10^{-12}$: resta $x'=x-vt$, $t'=t$. Per $v\to c$, invece, l'asse $ct'$ si avvicina alla luce.`}],
gen:[()=>{const [p,q,h]=uno([[3,4,5],[4,3,5],[5,12,13],[12,5,13]]);let T=caso(1,9),X=caso(1,9);const v=(a,b)=>fr(a,b);const A=h*T-p*X,B=h*X-p*T;return{t:R`Un evento ha $ct=${T}$, $x=${X}$. Passa a un riferimento con $\beta=\tfrac{${p}}{${h}}$ (quindi $\gamma=\tfrac{${h}}{${q}}$). Quanto valgono $(ct',x')$?`,g:R`$\left(${v(A,q)},\ ${v(B,q)}\right)$`,s:[[R`$\left(${v(h*T+p*X,q)},\ ${v(h*X+p*T,q)}\right)$`,R`Questa è la trasformazione **inversa**, con $+\beta$. Verso quale riferimento stiamo andando?`,1],[R`$\left(${T},\ ${v(B,h)}\right)$`,R`Hai lasciato $t'=t$, come Galilei. Il tempo dipende anche dal luogo.`,0],[R`$\left(${v(A,h)},\ ${v(B,h)}\right)$`,R`La parentesi è giusta, ma manca il fattore $\gamma$. Quanto conta qui?`,2]],a:[R`$ct'=\gamma(ct-\beta x)$ e $x'=\gamma(x-\beta ct)$.`,R`$ct-\beta x=${T}-\tfrac{${p}}{${h}}\cdot${X}=${v(A,h)}$.`,R`Moltiplica per $\gamma=\tfrac{${h}}{${q}}$, poi fai lo stesso per $x'$.`],p:R`$ct'=\tfrac{${h}}{${q}}\cdot${A<0?'\\left('+v(A,h)+'\\right)':v(A,h)}=${v(A,q)}$ e $x'=\tfrac{${h}}{${q}}\cdot${B<0?'\\left('+v(B,h)+'\\right)':v(B,h)}=${v(B,q)}$. Nota che $-(ct)^2+x^2=${X*X-T*T}$ in entrambi i riferimenti.`}}]},

{id:'intervallo',parte:0,nome:'L’intervallo e il cono di luce',f:R`ds^2=-c^2dt^2+d\vec x^{\,2}`,pre:'lorentz',
lez:R`Tempi e lunghezze cambiano con l'osservatore, ma una combinazione no: $$\Delta s^2=-c^2\Delta t^2+\Delta x^2+\Delta y^2+\Delta z^2$$ È la "distanza" dello spaziotempo, con un segno meno. Se $\Delta s^2<0$ (tipo **tempo**) un evento può causare l'altro; se $\Delta s^2=0$ (tipo **luce**) li collega solo la luce; se $\Delta s^2>0$ (tipo **spazio**) nessun segnale li unisce e l'ordine temporale dipende dall'osservatore. Lungo la traiettoria di un corpo, $ds^2=-c^2d\tau^2$: l'orologio misura la lunghezza del suo cammino, $d\tau=dt\sqrt{1-v^2/c^2}$.`,
i:[
{t:R`Due eventi hanno separazione di tipo **spazio** ($\Delta s^2>0$). Quale affermazione è vera?`,g:R`Osservatori diversi possono vederli in ordine temporale opposto`,s:[
[R`Il primo può aver causato il secondo`,R`Perché sia causa, un segnale deve fare il tragitto. A quale velocità, se $\Delta x>c\Delta t$?`,0],
[R`Avvengono nello stesso luogo in qualche riferimento`,R`Nello stesso luogo $\Delta x'=0$, quindi $\Delta s^2=-c^2\Delta t'^2$. Che segno ha?`,1],
[R`Sono simultanei per tutti`,R`La simultaneità dipende dal riferimento. Qui esiste **un** riferimento in cui lo sono.`,0]],
a:[R`$\Delta s^2>0$ significa $|\Delta x|>c|\Delta t|$.`,R`Neppure la luce può collegarli: niente causalità.`,R`Il segno di $\Delta t'=\gamma(\Delta t-v\Delta x/c^2)$ può cambiare scegliendo $v<c$.`],
p:R`Se nessun segnale può unirli, l'ordine non è fisico e può invertirsi senza paradossi. La causalità è salva perché per gli eventi di tipo tempo l'ordine è uguale per tutti.`},
{t:R`Due gemelli si separano: uno resta a Terra, l'altro va e torna ad alta velocità. Al ritorno, chi è più giovane e perché?`,g:R`Il viaggiatore: la sua linea di universo ha tempo proprio minore`,s:[
[R`Hanno la stessa età: il moto è relativo`,R`I due percorsi sono davvero equivalenti? Uno dei due ha dovuto invertire la rotta.`,2],
[R`Quello rimasto a Terra`,R`Confronta $d\tau=dt\sqrt{1-v^2/c^2}$ per chi ha $v=0$ e per chi ha $v\neq0$.`,2],
[R`Il viaggiatore, perché il motore disturba gli orologi`,R`L'esito vale con ogni orologio e con accelerazioni brevi a piacere. Conta la geometria del percorso.`,2]],
a:[R`Un orologio misura la "lunghezza" della propria traiettoria nello spaziotempo.`,R`$\Delta\tau=\int\sqrt{1-v^2/c^2}\,dt$.`,R`Dove $v\ne0$ la radice è minore di 1.`],
p:R`Tra due eventi la linea **dritta** ha il tempo proprio **massimo**: in Euclide la retta è la più corta, qui il segno meno ribalta tutto. Ricorda questa idea: diventerà il moto in un campo gravitazionale.`}],
m:[
{t:R`Usando $ct'=\gamma(ct-\beta x)$ e $x'=\gamma(x-\beta ct)$, quanto vale $-(ct')^2+x'^2$?`,g:R`$-(ct)^2+x^2$`,s:[
[R`$\gamma^2\left[-(ct)^2+x^2\right]$`,R`Il fattore $\gamma^2$ c'è, ma c'è anche un $(1-\beta^2)$. Quanto fa il loro prodotto?`,1],
[R`$-(ct)^2+x^2-4\gamma^2\beta\,ct\,x$`,R`Controlla i doppi prodotti: hanno segni opposti nei due quadrati, dopo il meno davanti.`,1],
[R`$(ct)^2+x^2$`,R`Questa è la distanza euclidea, conservata dalle rotazioni. Con Lorentz il segno conta.`,1]],
a:[R`Sviluppa i quadrati: $\gamma^2\left[-(ct-\beta x)^2+(x-\beta ct)^2\right]$.`,R`I doppi prodotti $\pm2\beta\,ct\,x$ si cancellano.`,R`Resta $\gamma^2(1-\beta^2)\left[-(ct)^2+x^2\right]$.`],
p:R`$\gamma^2(1-\beta^2)=1$: l'intervallo è invariante. Lorentz sta a $\Delta s^2$ come le rotazioni stanno alla distanza.`},
{t:R`Per un corpo con velocità $v$, da $ds^2=-c^2d\tau^2$ e $ds^2=-c^2dt^2+dx^2$ segue…`,g:R`$d\tau=dt\sqrt{1-v^2/c^2}$`,s:[
[R`$d\tau=dt\sqrt{1+v^2/c^2}$`,R`Dividi per $-c^2$: che segno prende $dx^2$?`,2],
[R`$d\tau=\dfrac{dt}{\sqrt{1-v^2/c^2}}$`,R`Il tempo proprio è maggiore o minore di quello coordinato? Raccogli $dt^2$ senza invertire.`,2],
[R`$d\tau=dt-\dfrac{dx}{c}$`,R`Non puoi estrarre la radice termine a termine: $\sqrt{a^2-b^2}\ne a-b$.`,2]],
a:[R`Uguaglia: $c^2d\tau^2=c^2dt^2-dx^2$.`,R`Raccogli $c^2dt^2$ e usa $dx/dt=v$.`,R`$d\tau^2=dt^2(1-v^2/c^2)$.`],
p:R`La dilatazione del tempo è contenuta nella geometria: $dt=\gamma\,d\tau$.`}],
b:[
{t:R`Due lampi: $\Delta t=1$ s, distanza $\Delta x=2$ secondi-luce. Un segnale partito dal primo può raggiungere il secondo in tempo?`,g:R`No, servirebbe una velocità $2c$`,s:[[R`Sì, con la luce`,R`In 1 s la luce copre 1 secondo-luce, e la distanza è 2.`],[R`Sì, con un corpo molto veloce`,R`Nessun corpo supera $c$, e qui non basta neppure $c$.`],[R`Dipende dall'osservatore`,R`Che un segnale arrivi o no è un fatto uguale per tutti.`]],
a:[R`Velocità necessaria: $\Delta x/\Delta t$.`],p:R`$\Delta s^2=-1+4=3>0$: tipo spazio, nessun legame causale, e l'ordine può cambiare con l'osservatore.`},
{t:R`Quanto vale $\gamma^2(1-\beta^2)$?`,g:R`$1$`,s:[[R`$\gamma$`,R`$\gamma^2$ è già senza radice.`],[R`$\beta^2$`,R`Scrivi $\gamma^2=\frac{1}{1-\beta^2}$ e semplifica.`],[R`$0$`,R`Zero solo se $\beta=1$, ma allora $\gamma$ non esiste.`]],
a:[R`$\gamma^2=\dfrac{1}{1-\beta^2}$.`],p:R`È l'identità che rende invariante $-(ct)^2+x^2$. Se in un riferimento $\Delta x'=0$, l'invariante è $-c^2\Delta t'^2$: negativo.`},
{t:R`Un orologio fermo ha $v=0$, uno in viaggio ha $v=0{,}8c$. Dopo $\Delta t=10$ anni terrestri, quanti ne segnano, con $d\tau=dt\sqrt{1-v^2/c^2}$?`,g:R`10 e 6 anni`,s:[[R`10 e 10 anni`,R`La radice vale 1 solo per quello fermo.`],[R`10 e 16,7 anni`,R`Hai diviso per la radice anziché moltiplicare.`],[R`10 e 3,6 anni`,R`$1-0{,}64=0{,}36$, poi manca la radice.`]],
a:[R`$\sqrt{1-0{,}64}=0{,}6$.`],p:R`$10\cdot0{,}6=6$. Chi si muove accumula meno tempo proprio.`}],
gen:[()=>{const T=caso(2,9);let X=caso(1,10);if(caso(0,3)===0)X=T;const s=X*X-T*T,k=s<0?0:s>0?1:2,n=['tipo tempo: può esserci un legame causale','tipo spazio: nessun legame causale','tipo luce: li collega solo un raggio'];const o=[0,1,2].filter(j=>j!==k);const alt=T*T+X*X;return{t:R`Due eventi distano $c\Delta t=${T}$ e $\Delta x=${X}$ (stesse unità). Quanto vale $\Delta s^2$ e che cosa significa?`,g:R`$${s}$, ${n[k]}`,s:[[R`$${s===0?alt:-s}$, ${n[o[0]]}`,R`Riguarda il segno: quale termine porta il meno nella nostra convenzione?`,1],[R`$${alt}$, ${n[k===1?0:1]}`,R`Hai sommato i quadrati come in Euclide. Nello spaziotempo il tempo entra con il meno.`,1],[R`$${s}$, ${n[o[1]]}`,R`Il numero va bene. Ora confronta $\Delta x$ con $c\Delta t$: la luce ce la fa?`,0]],a:[R`$\Delta s^2=-(c\Delta t)^2+\Delta x^2$.`,R`$-${T*T}+${X*X}$.`,R`Negativo: tempo. Zero: luce. Positivo: spazio.`],p:R`$-${T*T}+${X*X}=${s}$: ${n[k]}.`}}]}
);
