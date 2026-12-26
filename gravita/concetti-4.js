// Parte 3: la gravità come geometria
CONCETTI.push(
{id:'equivalenza',parte:2,nome:'Principio di equivalenza',f:R`m_i=m_g`,pre:'impulso',
lez:R`La massa che misura l'inerzia ($F=m_ia$) e quella che misura l'attrazione ($F=m_gg$) sono uguali: quindi $a=g$ per ogni corpo. Se tutti cadono allo stesso modo, in un ascensore in **caduta libera** la gravità scompare: localmente è come lo spazio vuoto. Al contrario, un razzo che accelera a $g$ riproduce la gravità. Conseguenze immediate: la luce si curva in un campo gravitazionale, e gli orologi più in basso vanno più piano, $\frac{\Delta\nu}{\nu}\approx\frac{gh}{c^2}$. Ma l'equivalenza è solo **locale**: su distanze grandi le maree svelano la vera gravità. Se la traiettoria di caduta non dipende dal corpo, forse non è una proprietà del corpo, ma dello spaziotempo.`,
i:[
{t:R`Sei in una cabina chiusa e senza peso: gli oggetti ti galleggiano attorno. Che cosa puoi concludere con esperimenti brevi, in una cabina piccola?`,g:R`Sono in caduta libera oppure lontano da ogni massa: non distinguo`,s:[
[R`Sono lontano da ogni pianeta`,R`Gli astronauti in orbita galleggiano a 400 km dalla Terra, dove $g$ è circa il 90% di quella al suolo. Perché?`,0],
[R`Qualcosa ha annullato la gravità`,R`Nessuno schermo la annulla. Che cosa succede se tu e la cabina cadete insieme?`,0],
[R`Sto accelerando con i motori accesi`,R`Con i motori accesi sentiresti il pavimento spingerti.`,1]],
a:[R`Immagina che si spezzi il cavo dell'ascensore.`,R`Tu, gli oggetti e la cabina cadete con la stessa accelerazione.`,R`L'accelerazione relativa è zero, proprio come nello spazio vuoto.`],
p:R`È il "pensiero più felice" di Einstein: chi cade non sente il proprio peso. La gravità si può eliminare localmente scegliendo il riferimento.`},
{t:R`Un raggio di luce attraversa in orizzontale un razzo che accelera verso l'alto. Che cosa ne deduce Einstein per un laboratorio fermo sulla Terra?`,g:R`Che anche la gravità curva la luce`,s:[
[R`Nulla: la luce non ha massa`,R`Nel razzo la luce si incurva verso il pavimento, massa o non massa. Il razzo e il laboratorio sono distinguibili?`,1],
[R`Che la luce sulla Terra rallenta`,R`Localmente la velocità è sempre $c$. Guarda la forma della traiettoria nella figura.`,1],
[R`Che la luce si curva solo nei razzi`,R`Allora un esperimento con la luce distinguerebbe razzo e Terra. Il principio che cosa dice?`,1]],
a:[R`Dentro il razzo, mentre la luce viaggia il pavimento sale.`,R`Visto dall'interno il raggio si piega verso il basso.`,R`Per il principio di equivalenza lo stesso accade in un campo gravitazionale.`],
p:R`Se i due laboratori sono equivalenti, la luce cade anche sulla Terra. L'eclissi del 1919 lo confermò.`}],
m:[
{t:R`Da $m_i a=m_g g$ con $m_i=m_g$ segue $a=g$. Perché è così importante per Einstein?`,g:R`La traiettoria di caduta non dipende dal corpo, come una proprietà dello spazio`,s:[
[R`Perché dimostra che $g$ è costante ovunque`,R`$g$ varia con la quota. Che cosa invece non varia, in uno stesso punto?`,0],
[R`Perché i corpi pesanti cadono più in fretta`,R`È il contrario: dove finisce la massa nell'equazione?`,0],
[R`Perché la massa inerziale è trascurabile`,R`Non è trascurabile: si semplifica. È diverso.`,0]],
a:[R`Semplifica le masse.`,R`Nell'accelerazione non resta nessuna proprietà del corpo.`,R`Nel caso elettrico resterebbe $q/m$, diverso per ogni corpo.`],
p:R`Per nessun'altra forza è così. Se tutti i corpi seguono la stessa curva, la curva appartiene allo spaziotempo: è l'indizio della geometria.`},
{t:R`In un razzo che accelera a $g$, un fotone sale per un'altezza $h$ in un tempo $t\approx h/c$. In quel tempo il soffitto ha guadagnato velocità $gh/c$. La frequenza ricevuta in alto è…`,g:R`$\nu\left(1-\dfrac{gh}{c^2}\right)$`,s:[
[R`$\nu\left(1+\dfrac{gh}{c^2}\right)$`,R`Il soffitto si allontana dalla luce che lo insegue: le creste arrivano più rade o più fitte?`,2],
[R`$\nu\left(1-\dfrac{gh}{c}\right)$`,R`Controlla le unità: l'effetto Doppler dipende da $v/c$, con $v=gh/c$.`,2],
[R`$\nu$`,R`Il soffitto all'arrivo ha una velocità diversa da quella che aveva il pavimento all'emissione.`,2]],
a:[R`Effetto Doppler: $\Delta\nu/\nu\approx-v/c$ per chi si allontana.`,R`$v=g\,t=gh/c$.`,R`$v/c=gh/c^2$.`],
p:R`Per equivalenza accade anche in un campo gravitazionale: la luce che sale si arrossa, cioè gli orologi in basso battono più lentamente. Verificato in una torre di 22,5 m nel 1960.`}],
b:[
{t:R`Si spezza il cavo dell'ascensore mentre tieni una mela. La lasci. Nella cabina la mela…`,g:R`resta accanto alla tua mano`,s:[[R`cade ai tuoi piedi`,R`Anche i tuoi piedi cadono, con la stessa accelerazione.`],[R`vola al soffitto`,R`Cade insieme al soffitto, alla stessa accelerazione.`],[R`cade più lentamente di te perché pesa meno`,R`$a=g$ non contiene la massa.`]],
a:[R`Tutto cade con $a=g$.`],p:R`Le masse si semplificano, tutto cade insieme, e il peso sparisce: così galleggiano anche gli astronauti, che cadono attorno alla Terra.`},
{t:R`In un razzo nello spazio vuoto, con i motori che danno $a=9{,}8$ m/s², lasci una palla. Visto da dentro, che cosa accade?`,g:R`La palla "cade" sul pavimento come sulla Terra`,s:[[R`La palla galleggia`,R`La palla smette di accelerare, ma il pavimento no.`],[R`La palla vola al soffitto`,R`Il pavimento le va incontro, non il soffitto.`],[R`La palla resta indietro fuori dal razzo`,R`Prima di uscire incontra il pavimento.`]],
a:[R`Guarda da fuori: la palla va a velocità costante, il pavimento accelera.`],p:R`Dentro è indistinguibile da un laboratorio sulla Terra. Vale anche per la luce: il pavimento le sale incontro, quindi il raggio appare curvo.`},
{t:R`Un'ambulanza si allontana da te. Come senti la sirena?`,g:R`Più grave: frequenza minore`,s:[[R`Più acuta`,R`Acuta quando si avvicina.`],[R`Uguale`,R`Ogni cresta parte da più lontano della precedente.`],[R`Più debole ma della stessa altezza`,R`L'intensità cala, ma cambia anche la distanza tra le creste.`]],
a:[R`Le creste arrivano più distanziate.`],p:R`Effetto Doppler: $\Delta\nu/\nu\approx-v/c$ per la luce. Con $v=gh/c$ dà il redshift gravitazionale $gh/c^2$.`}],
gen:[()=>{const m=caso(4,9)*10,a=caso(1,8),giu=caso(0,1);const N=m*(giu?10-a:10+a);return{t:R`Una bilancia in un ascensore che accelera verso ${giu?'il basso':'l’alto'} a $${a}$ m/s² regge una persona di $${m}$ kg. Quanto segna, con $g=10$ m/s²?`,g:R`$${N}$ N`,s:[[R`$${m*10}$ N`,R`Questo è il peso da fermo. L'accelerazione dell'ascensore non cambia nulla?`,1],[R`$${m*(giu?10+a:10-a)}$ N`,R`Pensa al caso estremo: in caduta libera, $a=g$ verso il basso, la bilancia segna zero.`,0],[R`$${m*a}$ N`,R`Questa è la forza netta. La bilancia misura la forza del pavimento $N$.`,1]],a:[R`La bilancia misura $N$, la spinta del pavimento.`,R`Secondo Newton: $N-mg=\pm ma$.`,R`$N=m(g${giu?'-':'+'}a)=${m}\cdot${giu?10-a:10+a}$.`],p:R`$N=${m}\cdot${giu?10-a:10+a}=${N}$ N. Dall'interno è come se la gravità valesse $${giu?10-a:10+a}$ m/s²: accelerazione e gravità non si distinguono.`}}]},

{id:'curvo',parte:2,nome:'La metrica in uno spazio curvo',f:R`ds^2=g_{\mu\nu}(x)\,dx^\mu dx^\nu`,pre:['metrica','equivalenza'],
lez:R`Se la metrica dipende dal punto, passi di coordinate uguali valgono distanze diverse. Nel piano in polari $ds^2=dr^2+r^2d\varphi^2$; su una sfera di raggio $a$ $$ds^2=a^2d\theta^2+a^2\sin^2\!\theta\,d\varphi^2$$ Una metrica variabile non implica curvatura: il piano in polari resta piatto, perché tornando a $x,y$ la metrica diventa costante. La sfera no: nessun cambio di coordinate la spiana tutta. In ogni punto però si possono scegliere coordinate in cui $g_{\mu\nu}=\eta_{\mu\nu}$ e le derivate prime si annullano: è l'ascensore in caduta libera, tradotto in geometria. Le derivate **seconde** in generale non si possono eliminare: lì sta la curvatura.`,
i:[
{t:R`Due aerei partono dall'equatore, paralleli, entrambi verso nord. Volano dritti ma si avvicinano fino a incontrarsi al polo. Perché?`,g:R`Perché la superficie è curva, senza alcuna forza tra loro`,s:[
[R`Una forza li attrae`,R`I piloti non girano mai il volante e non sentono spinte laterali. Allora da dove viene l'avvicinamento?`,0],
[R`Non volavano davvero dritti`,R`Ciascuno segue un meridiano: è il percorso più dritto possibile sulla sfera.`,0],
[R`Non erano davvero paralleli in partenza`,R`Entrambi formano 90° con l'equatore. Nel piano basterebbe perché non si incontrino.`,0]],
a:[R`I meridiani sono perpendicolari all'equatore.`,R`Nel piano due rette parallele restano parallele.`,R`Qui non vale il postulato di Euclide: che cosa cambia?`],
p:R`Ecco l'idea di Einstein: ciò che sembra una forza di attrazione può essere geometria. Le mele e i pianeti sono quegli aerei.`},
{t:R`Nel piano in coordinate polari, $g_{\varphi\varphi}=r^2$ cambia da punto a punto. Il piano è curvo?`,g:R`No: con altre coordinate la metrica torna costante`,s:[
[R`Sì: la metrica non è costante`,R`Il foglio è lo stesso di prima, hai solo cambiato griglia. Può diventare curvo per questo?`,1],
[R`Sì, ma solo vicino all'origine`,R`Nell'origine le coordinate polari funzionano male, il foglio no.`,1],
[R`Dipende dalle unità di misura`,R`Le unità cambiano la metrica di un fattore costante. Qui la questione è: si può renderla ovunque costante?`,1]],
a:[R`Poni $x=r\cos\varphi$, $y=r\sin\varphi$.`,R`$ds^2=dx^2+dy^2$.`,R`Coordinate curve non significano spazio curvo.`],
p:R`Serve un criterio che non dipenda dalle coordinate per distinguere i due casi. Sarà il tensore di Riemann.`}],
m:[
{t:R`Su una sfera $ds^2=a^2d\theta^2+a^2\sin^2\!\theta\,d\varphi^2$. Quanto è lungo il parallelo $\theta=\theta_0$?`,g:R`$2\pi a\sin\theta_0$`,s:[
[R`$2\pi a$`,R`Questo è l'equatore. Vicino al polo un parallelo è altrettanto lungo?`,2],
[R`$2\pi a\,\theta_0$`,R`$a\theta_0$ è la distanza dal polo **sulla** superficie. Nel piano la circonferenza sarebbe questa: sulla sfera è di più o di meno?`,2],
[R`$2\pi a^2\sin^2\theta_0$`,R`Questo ha le unità di un'area: manca una radice.`,2]],
a:[R`Lungo il parallelo $d\theta=0$.`,R`$ds=a\sin\theta_0\,d\varphi$.`,R`Integra $\varphi$ da 0 a $2\pi$.`],
p:R`Il raggio misurato sulla superficie è $a\theta_0$, ma la circonferenza è minore di $2\pi\,a\theta_0$: chi vive sulla sfera scopre la curvatura **dall'interno**, senza guardare da fuori.`},
{t:R`In un punto qualsiasi dello spaziotempo curvo, che cosa si può ottenere scegliendo bene le coordinate?`,g:R`$g_{\mu\nu}=\eta_{\mu\nu}$ e $\partial_\lambda g_{\mu\nu}=0$ in quel punto`,s:[
[R`$g_{\mu\nu}=\eta_{\mu\nu}$ in tutto lo spaziotempo`,R`Se fosse possibile ovunque, lo spazio sarebbe piatto. L'equivalenza vale in tutto l'ascensore o solo localmente?`,1],
[R`$g_{\mu\nu}=\eta_{\mu\nu}$ e tutte le derivate nulle, anche le seconde`,R`Allora anche le maree sparirebbero. Che cosa resta in un ascensore grande?`,1],
[R`$g_{\mu\nu}=0$`,R`Una metrica nulla darebbe distanze nulle.`,1]],
a:[R`Pensa all'ascensore in caduta libera.`,R`In un punto tutto sembra piatto, al primo ordine.`,R`Le derivate seconde sopravvivono: sono le maree.`],
p:R`È il principio di equivalenza in forma matematica. La curvatura vive nelle derivate seconde della metrica.`}],
b:[
{t:R`Sulla sfera, un triangolo con due vertici sull'equatore e uno al polo ha due angoli di 90°. La somma degli angoli è…`,g:R`maggiore di 180°`,s:[[R`uguale a 180°`,R`$90+90$ fa già 180, e manca l'angolo al polo.`],[R`minore di 180°`,R`Somma i due angoli all'equatore.`],[R`indefinita`,R`Gli angoli si misurano benissimo sulla superficie.`]],
a:[R`$90°+90°+\alpha$.`],p:R`Su una superficie curva la geometria di Euclide non vale: e "dritto" non implica "resta parallelo". Nessuna forza, solo forma.`},
{t:R`Prendi un foglio piano e disegnaci sopra una griglia di linee curve. Che cosa è cambiato?`,g:R`Solo le etichette dei punti, non il foglio`,s:[[R`Il foglio è diventato curvo`,R`La somma degli angoli di un triangolo sul foglio è ancora 180°.`],[R`Le distanze tra i punti`,R`Due puntini restano alla stessa distanza, qualunque griglia tu disegni.`],[R`Nulla, neppure le componenti della metrica`,R`Le componenti cambiano, proprio per ridare le stesse distanze.`]],
a:[R`Misura con un righello prima e dopo.`],p:R`La metrica cambia componenti per compensare la griglia. Su un foglio puoi tornare a componenti costanti ovunque; su una sfera solo in un punto alla volta.`},
{t:R`Vicino a un polo ($\theta$ piccolo), un parallelo della Terra è lungo…`,g:R`poco: tende a zero al polo`,s:[[R`quanto l'equatore`,R`Al polo fai il giro del mondo in un passo.`],[R`il doppio dell'equatore`,R`L'equatore è il parallelo più lungo.`],[R`infinito`,R`Al polo il cerchio si riduce a un punto.`]],
a:[R`Il raggio del parallelo, visto dall'asse, è $a\sin\theta$.`],p:R`Circonferenza $2\pi a\sin\theta$: massima per $\theta=90°$, zero ai poli.`}],
gen:[()=>{const a=caso(2,9)*2,[g,s,n]=uno([[30,.5,R`\tfrac12`],[90,1,'1'],[150,.5,R`\tfrac12`]]);return{t:R`Su una sfera di raggio $a=${a}$ con $ds^2=a^2d\theta^2+a^2\sin^2\!\theta\,d\varphi^2$, quanto misura il tratto di parallelo $\theta=${g}°$ con $\Delta\varphi=2$ radianti?`,g:R`$${a*s*2}$`,s:[[R`$${a*2*(s===1?.5:1)}$`,s===1?R`Controlla il seno di 90°.`:R`Sarebbe così sull'equatore. Quanto vale $\sin${g}°$?`,2],[R`$${a*a*s*s*2}$`,R`Hai usato $g_{\varphi\varphi}$ senza estrarre la radice: $ds=\sqrt{g_{\varphi\varphi}}\,d\varphi$.`,2],[R`$2$`,R`Questa è la differenza di coordinata. Chi la trasforma in distanza?`,1]],a:[R`Lungo un parallelo $d\theta=0$.`,R`$ds=a\sin\theta\,d\varphi$.`,R`$\sin${g}°=${n}$.`],p:R`$${a}\cdot${n}\cdot2=${a*s*2}$.`}},
()=>{const [a,b,h]=uno([[3,4,5],[6,8,10],[5,12,13],[12,5,13],[8,15,17]]);const r=uno([2,4,5].filter(d=>b%d===0));const f=b/r;return{t:R`Nel piano in polari ($ds^2=dr^2+r^2d\varphi^2$), a $r=${r}$ un vettore ha $V^r=${a}$, $V^\varphi=${f}$. Quanto è lungo?`,g:R`$${h}$`,s:[[R`$\sqrt{${a*a+f*f}}$`,R`Hai usato Pitagora con le componenti nude. La metrica pesa $V^\varphi$ con $r^2$.`,1],[R`$${a+b}$`,R`Le lunghezze perpendicolari si sommano in quadratura.`,1],[R`$${h*h}$`,R`Questo è il quadrato della lunghezza.`,1]],a:[R`$|V|^2=g_{\mu\nu}V^\mu V^\nu$.`,R`$|V|^2=(V^r)^2+r^2(V^\varphi)^2$.`,R`$${a*a}+${r*r}\cdot${f*f}$.`],p:R`$|V|^2=${a*a}+${b*b}=${h*h}$, quindi $|V|=${h}$.`}}]},

{id:'christoffel',parte:2,nome:'Derivata covariante e Christoffel',f:R`\nabla_\mu V^\nu=\partial_\mu V^\nu+\Gamma^\nu_{\mu\lambda}V^\lambda`,pre:['curvo','derivate'],
lez:R`In coordinate curve i vettori di base cambiano da punto a punto: un vettore costante può avere componenti variabili. La derivata parziale delle componenti quindi non basta, e non è un tensore. Si corregge con i **simboli di Christoffel**: $$\nabla_\mu V^\nu=\partial_\mu V^\nu+\Gamma^\nu_{\mu\lambda}V^\lambda,\qquad\nabla_\mu W_\nu=\partial_\mu W_\nu-\Gamma^\lambda_{\mu\nu}W_\lambda$$ Chiedendo che $\nabla_\lambda g_{\mu\nu}=0$ e che $\Gamma$ sia simmetrico in basso, la metrica li determina: $$\Gamma^\lambda_{\mu\nu}=\tfrac12g^{\lambda\sigma}\left(\partial_\mu g_{\sigma\nu}+\partial_\nu g_{\sigma\mu}-\partial_\sigma g_{\mu\nu}\right)$$ I $\Gamma$ **non** sono tensori: possono annullarsi in un punto cambiando coordinate, come la gravità nell'ascensore. Nel piano in polari: $\Gamma^r_{\varphi\varphi}=-r$, $\Gamma^\varphi_{r\varphi}=\frac1r$.`,
i:[
{t:R`Nel piano in polari, un campo di vettori **tutti uguali e paralleli** ha componenti $V^r,V^\varphi$ che cambiano da punto a punto. Perché?`,g:R`Perché cambiano le direzioni di base $\hat r$ e $\hat\varphi$`,s:[
[R`Perché il piano è curvo`,R`Il piano è piatto. Nella figura guarda che cosa fanno le freccette di base lungo il cammino.`,0],
[R`Perché il campo in realtà non è costante`,R`In coordinate $x,y$ le componenti sono costanti: il campo è lo stesso.`,0],
[R`Perché $V$ non è un vettore`,R`È un vettore onesto. Cambiano le componenti: rispetto a che cosa?`,0]],
a:[R`Guarda le basi nella figura mentre il punto si muove.`,R`La direzione $\hat r$ punta sempre lontano dall'origine.`,R`Freccia ferma, assi che ruotano: le componenti cambiano.`],
p:R`$\Gamma$ tiene conto proprio di questo: sottrae la variazione dovuta agli assi e lascia quella vera del vettore.`},
{t:R`I $\Gamma^\lambda_{\mu\nu}$ possono annullarsi in un punto scegliendo coordinate opportune. A che cosa corrispondono in fisica?`,g:R`Alla "forza" di gravità, che sparisce in caduta libera`,s:[
[R`Alla massa del corpo`,R`I $\Gamma$ dipendono solo dalla metrica e dalle coordinate, non dal corpo.`,1],
[R`Alla curvatura vera, uguale per tutti`,R`Se fosse un tensore non potrebbe annullarsi solo per qualcuno. Ma qui può.`,1],
[R`All'energia della materia`,R`L'energia sarà la sorgente. Qui cerchiamo ciò che scompare dentro un ascensore che cade.`,1]],
a:[R`Un tensore non può essere zero per uno e non zero per un altro.`,R`I $\Gamma$ sì: non sono un tensore.`,R`Quale effetto fisico c'è per chi sta in piedi e non c'è per chi cade?`],
p:R`I $\Gamma$ sono il "campo gravitazionale" nel senso di Newton: dipendono dal riferimento. Potenziale: $g$. Campo: $\Gamma$. Marea: derivata di $\Gamma$.`}],
m:[
{t:R`Nel piano in polari $g_{\varphi\varphi}=r^2$. Quanto vale $\Gamma^r_{\varphi\varphi}=\tfrac12g^{rr}\left(\partial_\varphi g_{r\varphi}+\partial_\varphi g_{r\varphi}-\partial_rg_{\varphi\varphi}\right)$?`,g:R`$-r$`,s:[
[R`$r$`,R`Guarda il segno davanti all'ultimo termine.`,2],
[R`$-2r$`,R`Davanti alla parentesi c'è $\frac12$.`,2],
[R`$0$`,R`I primi due termini sono nulli, ma il terzo? $r^2$ dipende da $r$.`,2]],
a:[R`$g_{r\varphi}=0$: i primi due termini spariscono.`,R`$\partial_r(r^2)=2r$.`,R`$\frac12\cdot1\cdot(-2r)$.`],
p:R`$\Gamma^r_{\varphi\varphi}=-r$. È il termine centrifugo: l'equazione del moto conterrà $\ddot r-r\dot\varphi^2=0$.`},
{t:R`Quale espressione è corretta per un covettore?`,g:R`$\nabla_\mu W_\nu=\partial_\mu W_\nu-\Gamma^\lambda_{\mu\nu}W_\lambda$`,s:[
[R`$\nabla_\mu W_\nu=\partial_\mu W_\nu+\Gamma^\lambda_{\mu\nu}W_\lambda$`,R`$W_\nu V^\nu$ è uno scalare: le correzioni di $W$ e di $V$ devono cancellarsi. Con quali segni?`,1],
[R`$\nabla_\mu W_\nu=\partial_\mu W_\nu-\Gamma^\nu_{\mu\lambda}W_\lambda$`,R`A destra $\nu$ è in alto e $\lambda$ è due volte in basso. La grammatica degli indici protesta.`,1],
[R`$\nabla_\mu W_\nu=\partial_\mu W_\nu$`,R`Anche i covettori hanno componenti riferite a una base che cambia.`,0]],
a:[R`Per uno scalare $\nabla_\mu(W_\nu V^\nu)=\partial_\mu(W_\nu V^\nu)$.`,R`Per $V^\nu$ la correzione è $+\Gamma$.`,R`Per compensare, quella di $W_\nu$ è $-\Gamma$, con l'indice $\nu$ in basso.`],
p:R`Più per ogni indice alto, meno per ogni indice basso. Per $g_{\mu\nu}$ ci sono due termini con il meno.`}],
b:[
{t:R`Un vento soffia ovunque verso est. Cammini in cerchio attorno a una piazza, guardando sempre il centro. Il vento lo senti…`,g:R`prima di fronte, poi di lato, poi alle spalle`,s:[[R`sempre dalla stessa parte del corpo`,R`Il tuo orientamento cambia lungo il cerchio.`],[R`sempre di fronte`,R`Di fronte lo senti solo in un punto del cerchio.`],[R`più forte dove giri`,R`L'intensità è la stessa: cambia la direzione rispetto a te.`]],
a:[R`Il vento è costante, tu ruoti.`],p:R`Vento costante, componenti variabili: la colpa è della base che ruota. $\Gamma V$ corregge questo effetto.`},
{t:R`Un tensore è zero nelle coordinate di chi cade. Nelle coordinate di chi sta fermo a terra vale…`,g:R`zero`,s:[[R`un valore diverso da zero`,R`La legge dei tensori è omogenea: da zeri vengono solo zeri.`],[R`dipende dalla velocità`,R`Zero moltiplicato per qualunque matrice…`],[R`infinito`,R`Una trasformazione regolare non crea infiniti.`]],
a:[R`$T'=\frac{\partial x}{\partial x'}\frac{\partial x}{\partial x'}T$.`],p:R`I $\Gamma$ invece possono essere nulli per chi cade e non nulli per chi sta a terra: quindi non sono tensori. Le correzioni con $\Gamma$ servono a cancellare ciò che di non tensoriale c'è nella derivata parziale.`},
{t:R`Se $g_{\varphi\varphi}=r^2$, quali derivate prime di $g_{\varphi\varphi}$ sono diverse da zero?`,g:R`Solo $\partial_rg_{\varphi\varphi}=2r$`,s:[[R`Solo $\partial_\varphi g_{\varphi\varphi}=2r$`,R`$r^2$ contiene $\varphi$?`],[R`Nessuna`,R`$r^2$ varia con $r$.`],[R`$\partial_rg_{\varphi\varphi}=r$`,R`Derivata di $r^2$.`]],
a:[R`Deriva $r^2$.`],p:R`Un solo ingrediente, $2r$. Con $\frac12$ e il segno: $\Gamma^r_{\varphi\varphi}=-\frac12\cdot2r=-r$; e $\Gamma^\varphi_{r\varphi}=\frac12\cdot\frac{1}{r^2}\cdot2r=\frac1r$.`}],
gen:[()=>{const n=caso(1,3),k=caso(1,3),K=k*k;const c=K===1?'':K;const P=(q,e)=>e===0?(q||'1'):(q===1?'':q)+'r'+(e===1?'':`^{${e}}`);return{t:R`In una metrica $ds^2=dr^2+${c}r^{${2*n}}d\varphi^2$, quanto vale $\Gamma^r_{\varphi\varphi}=-\tfrac12\partial_rg_{\varphi\varphi}$?`,g:R`$-${P(n*K,2*n-1)}$`,s:[[R`$-${P(2*n*K,2*n-1)}$`,R`La derivata è giusta: resta il fattore $\frac12$.`,2],[R`$${P(n*K,2*n-1)}$`,R`Il segno: da dove viene il meno nella formula?`,2],[R`$-${P(n*K,2*n)}$`,R`Derivando, l'esponente di $r$ deve scendere di uno.`,2]],a:[R`$g_{\varphi\varphi}=${c}r^{${2*n}}$.`,R`$\partial_rg_{\varphi\varphi}=${P(2*n*K,2*n-1)}$.`,R`Moltiplica per $-\frac12$.`],p:R`$-\tfrac12\cdot${P(2*n*K,2*n-1)}=-${P(n*K,2*n-1)}$. Per $g_{\varphi\varphi}=r^2$ si ritrova $-r$.`}},
()=>{const n=caso(1,5);return{t:R`Se $g_{\varphi\varphi}=r^{${2*n}}$ (metrica diagonale), quanto vale $\Gamma^\varphi_{r\varphi}=\tfrac12g^{\varphi\varphi}\partial_rg_{\varphi\varphi}$?`,g:R`$\dfrac{${n}}{r}$`,s:[[R`$\dfrac{${2*n}}{r}$`,R`Manca il fattore $\frac12$.`,2],[R`$${n}\,r^{${4*n-1}}$`,R`$g^{\varphi\varphi}$ con gli indici in alto è l'**inversa** di $g_{\varphi\varphi}$.`,2],[R`$-\dfrac{${n}}{r}$`,R`Il segno meno sta in $\Gamma^r_{\varphi\varphi}$. Qui è positivo?`,2]],a:[R`$g^{\varphi\varphi}=r^{-${2*n}}$.`,R`$\partial_rg_{\varphi\varphi}=${2*n}r^{${2*n-1}}$.`,R`$\tfrac12\cdot r^{-${2*n}}\cdot${2*n}r^{${2*n-1}}$.`],p:R`Viene $\frac{${n}}{r}$. In generale è $\partial_r\ln\sqrt{g_{\varphi\varphi}}$.`}}]},

{id:'geodetiche',parte:2,nome:'Le geodetiche',f:R`\ddot x^\lambda+\Gamma^\lambda_{\mu\nu}\dot x^\mu\dot x^\nu=0`,pre:'christoffel',
lez:R`Una **geodetica** è la curva più dritta possibile: trasporta la propria velocità parallelamente a sé stessa, $u^\mu\nabla_\mu u^\lambda=0$. Per esteso: $$\frac{d^2x^\lambda}{d\tau^2}+\Gamma^\lambda_{\mu\nu}\frac{dx^\mu}{d\tau}\frac{dx^\nu}{d\tau}=0$$ Per un corpo massivo è anche la curva che rende stazionario (localmente massimo) il tempo proprio. Nella teoria di Einstein un corpo in caduta libera **non subisce forze**: segue una geodetica. La massa non compare, ed è il principio di equivalenza. Chi sta in piedi sul pavimento, invece, è spinto fuori dalla sua geodetica. Se la metrica non dipende da una coordinata, la componente $u_\mu$ corrispondente si conserva: da qui energia e momento angolare.`,
i:[
{t:R`Secondo Einstein, chi sta **accelerando** in senso assoluto (cioè un accelerometro segna un valore diverso da zero)?`,g:R`Tu, seduto sulla sedia`,s:[
[R`Una mela mentre cade dall'albero (senza aria)`,R`Metti un accelerometro nella mela che cade: che cosa segna?`,0],
[R`La Luna in orbita`,R`Un astronauta in orbita galleggia: il suo accelerometro segna zero.`,0],
[R`Un satellite a motori spenti`,R`A motori spenti è in caduta libera. E chi galleggia, sente una spinta?`,0]],
a:[R`Un accelerometro misura le spinte di contatto.`,R`In caduta libera segna zero.`,R`Chi è spinto da qualcosa in questo momento?`],
p:R`La sedia ti spinge verso l'alto con 1 $g$, deviandoti dalla geodetica. La mela segue lo spaziotempo indisturbata. È il ribaltamento di prospettiva della teoria.`},
{t:R`La traiettoria di un sasso lanciato è una parabola molto curva. Come può essere "la linea più dritta"?`,g:R`È dritta nello spaziotempo, dove il tempo conta moltissimo ($ct$)`,s:[
[R`Lo spazio attorno alla Terra è fortemente curvo`,R`La curvatura dello spazio qui è circa una parte per miliardo. Ma il sasso si muove anche in un'altra dimensione.`,1],
[R`Non lo è: il sasso subisce una forza`,R`Questa è la lettura di Newton. Metti un accelerometro nel sasso.`,0],
[R`Lo è solo per la luce`,R`La luce segue geodetiche di tipo nullo, i corpi massivi quelle di tipo tempo. Entrambe sono geodetiche.`,1]],
a:[R`In 1 secondo di volo, quanto vale $ct$?`,R`300 000 km lungo il tempo, pochi metri nello spazio.`,R`La parabola è una deviazione minuscola rispetto a quella lunghezza.`],
p:R`In 1 s il sasso percorre 300 000 km nella direzione del tempo e devia di pochi metri: quasi una retta. La gravità di ogni giorno è curvatura del tempo più che dello spazio.`}],
m:[
{t:R`Nel piano in polari $\Gamma^r_{\varphi\varphi}=-r$. Quale equazione dà la componente $r$ della geodetica?`,g:R`$\ddot r-r\dot\varphi^2=0$`,s:[
[R`$\ddot r+r\dot\varphi^2=0$`,R`Inserisci $\Gamma=-r$ nella formula $\ddot x^\lambda+\Gamma\dot x\dot x=0$.`,2],
[R`$\ddot r=0$`,R`Una retta che passa di fianco all'origine: $r$ prima cala, poi cresce. Può avere $\ddot r=0$?`,2],
[R`$\ddot r-r\dot\varphi=0$`,R`Le velocità entrano in coppia: $\dot x^\mu\dot x^\nu$ con $\mu=\nu=\varphi$.`,2]],
a:[R`Poni $\lambda=r$ nell'equazione geodetica.`,R`L'unico $\Gamma^r$ non nullo è $\Gamma^r_{\varphi\varphi}$.`,R`$\ddot r+(-r)\dot\varphi\dot\varphi=0$.`],
p:R`È una retta scritta in polari: il "termine centrifugo" non è una forza, è geometria delle coordinate. Einstein dice lo stesso della gravità.`},
{t:R`Nell'equazione $\ddot x^\lambda+\Gamma^\lambda_{\mu\nu}\dot x^\mu\dot x^\nu=0$ non compare la massa del corpo. Che cosa rispecchia?`,g:R`Il principio di equivalenza`,s:[
[R`Che vale solo per la luce`,R`Il punto indica una derivata rispetto a $\tau$, che per la luce è nullo: l'equazione nasce per i corpi massivi, e per la luce si cambia parametro.`,0],
[R`Che la massa del corpo è trascurata per errore`,R`Non è un'approssimazione sul moto: Galileo aveva visto lo stesso con pesi diversi.`,0],
[R`Che i $\Gamma$ dipendono dalla massa del corpo`,R`I $\Gamma$ vengono dalla metrica, creata dalle **altre** masse.`,0]],
a:[R`Due corpi diversi, stessa posizione e velocità iniziali.`,R`Stessa equazione, stesse condizioni: stessa curva.`,R`È il fatto che piuma e martello cadono insieme.`],
p:R`L'universalità della caduta, che per Newton era una coincidenza ($m_i=m_g$), qui è automatica.`}],
b:[
{t:R`Quale strumento segna zero su un corpo in caduta libera?`,g:R`L'accelerometro`,s:[[R`L'orologio`,R`Il tempo proprio scorre comunque.`],[R`Il termometro`,R`La temperatura non c'entra con la caduta.`],[R`Il tachimetro rispetto al suolo`,R`Rispetto al suolo la velocità aumenta.`]],
a:[R`Il peso apparente sparisce.`],p:R`Zero sull'accelerometro: nessuna forza, solo geodetica. Seduto sulla sedia, segna 1 $g$. E vale per corpi di ogni massa.`},
{t:R`Quanta strada fa la luce in 1 s, e quanto cade un sasso nello stesso tempo, partendo da fermo?`,g:R`300 000 km contro 5 m`,s:[[R`300 km contro 5 m`,R`$c=3\cdot10^8$ m/s.`],[R`Circa la stessa`,R`$\frac12gt^2$ con $t=1$ s.`],[R`300 000 km contro 10 km`,R`$\frac12\cdot9{,}8\cdot1^2$ metri.`]],
a:[R`$\frac12gt^2\approx4{,}9$ m.`],p:R`Nel diagramma con $ct$, la linea del sasso è quasi perfettamente dritta: basta una curvatura minuscola per far cadere le cose.`},
{t:R`In $\Gamma^r_{\mu\nu}\dot x^\mu\dot x^\nu$, se l'unico $\Gamma^r$ non nullo è $\Gamma^r_{\varphi\varphi}=-r$, quanto vale la somma?`,g:R`$-r\dot\varphi^2$`,s:[[R`$-r\dot r\dot\varphi$`,R`Gli indici sono $\varphi\varphi$: entrambe le velocità sono $\dot\varphi$.`],[R`$-r\dot\varphi$`,R`Due indici, due velocità.`],[R`$-r$`,R`Mancano le velocità.`]],
a:[R`Dei 4 termini della somma resta quello con $\mu=\nu=\varphi$.`],p:R`Si sommano tutte le coppie $\mu\nu$, ma solo una sopravvive. L'equazione è $\ddot r+(-r\dot\varphi^2)=0$.`}],
gen:[()=>{const r=caso(2,5),w=caso(1,3),q=caso(2,4);return{t:R`Nel piano in polari la metrica non dipende da $\varphi$, quindi $u_\varphi=r^2\dot\varphi$ si conserva. A $r=${r*q}$ si ha $\dot\varphi=${w}$. Quanto vale $\dot\varphi$ quando $r=${r}$?`,g:R`$${w*q*q}$`,s:[[R`$${w}$`,R`Si conserva $u_\varphi$, con l'indice basso, non $\dot\varphi$.`,2],[R`$${w*q}$`,R`Hai usato $r\dot\varphi$. Nella metrica compare $r^2$.`,2],[R`$${fr(w,q*q)}$`,R`Avvicinandosi al centro la pattinatrice gira più in fretta o più piano?`,2]],a:[R`$r_1^2\dot\varphi_1=r_2^2\dot\varphi_2$.`,R`$${r*q}^2\cdot${w}=${r*r*q*q*w}$.`,R`Dividi per $${r}^2=${r*r}$.`],p:R`$\dot\varphi=${r*r*q*q*w}/${r*r}=${w*q*q}$. È la conservazione del momento angolare, ottenuta da una simmetria della metrica.`}}]},

{id:'newton',parte:2,nome:'Ritrovare Newton',f:R`g_{00}\approx-\left(1+\frac{2\Phi}{c^2}\right)`,pre:['geodetiche','laplaciano'],
lez:R`Con velocità basse e campo debole e statico, scriviamo $g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu}$. Nella geodetica domina la componente temporale $\dot x^0\approx c$: $$\frac{d^2x^i}{dt^2}\approx-c^2\,\Gamma^i_{00},\qquad\Gamma^i_{00}\approx-\tfrac12\partial_ih_{00}$$ Quindi $\frac{d^2x^i}{dt^2}=\frac{c^2}{2}\partial_ih_{00}$. Confrontando con Newton, $\frac{d^2x^i}{dt^2}=-\partial_i\Phi$: $$h_{00}=-\frac{2\Phi}{c^2},\qquad g_{00}=-\left(1+\frac{2\Phi}{c^2}\right)$$ Il potenziale di Newton è una piccola correzione alla componente **temporale** della metrica. Un orologio fermo segna $d\tau=\sqrt{-g_{00}}\,dt\approx\left(1+\frac{\Phi}{c^2}\right)dt$: dove $\Phi$ è più basso, il tempo scorre più lentamente.`,
i:[
{t:R`Due orologi identici, uno in pianura e uno in cima a una montagna. Quale va più veloce, trascurando il moto?`,g:R`Quello in montagna: lì $\Phi$ è maggiore`,s:[
[R`Quello in pianura: lì la gravità è più forte`,R`Guarda $d\tau=(1+\Phi/c^2)dt$. Il potenziale $-GM/r$ è maggiore in alto o in basso?`,0],
[R`Vanno uguali, se sono identici`,R`Ognuno batte regolare per chi gli sta accanto. Ma se poi li confronti?`,0],
[R`Dipende dal meccanismo`,R`L'effetto riguarda $d\tau$, cioè il tempo stesso, qualunque sia il meccanismo.`,0]],
a:[R`$\Phi=-GM/r$.`,R`Salendo, $r$ cresce e $\Phi$ aumenta (è meno negativo).`,R`$d\tau=(1+\Phi/c^2)\,dt$ è allora più grande.`],
p:R`Con orologi ottici la differenza si misura su dislivelli di pochi centimetri. I corpi cadono verso dove il tempo scorre più lento.`},
{t:R`Quale componente della metrica produce la gravità di tutti i giorni?`,g:R`$g_{00}$, quella del tempo`,s:[
[R`$g_{11}$, $g_{22}$, $g_{33}$: lo spazio curvo`,R`Contribuiscono moltiplicate per $v^2/c^2$. Per una mela quanto vale?`,1],
[R`Tutte in parti uguali`,R`Nella geodetica ogni componente è pesata dalle velocità. Quale "velocità" è enorme?`,1],
[R`Nessuna: serve una forza in più`,R`L'equazione geodetica dà già l'accelerazione giusta. Quale $\Gamma$ sopravvive?`,1]],
a:[R`Nella geodetica compaiono $\dot x^\mu\dot x^\nu$.`,R`$\dot x^0\approx c$ è enorme rispetto a $\dot x^i\approx v$.`,R`Resta $\Gamma^i_{00}$, che contiene $\partial_ig_{00}$.`],
p:R`Per corpi lenti conta solo la curvatura del tempo. Per la luce conta anche lo spazio, in parti uguali: per questo la deflessione sarà doppia.`}],
m:[
{t:R`Da $\dfrac{d^2x^i}{dt^2}\approx-c^2\Gamma^i_{00}$ e $\Gamma^i_{00}=-\tfrac12\partial_ih_{00}$, quale $h_{00}$ riproduce $\dfrac{d^2x^i}{dt^2}=-\partial_i\Phi$?`,g:R`$h_{00}=-\dfrac{2\Phi}{c^2}$`,s:[
[R`$h_{00}=\dfrac{2\Phi}{c^2}$`,R`Sostituisci e controlla: la mela cade in giù o in su?`,2],
[R`$h_{00}=-\dfrac{\Phi}{c^2}$`,R`Il fattore $\frac12$ di $\Gamma$ dov'è finito?`,2],
[R`$h_{00}=-2\Phi$`,R`$h_{00}$ è un numero puro, $\Phi$ è una velocità al quadrato.`,2]],
a:[R`Combina: $\ddot x^i=\frac{c^2}{2}\partial_ih_{00}$.`,R`Uguaglia a $-\partial_i\Phi$.`,R`Integra e moltiplica per $2/c^2$.`],
p:R`$g_{00}=-1+h_{00}=-(1+2\Phi/c^2)$. La costante di integrazione è zero perché lontano dalle masse la metrica è piatta.`},
{t:R`Perché, a basse velocità, in $\Gamma^i_{\mu\nu}\dot x^\mu\dot x^\nu$ resta solo il termine $\Gamma^i_{00}$?`,g:R`Perché $\dot x^0\approx c$ è molto maggiore di $\dot x^i\approx v$`,s:[
[R`Perché gli altri $\Gamma$ sono esattamente zero`,R`In generale non lo sono: sono moltiplicati per qualcosa di piccolo. Che cosa?`,1],
[R`Perché lo spazio è piatto`,R`Non lo è, ma il suo effetto è pesato da $v^2$.`,1],
[R`Perché il tempo è assoluto`,R`Se fosse assoluto, $g_{00}$ sarebbe $-1$ e non ci sarebbe gravità.`,0]],
a:[R`$x^0=ct$.`,R`$\dot x^0\dot x^0\approx c^2$, $\dot x^i\dot x^j\approx v^2$.`,R`Il rapporto è $v^2/c^2$, minuscolo.`],
p:R`I termini con $\dot x^i$ sono ridotti di $v/c$ o $v^2/c^2$. Per una mela sono sotto $10^{-7}$.`}],
b:[
{t:R`Con $\Phi=-\dfrac{GM}{r}$, dove è **più basso** il potenziale, e lì il fattore $1+\dfrac{\Phi}{c^2}$ è…`,g:R`Vicino alla massa, e il fattore è più piccolo`,s:[[R`Lontano dalla massa, e il fattore è più piccolo`,R`Lontano $\Phi\to0$, che è il suo valore massimo.`],[R`Vicino alla massa, e il fattore è più grande`,R`$\Phi$ è negativo: sommato a 1 lo riduce.`],[R`È uguale ovunque`,R`$\Phi$ dipende da $r$.`]],
a:[R`Confronta $-10$ e $-1$: quale è più basso?`],p:R`In basso il tempo scorre più lento. Non è assoluto: $g_{00}$ cambia da punto a punto, e il suo gradiente è la gravità.`},
{t:R`Un'auto va a 30 m/s. Quanto vale circa $v^2/c^2$?`,g:R`$10^{-14}$`,s:[[R`$10^{-7}$`,R`Questo è $v/c$: manca il quadrato.`],[R`$10^{-2}$`,R`$c=3\cdot10^8$ m/s.`],[R`$10^{14}$`,R`Rapporto invertito.`]],
a:[R`$30/(3\cdot10^8)=10^{-7}$.`],p:R`I termini spaziali pesano $10^{-14}$ rispetto a quello temporale: resta $\Gamma^i_{00}$, costruito con $g_{00}$.`},
{t:R`Se $\dfrac{c^2}{2}\,\partial_xh=-\partial_x\Phi$ e all'infinito $h$ e $\Phi$ si annullano, allora $h$ vale…`,g:R`$-\dfrac{2\Phi}{c^2}$`,s:[[R`$-\dfrac{c^2\Phi}{2}$`,R`Per isolare $h$ devi dividere per $c^2/2$.`],[R`$\dfrac{2\Phi}{c^2}$`,R`Il meno a destra resta.`],[R`$-\dfrac{\Phi}{2c^2}$`,R`Dividere per $\frac12$ equivale a moltiplicare per…?`]],
a:[R`Moltiplica entrambi i membri per $2/c^2$.`],p:R`Derivate uguali e stesso valore all'infinito: le funzioni coincidono.`}],
gen:[()=>{const k=caso(5,9),q=uno([2,4,6,8]);return{t:R`Sulla superficie di un pianeta $\dfrac{2GM}{rc^2}=${q}\cdot10^{-${k}}$. Di quale frazione un orologio fermo lì rallenta rispetto a uno lontanissimo?`,g:R`$${q/2}\cdot10^{-${k}}$`,s:[[R`$${q}\cdot10^{-${k}}$`,R`Questa è la correzione a $g_{00}$. L'orologio segue $\sqrt{-g_{00}}$: che cosa fa la radice?`,0],[R`$${q*2}\cdot10^{-${k}}$`,R`Il fattore 2 è già compreso in $2GM/rc^2$.`,0],[R`Non rallenta`,R`Rallenta di poco, ma quanto? $d\tau=\sqrt{-g_{00}}\,dt$.`,0]],a:[R`$d\tau=\sqrt{1-\frac{2GM}{rc^2}}\,dt$.`,R`Per $\varepsilon$ piccolo $\sqrt{1-\varepsilon}\approx1-\frac\varepsilon2$.`,R`Dimezza $${q}\cdot10^{-${k}}$.`],p:R`Frazione $GM/rc^2=${q/2}\cdot10^{-${k}}$. Sulla Terra è circa $7\cdot10^{-10}$, cioè $0{,}02$ secondi all'anno.`}}]},

{id:'riemann',parte:2,nome:'La curvatura: il tensore di Riemann',f:R`[\nabla_\mu,\nabla_\nu]V^\rho=R^\rho{}_{\sigma\mu\nu}V^\sigma`,pre:['geodetiche','rotore'],
lez:R`Come riconoscere la gravità vera da quella apparente? Trasporta un vettore parallelamente lungo un giro chiuso: se torna ruotato, lo spazio è curvo. In formule, le derivate covarianti non commutano: $$[\nabla_\mu,\nabla_\nu]V^\rho=R^\rho{}_{\sigma\mu\nu}V^\sigma$$ $$R^\rho{}_{\sigma\mu\nu}=\partial_\mu\Gamma^\rho_{\nu\sigma}-\partial_\nu\Gamma^\rho_{\mu\sigma}+\Gamma^\rho_{\mu\lambda}\Gamma^\lambda_{\nu\sigma}-\Gamma^\rho_{\nu\lambda}\Gamma^\lambda_{\mu\sigma}$$ Contiene derivate seconde della metrica ed è un **tensore**: se è nullo ovunque lo spazio è (localmente) piatto, se non lo è nessun osservatore può annullarlo. Fisicamente è la **marea**: due geodetiche vicine accelerano l'una rispetto all'altra. In 4 dimensioni le simmetrie lasciano 20 componenti indipendenti, in generale $n^2(n^2-1)/12$.`,
i:[
{t:R`Sei in un ascensore in caduta libera, ma **molto grande**. Quale osservazione svela che c'è vera gravità?`,g:R`Due palline ferme ai lati si avvicinano lentamente`,s:[
[R`Le palline galleggiano`,R`Galleggiano anche nello spazio vuoto. Che cosa è diverso tra due punti lontani dell'ascensore?`,0],
[R`L'accelerometro segna 1 $g$`,R`In caduta libera segna zero.`,0],
[R`Nessuna: il principio di equivalenza lo vieta`,R`Il principio è locale: cabina piccola, tempi brevi. Qui la cabina è grande.`,0]],
a:[R`Ogni pallina cade verso il centro della Terra.`,R`Le due direzioni di caduta non sono parallele.`,R`Come i due aerei verso il polo.`],
p:R`È la marea, cioè la deviazione geodetica: la parte della gravità che nessuna scelta di riferimento elimina. Quella parte è Riemann.`},
{t:R`Trasporti una freccia, senza mai ruotarla, dal polo all'equatore, lungo l'equatore per 90° e di nuovo al polo. Come la ritrovi?`,g:R`Ruotata di 90°`,s:[
[R`Uguale a prima: non l'hai mai ruotata`,R`Sul piano sarebbe vero. Segui la figura passo passo.`,1],
[R`Ruotata di 180°`,R`Dipende dall'area racchiusa. Quale frazione della sfera è? Prova a seguire la freccia.`,1],
[R`Più corta`,R`Il trasporto parallelo conserva le lunghezze.`,1]],
a:[R`Prima gamba: la freccia punta lungo il cammino, verso sud.`,R`Lungo l'equatore continua a puntare a sud.`,R`Risali su un altro meridiano, a 90° dal primo: la freccia sta lungo quello.`],
p:R`L'angolo è l'area racchiusa divisa per $a^2$: un ottavo di sfera, $\frac{4\pi}{8}=\frac\pi2$. La curvatura si misura dall'interno.`}],
m:[
{t:R`In un punto si possono avere $\Gamma=0$ scegliendo le coordinate. E $R^\rho{}_{\sigma\mu\nu}$?`,g:R`In generale no: contiene derivate dei $\Gamma$ ed è un tensore`,s:[
[R`Anche lui si annulla, perché è fatto di $\Gamma$`,R`I termini $\Gamma\Gamma$ sì. E i termini $\partial\Gamma$? Una funzione nulla in un punto ha derivata nulla?`,2],
[R`Si annulla per chi è in caduta libera`,R`Un tensore è zero per tutti o per nessuno.`,0],
[R`Diventa infinito`,R`Coordinate regolari non producono infiniti.`,2]],
a:[R`Guarda la formula: $\partial\Gamma-\partial\Gamma+\Gamma\Gamma-\Gamma\Gamma$.`,R`$f(x)=x$ è zero nell'origine, ma la sua derivata no.`,R`E la legge dei tensori vieta di annullarlo con un cambio di coordinate.`],
p:R`In coordinate localmente inerziali $\Gamma=0$ ma $\partial\Gamma\neq0$: i campi si annullano, le maree no.`},
{t:R`Quale oggetto matematico misura il fallimento della commutazione delle derivate covarianti?`,g:R`$[\nabla_\mu,\nabla_\nu]V^\rho=R^\rho{}_{\sigma\mu\nu}V^\sigma$`,s:[
[R`$[\nabla_\mu,\nabla_\nu]V^\rho=\Gamma^\rho_{\mu\nu}$`,R`$\Gamma$ è simmetrico in $\mu\nu$, mentre un commutatore è antisimmetrico. E a destra dove è finito $V$?`,2],
[R`$[\nabla_\mu,\nabla_\nu]V^\rho=0$ sempre`,R`Vero per le derivate parziali. Ma il vettore trasportato attorno al triangolo?`,1],
[R`$[\nabla_\mu,\nabla_\nu]V^\rho=g_{\mu\nu}V^\rho$`,R`La metrica è simmetrica in $\mu\nu$. Il primo membro cambia segno scambiandoli.`,2]],
a:[R`$[A,B]=AB-BA$ cambia segno scambiando $A$ e $B$.`,R`A destra serve qualcosa di antisimmetrico in $\mu\nu$, lineare in $V$.`,R`Quattro indici: $\rho$ e $\sigma$ agiscono sul vettore, $\mu$ e $\nu$ indicano il piano del giro.`],
p:R`Due indici per il piano del percorso, due per la rotazione subita dal vettore. È parente del rotore: derivare in due ordini e sottrarre.`}],
b:[
{t:R`Due palline cadono verso il centro della Terra, partendo da punti distanti alla stessa quota. La distanza tra loro…`,g:R`diminuisce`,s:[[R`resta costante`,R`Le traiettorie puntano allo stesso centro.`],[R`aumenta`,R`Aumenterebbe se fossero una sopra l'altra.`],[R`oscilla`,R`Pensa a due raggi di una ruota.`]],
a:[R`Le due verticali convergono.`],p:R`In un ascensore grande le vedresti avvicinarsi: è un fatto che tutti gli osservatori constatano, quindi va descritto da un tensore. In verticale invece si allontanerebbero.`},
{t:R`Su un **foglio piano** trasporti una freccia parallelamente lungo un triangolo chiuso. Al ritorno è…`,g:R`identica`,s:[[R`ruotata di 180°`,R`Trasportarla parallelamente vuol dire non ruotarla mai, e sul piano il parallelismo è assoluto.`],[R`ruotata della somma degli angoli`,R`Sei tu che ruoti camminando, non la freccia.`],[R`più corta`,R`La lunghezza si conserva.`]],
a:[R`Sul foglio "parallelo" ha lo stesso senso ovunque.`],p:R`Piatto: nessuna rotazione, le derivate commutano. Sulla sfera la rotazione è l'area divisa per $a^2$, e il commutatore è diverso da zero.`},
{t:R`$f(x)=5x$ vale zero in $x=0$. La sua derivata in $x=0$ vale…`,g:R`$5$`,s:[[R`$0$`,R`Un valore nullo in un punto non impedisce di variare lì attorno.`],[R`non esiste`,R`È una retta: la pendenza esiste ovunque.`],[R`$5x$`,R`Questa è la funzione.`]],
a:[R`La pendenza di una retta.`],p:R`Così $\Gamma=0$ in un punto non implica $\partial\Gamma=0$: Riemann, che contiene $\partial_\mu\Gamma-\partial_\nu\Gamma$, sopravvive. Nota che è antisimmetrico in $\mu\nu$.`}],
gen:[()=>{const E=caso(1,8)*30,a=caso(1,4);const g=180+E;return{t:R`Su una sfera un triangolo di geodetiche ha angoli che sommano a $${g}°$. Di quanto ruota un vettore trasportato parallelamente lungo il suo bordo?`,g:R`$${E}°$`,s:[[R`$${g}°$`,R`Un triangolo piano ha già 180° senza alcuna curvatura. Conta l'eccesso.`,1],[R`$0°$`,R`Zero vale per il piano, dove la somma è 180°.`,1],[R`$${E/2}°$`,R`Confronta con l'ottavo di sfera: angoli 90+90+90, rotazione 90°.`,1]],a:[R`Sul piano la somma è 180° e la rotazione è zero.`,R`L'angolo di rotazione è l'eccesso angolare.`,R`$${g}-180$.`],p:R`$${g}°-180°=${E}°$, uguale all'area divisa per $a^2$ (in radianti).`}},
()=>{const n=caso(2,5),N=n*n*(n*n-1)/12;return{t:R`Riemann ha $\dfrac{n^2(n^2-1)}{12}$ componenti indipendenti. Quante in $n=${n}$ dimensioni?`,g:R`$${N}$`,s:[[R`$${n**4}$`,R`Queste sono tutte le componenti, senza le simmetrie.`,2],[R`$${n===3?9:n*(n+1)/2}$`,R`Questo è il conto per un tensore a due indici, non per uno a quattro.`,2],[R`$${n*n*(n*n-1)/ (n===2?6:n===3?4:6)}$`,R`Rifai la divisione: il denominatore è 12.`,2]],a:[R`$n^2=${n*n}$.`,R`$${n*n}\cdot${n*n-1}=${n*n*(n*n-1)}$.`,R`Dividi per 12.`],p:R`$${n*n*(n*n-1)}/12=${N}$.${n===2?' Su una superficie basta un numero, la curvatura di Gauss.':n===4?' Venti numeri descrivono tutte le maree possibili nello spaziotempo.':n===3?' Tante quante quelle di Ricci: in 3 dimensioni Ricci dice tutto.':''}`}}]}
);
