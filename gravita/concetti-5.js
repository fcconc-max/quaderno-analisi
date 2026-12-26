// Parte 4: l'equazione di Einstein e le sue conseguenze. ORDINE e PARTI stanno in fondo.
CONCETTI.push(
{id:'ricci',parte:3,nome:'Ricci e tensore di Einstein',f:R`G_{\mu\nu}=R_{\mu\nu}-\tfrac12Rg_{\mu\nu}`,pre:'riemann',
lez:R`Contraendo Riemann si ottiene il **tensore di Ricci**, simmetrico, con 10 componenti: $$R_{\mu\nu}=R^\lambda{}_{\mu\lambda\nu},\qquad R=g^{\mu\nu}R_{\mu\nu}$$ Ricci descrive come cambia il **volume** di una nuvoletta di particelle in caduta libera; il resto di Riemann (Weyl) la deforma a volume costante. Le identità di Bianchi contratte danno $\nabla^\mu R_{\mu\nu}=\frac12\nabla_\nu R$. Quindi la combinazione $$G_{\mu\nu}=R_{\mu\nu}-\tfrac12R\,g_{\mu\nu}$$ ha divergenza **identicamente nulla**: $\nabla^\mu G_{\mu\nu}=0$. È il tensore di Einstein, e la sua proprietà lo rende l'unico candidato naturale per stare accanto all'energia. La sua traccia in 4 dimensioni è $G=R-2R=-R$.`,
i:[
{t:R`Una nuvoletta sferica di polvere, ferma, comincia a cadere liberamente. Che cosa descrive il tensore di **Ricci**?`,g:R`Come accelera la variazione del suo volume`,s:[
[R`Solo come si allunga, a volume costante`,R`Questa è l'altra parte di Riemann, quella di Weyl. Ricci è una traccia: somma le variazioni nelle direzioni.`,0],
[R`La velocità con cui cade`,R`La velocità dipende dall'osservatore: chi cade con la nuvola la vede ferma.`,0],
[R`La sua temperatura`,R`Qui la polvere è fredda. Pensa a che cosa fa la curvatura alla forma e al volume.`,0]],
a:[R`Contrarre vuol dire sommare gli effetti lungo le tre direzioni.`,R`Allungamento in una direzione e compressione nelle altre possono compensarsi.`,R`La somma delle tre variazioni relative è la variazione relativa del volume.`],
p:R`Nel vuoto Ricci è nullo: la nuvola si deforma in un ellissoide, ma inizialmente il volume non cambia. Se dentro c'è materia, il volume si contrae.`},
{t:R`Quale proprietà rende $G_{\mu\nu}$, e non $R_{\mu\nu}$, adatto a stare in un'equazione con l'energia-impulso?`,g:R`La sua divergenza è identicamente nulla`,s:[
[R`È simmetrico`,R`Anche $R_{\mu\nu}$ è simmetrico, quindi non basta a preferirlo. Che cosa deve valere per l'energia?`,1],
[R`Ha 10 componenti`,R`Anche $R_{\mu\nu}$ ne ha 10. Cerca una differenza.`,1],
[R`Si annulla sempre nel vuoto`,R`Anche $R_{\mu\nu}$ si annulla quando $G_{\mu\nu}$ si annulla. La differenza è in una derivata.`,1]],
a:[R`L'energia-impulso si conserva: $\nabla^\mu T_{\mu\nu}=0$.`,R`Se geometria e materia sono proporzionali, anche la geometria deve soddisfarlo.`,R`$\nabla^\mu R_{\mu\nu}=\frac12\nabla_\nu R$, che non è zero.`],
p:R`$\nabla^\mu G_{\mu\nu}=0$ vale sempre, per pura geometria. La conservazione dell'energia-impulso ne discende.`}],
m:[
{t:R`Sapendo che $\nabla^\mu R_{\mu\nu}=\tfrac12\nabla_\nu R$ e $\nabla^\mu g_{\mu\nu}=0$, per quale $k$ si ha $\nabla^\mu(R_{\mu\nu}-k\,R\,g_{\mu\nu})=0$?`,g:R`$k=\tfrac12$`,s:[
[R`$k=1$`,R`$\nabla^\mu(R\,g_{\mu\nu})=\nabla_\nu R$. Quanto te ne serve per cancellare $\frac12\nabla_\nu R$?`,1],
[R`$k=\tfrac14$`,R`$\frac14$ rende nulla la **traccia**, non la divergenza. Fu un tentativo reale di Einstein.`,1],
[R`$k=-\tfrac12$`,R`Con il meno i due termini si sommano invece di cancellarsi.`,1]],
a:[R`Calcola $\nabla^\mu(R\,g_{\mu\nu})$: la metrica esce dalla derivata.`,R`$=g_{\mu\nu}\nabla^\mu R=\nabla_\nu R$.`,R`Imponi $\frac12\nabla_\nu R-k\nabla_\nu R=0$.`],
p:R`Il fattore $\frac12$ non è una scelta estetica: lo impone la conservazione.`},
{t:R`Quanto vale la traccia $g^{\mu\nu}G_{\mu\nu}$ in 4 dimensioni?`,g:R`$-R$`,s:[
[R`$\tfrac12R$`,R`Hai usato $g^{\mu\nu}g_{\mu\nu}=1$. Quanto vale davvero?`,2],
[R`$R$`,R`Questa è la traccia del solo $R_{\mu\nu}$. Manca il secondo termine.`,2],
[R`$0$`,R`Sarebbe zero in 2 dimensioni. In 4?`,2]],
a:[R`$g^{\mu\nu}R_{\mu\nu}=R$.`,R`$g^{\mu\nu}g_{\mu\nu}=4$.`,R`$R-\frac12\cdot4R$.`],
p:R`$R-2R=-R$. Conseguenza: se $G_{\mu\nu}=0$ allora $R=0$, e quindi $R_{\mu\nu}=0$.`}],
b:[
{t:R`Un palloncino si allunga del 2% in una direzione e si accorcia dell'1% nelle altre due. Il suo volume, al primo ordine…`,g:R`resta uguale`,s:[[R`aumenta del 2%`,R`Contano tutte e tre le direzioni.`],[R`diminuisce del 2%`,R`Hai dimenticato l'allungamento.`],[R`aumenta del 4%`,R`Gli accorciamenti sono negativi.`]],
a:[R`$+2-1-1$.`],p:R`La somma, cioè la traccia, è zero: è proprio la marea nel vuoto. Ricci misura questa somma.`},
{t:R`$\nabla^\mu A_{\mu\nu}=\frac12 v_\nu$ e $\nabla^\mu B_{\mu\nu}=v_\nu$. Quale combinazione ha divergenza nulla?`,g:R`$A_{\mu\nu}-\tfrac12B_{\mu\nu}$`,s:[[R`$A_{\mu\nu}-B_{\mu\nu}$`,R`Resta $-\frac12v_\nu$.`],[R`$A_{\mu\nu}+\tfrac12B_{\mu\nu}$`,R`I termini si sommano: $v_\nu$.`],[R`$2A_{\mu\nu}+B_{\mu\nu}$`,R`Resta $2v_\nu$.`]],
a:[R`Cancella $\frac12v_\nu$.`],p:R`Con $A=R_{\mu\nu}$ e $B=R\,g_{\mu\nu}$ hai costruito il tensore di Einstein. La divergenza nulla è ciò che serve per accoppiarlo all'energia conservata.`},
{t:R`Quanto vale $g^{\mu\nu}(R\,g_{\mu\nu})$ in 4 dimensioni?`,g:R`$4R$`,s:[[R`$R$`,R`$g^{\mu\nu}g_{\mu\nu}=\delta^\mu_\mu$: è una somma di quattro 1.`],[R`$2R$`,R`Ogni elemento diagonale dell'identità vale 1: quanti sono?`],[R`$16R$`,R`Solo gli elementi diagonali contribuiscono.`]],
a:[R`$R$ è uno scalare: esce dalla somma.`],p:R`$\delta^\mu_\mu=4$. Quindi $\frac12$ di questo fa $2R$.`}],
gen:[()=>{const n=caso(3,8);const k=fr(2-n,2);const w=x=>x==='1'?'R':x==='-1'?'-R':x+'R';return{t:R`In uno spazio a $n=${n}$ dimensioni, quanto vale la traccia di $G_{\mu\nu}=R_{\mu\nu}-\tfrac12Rg_{\mu\nu}$?`,g:R`$${w(k)}$`,s:[[R`$\tfrac12R$`,R`$g^{\mu\nu}g_{\mu\nu}$ non è 1: è il numero di dimensioni.`,2],[R`$${w(fr(n+2,2))}$`,R`Il secondo termine è sottratto.`,2],[R`$${w(String(1-n))}$`,R`Manca il fattore $\frac12$.`,2]],a:[R`$g^{\mu\nu}g_{\mu\nu}=${n}$.`,R`$R-\frac12\cdot${n}R$.`,R`$\left(1-\frac{${n}}2\right)R$.`],p:R`$\left(1-\tfrac{${n}}{2}\right)R=${w(k)}$. In 2 dimensioni verrebbe zero: lì $G_{\mu\nu}$ è sempre nullo.`}},
()=>{const a=caso(1,5);return{t:R`Per una superficie sferica di raggio $a$ si ha $R_{ij}=\tfrac{1}{a^2}g_{ij}$. Quanto vale lo scalare $R$ se $a=${a}$?`,g:R`$${fr(2,a*a)}$`,s:[[R`$${fr(1,a*a)}$`,R`Contraendo $g^{ij}g_{ij}$ quanto ottieni in 2 dimensioni?`,2],[R`$${fr(4,a*a)}$`,R`4 è il numero di dimensioni dello spaziotempo. La superficie ne ha 2.`,2],[R`$${2*a*a+(a===1?1:0)}$`,R`Una sfera più grande è più curva o meno curva?`,2]],a:[R`$R=g^{ij}R_{ij}$.`,R`$g^{ij}g_{ij}=2$.`,R`$2/a^2$.`],p:R`$R=2/a^2=${fr(2,a*a)}$: sfere più grandi sono meno curve.`}}]},

{id:'energia',parte:3,nome:'Il tensore energia-impulso',f:R`\nabla_\mu T^{\mu\nu}=0`,pre:['impulso','divergenza','christoffel'],
lez:R`In relatività energia, impulso e massa si mescolano: la densità di massa da sola non è un oggetto tensoriale. La sorgente della gravità è un tensore simmetrico $T^{\mu\nu}$, il flusso della componente $\mu$ del quadrimpulso attraverso la superficie $x^\nu=$ costante. $T^{00}$ è la densità di energia, $T^{0i}$ (a meno di $c$) densità di impulso e flusso di energia, $T^{ij}$ pressioni e sforzi. Per un fluido perfetto: $$T^{\mu\nu}=\left(\rho+\frac{p}{c^2}\right)u^\mu u^\nu+p\,g^{\mu\nu}$$ e a riposo $T^{\mu\nu}=\mathrm{diag}(\rho c^2,p,p,p)$. La conservazione è $\nabla_\mu T^{\mu\nu}=0$: quattro equazioni, una per l'energia e tre per l'impulso. La traccia è $T=-\rho c^2+3p$.`,
i:[
{t:R`Perché la sorgente della gravità non può essere la sola densità di massa $\rho$?`,g:R`Perché cambia con l'osservatore, mescolandosi con flussi e pressioni`,s:[
[R`Perché la massa non si conserva mai`,R`Il problema c'è anche con masse stabili. Che cosa vede chi passa veloce accanto a un gas fermo?`,0],
[R`Perché la massa è troppo piccola`,R`Non è questione di quantità ma di tipo di oggetto: $\rho$ come si trasforma?`,0],
[R`Perché solo la luce crea gravità`,R`Anche la luce contribuisce, ma non solo lei. Pensa a come $\rho$ cambia di riferimento.`,0]],
a:[R`Chi si muove vede il volume contratto di $\gamma$…`,R`…e l'energia di ogni particella aumentata di $\gamma$.`,R`$\rho$ prende un fattore $\gamma^2$: si comporta come la componente 00 di un tensore a due indici.`],
p:R`Un fattore $\gamma$ dal volume e uno dall'energia: due indici. È $T^{00}$, e con lui servono tutte le altre 9 componenti.`},
{t:R`In una stella, la pressione altissima del gas…`,g:R`contribuisce anche lei a generare gravità`,s:[
[R`si oppone soltanto alla gravità`,R`Il suo **gradiente** sostiene la stella. Ma $p$ compare anche in $T^{\mu\nu}$: che ruolo ha $T^{\mu\nu}$?`,1],
[R`non ha effetti gravitazionali`,R`Guarda gli elementi $T^{11},T^{22},T^{33}$.`,1],
[R`genera antigravità`,R`Per $p>0$ il contributo ha lo stesso segno di $\rho$. Serve una pressione negativa per l'effetto opposto.`,1]],
a:[R`$T^{\mu\nu}=\mathrm{diag}(\rho c^2,p,p,p)$.`,R`Tutte le componenti di $T$ sono sorgente.`,R`La combinazione attiva è $\rho c^2+3p$.`],
p:R`È uno dei motivi per cui stelle troppo compatte collassano: aumentare la pressione per resistere aumenta anche la gravità.`}],
m:[
{t:R`Che cosa rappresenta la componente $T^{00}$ in un riferimento localmente inerziale?`,g:R`La densità di energia`,s:[
[R`L'energia totale`,R`Per l'energia totale devi integrare su un volume. Quali unità ha $T^{\mu\nu}$?`,1],
[R`La pressione`,R`La pressione sta nelle componenti spaziali diagonali.`,1],
[R`Il flusso di impulso lungo $x$`,R`Questa è $T^{11}$.`,1]],
a:[R`$\mu=0$: energia. $\nu=0$: "attraverso" una superficie a tempo costante.`,R`Una superficie a tempo costante è un volume di spazio.`,R`Energia per unità di volume.`],
p:R`$T^{00}=\rho c^2$ a riposo. $T^{0i}$ sono i flussi, $T^{ij}$ gli sforzi.`},
{t:R`Per $T^{\mu\nu}=\left(\rho+\frac{p}{c^2}\right)u^\mu u^\nu+p\,g^{\mu\nu}$, quanto vale la traccia $T=g_{\mu\nu}T^{\mu\nu}$?`,g:R`$-\rho c^2+3p$`,s:[
[R`$\rho c^2+3p$`,R`$g_{\mu\nu}u^\mu u^\nu$ vale $c^2$ oppure $-c^2$?`,2],
[R`$-\rho c^2+4p$`,R`Il 4 viene da $g_{\mu\nu}g^{\mu\nu}$. Ma anche il primo termine contiene $p$.`,2],
[R`$-\rho c^2+p$`,R`Quanto vale $g_{\mu\nu}g^{\mu\nu}$ in 4 dimensioni?`,2]],
a:[R`$g_{\mu\nu}u^\mu u^\nu=-c^2$.`,R`Primo termine: $-\rho c^2-p$.`,R`Secondo termine: $+4p$.`],
p:R`$-\rho c^2-p+4p$. Per la radiazione $p=\rho c^2/3$ e la traccia è zero.`}],
b:[
{t:R`Un cubo contiene $N$ particelle ferme di energia $mc^2$. Per chi passa a velocità $v$, energia di ciascuna e volume del cubo diventano…`,g:R`$\gamma mc^2$ e $V/\gamma$`,s:[[R`$\gamma mc^2$ e $V$`,R`Il lato nel verso del moto si contrae.`],[R`$mc^2$ e $V/\gamma$`,R`Le particelle ora sono in moto: hanno più energia.`],[R`$mc^2/\gamma$ e $\gamma V$`,R`Rovesciati: l'energia cresce, la lunghezza cala.`]],
a:[R`$E=\gamma mc^2$, $\ell=\ell_0/\gamma$.`],p:R`La densità di energia diventa $\gamma^2$ volte quella a riposo: due fattori, due indici. Serve un tensore.`},
{t:R`A riposo $T^{\mu\nu}=\mathrm{diag}(\rho c^2,p,p,p)$. Che cosa sono le quattro voci, nell'ordine?`,g:R`Densità di energia, poi pressione lungo $x$, $y$, $z$`,s:[[R`Massa, poi le tre velocità`,R`A riposo le velocità sono nulle, le pressioni no.`],[R`Tempo, poi le tre coordinate`,R`Queste sono le componenti di $x^\mu$.`],[R`Quattro energie diverse`,R`$p$ è una pressione, anche se le unità sono le stesse.`]],
a:[R`$\rho c^2$ ha unità di energia per volume.`],p:R`Energia per volume e pressione hanno le stesse unità, e stanno nello stesso tensore: entrambe sono sorgenti della gravità.`},
{t:R`Con $u_\mu u^\mu=-c^2$ e $\delta^\mu_\mu=4$, quanto vale $g_{\mu\nu}\left(A\,u^\mu u^\nu+B\,g^{\mu\nu}\right)$?`,g:R`$-c^2A+4B$`,s:[[R`$c^2A+4B$`,R`Il segno di $u_\mu u^\mu$ è negativo.`],[R`$-c^2A+B$`,R`$g_{\mu\nu}g^{\mu\nu}=4$.`],[R`$-4c^2A+4B$`,R`Il 4 riguarda solo il termine con la metrica.`]],
a:[R`Contrai un termine alla volta.`],p:R`Con $A=\rho+p/c^2$ e $B=p$: $-\rho c^2-p+4p=-\rho c^2+3p$.`}],
gen:[()=>{const e=caso(2,9)*3,[d,n]=uno([[3,'radiazione'],[1/0,'polvere, con'],[1,'fluido rigido']]);const p=d===1/0?0:e/d;return{t:R`Un fluido (${n==='polvere, con'?'polvere':n}) ha $\rho c^2=${e}$ e $p=${p}$ nelle stesse unità. Quanto vale la traccia $T$?`,g:R`$${-e+3*p}$`,s:[[R`$${e+3*p}$`,R`Il segno del primo termine: la metrica porta un meno nella componente 00.`,2],[R`$${p===0?0:-e+4*p}$`,p===0?R`La pressione è zero, l'energia no.`:R`Contano tre direzioni spaziali, non quattro.`,2],[R`$${p===0?-3*e:-e+p}$`,p===0?R`Il fattore 3 moltiplica la pressione.`:R`La pressione agisce in tutte e tre le direzioni.`,1]],a:[R`$T=-\rho c^2+3p$.`,R`$3p=${3*p}$.`,R`$-${e}+${3*p}$.`],p:R`$T=${-e+3*p}$.${-e+3*p===0?' La radiazione ha traccia nulla: vale anche per la luce.':''}`}}]},

{id:'einstein',parte:3,nome:'L’equazione di Einstein',f:R`G_{\mu\nu}=\frac{8\pi G}{c^4}T_{\mu\nu}`,pre:['ricci','energia','newton'],
lez:R`Vogliamo l'erede di $\nabla^2\Phi=4\pi G\rho$. A destra la materia, $T_{\mu\nu}$. A sinistra un tensore simmetrico con derivate seconde della metrica e divergenza nulla: $G_{\mu\nu}$. Quindi $G_{\mu\nu}=\kappa T_{\mu\nu}$, e il limite newtoniano fissa $\kappa$: $$R_{\mu\nu}-\tfrac12Rg_{\mu\nu}=\frac{8\pi G}{c^4}T_{\mu\nu}$$ Prendendo la traccia, $-R=\kappa T$, si riscrive come $R_{\mu\nu}=\kappa\left(T_{\mu\nu}-\frac12Tg_{\mu\nu}\right)$. Nel vuoto $R_{\mu\nu}=0$, ma Riemann può non essere nullo. Sono 10 equazioni non lineari, con 4 identità di Bianchi. Si può aggiungere un termine $\Lambda g_{\mu\nu}$, la costante cosmologica. In parole: *la materia dice allo spaziotempo come curvarsi, lo spaziotempo dice alla materia come muoversi*.`,
i:[
{t:R`Leggi l'equazione $G_{\mu\nu}=\dfrac{8\pi G}{c^4}T_{\mu\nu}$. Che cosa dice?`,g:R`Energia e impulso in un punto fissano una parte della curvatura in quel punto`,s:[
[R`La massa attira le altre masse con una forza`,R`Questa è la lettura di Newton. A sinistra c'è una forza o una geometria?`,1],
[R`La curvatura è proporzionale alla distanza dalla massa`,R`Non compare alcuna distanza: è un'equazione locale, punto per punto.`,1],
[R`Dove non c'è materia lo spazio è piatto`,R`$T=0$ dà $R_{\mu\nu}=0$. È lo stesso che dire Riemann nullo?`,0]],
a:[R`Sinistra: geometria. Destra: contenuto.`,R`È valida punto per punto, come Poisson.`,R`$G_{\mu\nu}$ è una parte di Riemann, non tutto.`],
p:R`Fissa le 10 componenti di Ricci. Le altre 10 di Riemann (Weyl) si propagano da lontano: è così che il Sole curva lo spazio vuoto in cui orbitiamo.`},
{t:R`Nel vuoto $T_{\mu\nu}=0$. Lo spaziotempo attorno al Sole, fuori da esso, è…`,g:R`curvo, con $R_{\mu\nu}=0$ ma Riemann non nullo`,s:[
[R`piatto, perché non c'è materia`,R`Allora i pianeti andrebbero dritti. Che cosa resta di Riemann quando Ricci è zero?`,0],
[R`curvo, con $R_{\mu\nu}\neq0$`,R`Prova: $T_{\mu\nu}=0$, prendi la traccia, e trova $R$.`,2],
[R`non descritto dall'equazione`,R`L'equazione vale anche dove il membro di destra è zero, come $\nabla^2\Phi=0$.`,0]],
a:[R`Ricorda Poisson: $\nabla^2\Phi=0$ non implica campo nullo.`,R`Da $G_{\mu\nu}=0$ segue $R=0$ e $R_{\mu\nu}=0$.`,R`Riemann ha 20 componenti, Ricci 10.`],
p:R`La materia determina Ricci localmente; il resto della curvatura si estende nel vuoto, come il campo di Newton fuori dalla Terra.`}],
m:[
{t:R`Einstein provò anche $R_{\mu\nu}=\kappa T_{\mu\nu}$. Perché, in generale, non funziona?`,g:R`Con $\nabla^\mu T_{\mu\nu}=0$ imporrebbe $R$ costante, e quindi $T$ costante`,s:[
[R`Perché $R_{\mu\nu}$ non è un tensore`,R`È una contrazione di Riemann: è un tensore. Il problema è nella divergenza.`,1],
[R`Perché ha un numero diverso di componenti`,R`Entrambi sono simmetrici: 10 e 10. Prova a prendere la divergenza dei due membri.`,1],
[R`Perché nel vuoto dà un risultato sbagliato`,R`Nel vuoto dà $R_{\mu\nu}=0$, che è giusto: infatti Mercurio tornava già. Il guaio è dentro la materia.`,1]],
a:[R`Prendi la divergenza dei due membri.`,R`$\nabla^\mu R_{\mu\nu}=\frac12\nabla_\nu R$, mentre $\nabla^\mu T_{\mu\nu}=0$.`,R`Allora $\nabla_\nu R=0$, e poiché $R=\kappa T$, anche $T$ sarebbe uguale ovunque.`],
p:R`Una stella circondata dal vuoto sarebbe impossibile: $T$ dovrebbe essere lo stesso dentro e fuori. Il termine $-\frac12Rg_{\mu\nu}$ risolve tutto.`},
{t:R`Prendi la traccia di $R_{\mu\nu}-\tfrac12Rg_{\mu\nu}=\kappa T_{\mu\nu}$ e ricava $R_{\mu\nu}$.`,g:R`$R_{\mu\nu}=\kappa\left(T_{\mu\nu}-\tfrac12Tg_{\mu\nu}\right)$`,s:[
[R`$R_{\mu\nu}=\kappa\left(T_{\mu\nu}+\tfrac12Tg_{\mu\nu}\right)$`,R`La traccia dà $R=-\kappa T$: attento al segno quando sostituisci.`,2],
[R`$R_{\mu\nu}=\kappa\,T_{\mu\nu}$`,R`Hai trascurato il termine con $R$. Vale solo se $T=0$.`,2],
[R`$R_{\mu\nu}=\kappa\left(T_{\mu\nu}-Tg_{\mu\nu}\right)$`,R`Controlla il fattore $\frac12$ portando $\frac12Rg_{\mu\nu}$ a destra.`,2]],
a:[R`Traccia: $R-2R=\kappa T$.`,R`Quindi $R=-\kappa T$.`,R`$R_{\mu\nu}=\kappa T_{\mu\nu}+\frac12Rg_{\mu\nu}$: sostituisci.`],
p:R`La forma "a traccia invertita" è la più comoda per calcolare. Mostra subito che nel vuoto $R_{\mu\nu}=0$.`},
{t:R`Nel limite newtoniano, per polvere, $R_{00}\approx\dfrac{\nabla^2\Phi}{c^2}$ e $T_{00}-\tfrac12Tg_{00}\approx\tfrac12\rho c^2$. Quale $\kappa$ ridà $\nabla^2\Phi=4\pi G\rho$?`,g:R`$\kappa=\dfrac{8\pi G}{c^4}$`,s:[
[R`$\kappa=\dfrac{4\pi G}{c^4}$`,R`C'è un $\frac12$ davanti a $\rho c^2$.`,2],
[R`$\kappa=\dfrac{8\pi G}{c^2}$`,R`Conta le potenze di $c$: una coppia da $R_{00}$, una da $\rho c^2$.`,2],
[R`$\kappa=4\pi G$`,R`$\Phi/c^2$ è adimensionale: le potenze di $c$ non possono sparire.`,2]],
a:[R`Scrivi $R_{00}=\kappa\cdot\frac12\rho c^2$.`,R`$\dfrac{\nabla^2\Phi}{c^2}=\dfrac{\kappa\rho c^2}{2}$.`,R`Sostituisci $\nabla^2\Phi=4\pi G\rho$ e semplifica $\rho$.`],
p:R`$\frac{4\pi G\rho}{c^2}=\frac{\kappa\rho c^2}{2}$, quindi $\kappa=8\pi G/c^4\approx2\cdot10^{-43}\ \mathrm{N^{-1}}$. Un numero minuscolo: lo spaziotempo è rigidissimo.`}],
b:[
{t:R`Una nuvola di polvere cade verso la Terra nel vuoto. Si allunga in verticale e si stringe in orizzontale, a volume (inizialmente) costante. Che cosa è nullo?`,g:R`Ricci, ma non Riemann`,s:[[R`Riemann, ma non Ricci`,R`Se Riemann è nullo, lo è anche ogni sua contrazione.`],[R`Entrambi`,R`La nuvola si deforma: qualcosa la deforma.`],[R`Nessuno dei due`,R`Il volume è costante: quale tensore lo controlla?`]],
a:[R`Ricci controlla il volume.`],p:R`Il vuoto può essere curvo. $T_{\mu\nu}=0$ annulla Ricci e lascia le maree.`},
{t:R`Se $X_{\mu\nu}=\kappa T_{\mu\nu}$ ovunque e $\nabla^\mu T_{\mu\nu}=0$, che cosa deve valere per $X_{\mu\nu}$?`,g:R`$\nabla^\mu X_{\mu\nu}=0$`,s:[[R`$X_{\mu\nu}=0$`,R`Solo dove $T=0$. Qui si chiede una condizione sulle derivate.`],[R`$X_{\mu\nu}$ costante`,R`Divergenza nulla non vuol dire costante: pensa all'acqua di un fiume.`],[R`Nulla`,R`Se due oggetti sono uguali ovunque, lo sono anche le loro derivate.`]],
a:[R`Applica $\nabla^\mu$ ai due membri.`],p:R`A sinistra serve una quantità geometrica con divergenza nulla: $G_{\mu\nu}$ lo è identicamente, $R_{\mu\nu}$ no. L'uguaglianza lega geometria e materia, non forze.`},
{t:R`Se $R-2R=\kappa T$, allora $R$ vale…`,g:R`$-\kappa T$`,s:[[R`$\kappa T$`,R`$R-2R=-R$.`],[R`$-\dfrac{\kappa T}{2}$`,R`Il coefficiente di $R$ è $-1$.`],[R`$\dfrac{\kappa T}{3}$`,R`Il 2 è sottratto, non sommato.`]],
a:[R`Calcola $1-2$.`],p:R`Quindi $\frac12Rg_{\mu\nu}=-\frac12\kappa Tg_{\mu\nu}$. Nel vuoto $T=0$ dà $R=0$ e $R_{\mu\nu}=0$. Per la polvere $T=-\rho c^2$, da cui il $\frac12\rho c^2$ del limite newtoniano.`}],
gen:[()=>{const [w,nome]=uno([[[0,1],'polvere'],[[1,3],'radiazione'],[[-1,1],'energia del vuoto'],[[1,1],'fluido rigido'],[[-2,3],'fluido con pressione negativa']]);const k=4*(1+3*w[0]/w[1]);const W=fr(w[0],w[1]);const f=x=>R`$\nabla^2\Phi=${x===0?0:x+R`\pi G\rho`}$`,c=n=>f(n===0?0:fr(4*n,w[1]));return{t:R`Per un fluido quasi statico l'equazione di Einstein dà $\nabla^2\Phi=4\pi G\left(\rho+\dfrac{3p}{c^2}\right)$. Con $p=${W==='0'?'0':W==='1'?R`\rho c^2`:W==='-1'?R`-\rho c^2`:W+R`\rho c^2`}$ (${nome}), che cosa si ottiene?`,g:f(k),s:w[0]===0?[[f(16),R`Con $p=0$ il secondo termine c'è?`,1],[f(8),R`Da dove verrebbe un raddoppio, se la pressione è nulla?`,1],[f(0),R`La pressione è zero, ma la densità?`,1]]:[[f(4),R`Questo è Newton senza pressione. Quanto vale $3p/c^2$?`,1],[c(w[1]+w[0]),R`La pressione conta in tutte e tre le direzioni: c'è un fattore 3.`,1],[c(w[1]-3*w[0]),R`Ricalcola la somma tra parentesi, con il segno giusto.`,1]],a:[R`Calcola $3p/c^2$ in unità di $\rho$.`,R`$3\cdot\left(${W}\right)=${fr(3*w[0],w[1])}$.`,R`$4\pi G\rho\left(1+(${fr(3*w[0],w[1])})\right)$.`],p:R`${f(k)}. ${k<0?'Segno negativo: gravità repulsiva. È così che l’energia oscura accelera l’espansione.':k>4?'La pressione aumenta la gravità.':'Per la polvere si ritrova Poisson.'}`}}]},

{id:'schwarzschild',parte:3,nome:'La soluzione di Schwarzschild',f:R`r_s=\frac{2GM}{c^2}`,pre:'einstein',
lez:R`Fuori da una massa sferica l'equazione del vuoto $R_{\mu\nu}=0$ ha un'unica soluzione (teorema di Birkhoff): $$ds^2=-\left(1-\frac{r_s}{r}\right)c^2dt^2+\frac{dr^2}{1-\frac{r_s}{r}}+r^2d\Omega^2,\qquad r_s=\frac{2GM}{c^2}$$ Per $r\gg r_s$ si ritrova $g_{00}=-(1+2\Phi/c^2)$. Un orologio fermo in $r$ segna $d\tau=dt\sqrt{1-r_s/r}$. In $r=r_s$ (3 km per il Sole, 9 mm per la Terra) le **coordinate** si guastano, ma le invarianti di curvatura restano finite: è l'**orizzonte degli eventi**, una superficie da cui neppure la luce torna. In $r=0$ invece $R_{\mu\nu\rho\sigma}R^{\mu\nu\rho\sigma}=12r_s^2/r^6$ diverge: singolarità vera.`,
i:[
{t:R`Che cosa accade a un astronauta che attraversa in caduta libera l'orizzonte di un buco nero **enorme**?`,g:R`Localmente nulla di speciale, ma non può più tornare`,s:[
[R`Si schianta contro una superficie`,R`Lo spaziotempo lì è vuoto. Che cosa è singolare in $r=r_s$: la curvatura o le coordinate?`,1],
[R`Viene fatto a pezzi proprio sull'orizzonte`,R`Le maree vanno come $M/r^3$: all'orizzonte, con $r_s\propto M$, crescono o calano con la massa?`,1],
[R`Il suo orologio si ferma`,R`Il suo tempo proprio scorre regolare. Chi vede rallentare tutto è chi guarda da lontano.`,0]],
a:[R`Principio di equivalenza: in caduta libera, localmente tutto è normale.`,R`L'orizzonte è una superficie globale: segna il punto di non ritorno.`,R`Per masse enormi la marea all'orizzonte, $\sim1/M^2$, è debole.`],
p:R`Da lontano lo si vede rallentare e arrossarsi senza mai attraversare; per lui passa un tempo finito e breve.`},
{t:R`Se il Sole venisse sostituito da un buco nero della **stessa massa**, la Terra…`,g:R`continuerebbe sulla stessa orbita`,s:[
[R`verrebbe risucchiata`,R`Fuori dalla massa la metrica dipende da $M$ e basta. $M$ è cambiata?`,2],
[R`scapperebbe via`,R`La metrica alla distanza della Terra è cambiata?`,2],
[R`orbiterebbe più veloce`,R`A $r$ uguale e $M$ uguale, che cosa può cambiare?`,2]],
a:[R`Teorema di Birkhoff: fuori, una sola metrica possibile.`,R`Contiene solo $M$.`,R`Stessa $M$, stesso $r$: stessa geometria.`],
p:R`Fa freddo, ma l'orbita è la stessa. Un buco nero non aspira: è estremo solo da vicino.`}],
m:[
{t:R`Nella metrica di Schwarzschild, un osservatore fermo a $r$ ($dr=d\theta=d\varphi=0$). Quale relazione lega $d\tau$ e $dt$?`,g:R`$d\tau=dt\sqrt{1-\dfrac{r_s}{r}}$`,s:[
[R`$d\tau=dt\left(1-\dfrac{r_s}{r}\right)$`,R`$ds^2$ è un quadrato: manca una radice.`,0],
[R`$d\tau=\dfrac{dt}{\sqrt{1-r_s/r}}$`,R`Vicino alla massa l'orologio corre o rallenta?`,0],
[R`$d\tau=dt$`,R`Vale solo per $r\to\infty$.`,0]],
a:[R`$ds^2=-c^2d\tau^2$.`,R`Con $dr=d\Omega=0$ resta $-c^2d\tau^2=-(1-r_s/r)c^2dt^2$.`,R`Dividi per $-c^2$ ed estrai la radice.`],
p:R`Per $r\to r_s$ tende a zero: visti da lontano, gli orologi vicino all'orizzonte sembrano fermarsi. Per $r_s/r$ piccolo dà $1-GM/rc^2$.`},
{t:R`Come si riconosce che $r=r_s$ non è una vera singolarità, mentre $r=0$ lo è?`,g:R`Dagli scalari di curvatura: finiti in $r_s$, infiniti in $0$`,s:[
[R`Dal fatto che $g_{rr}$ diverge in $r_s$`,R`Questo dipende dalle coordinate: anche $g^{\varphi\varphi}=1/r^2$ diverge nell'origine del piano, che è un foglio innocuo.`,1],
[R`Dal valore di $R_{\mu\nu}$`,R`$R_{\mu\nu}=0$ in tutto il vuoto: non distingue nulla.`,1],
[R`Non si può distinguere`,R`Serve una quantità che non dipenda dalle coordinate. Quale tipo di oggetto lo garantisce?`,1]],
a:[R`Le componenti dipendono dalle coordinate, gli scalari no.`,R`Lo scalare è $R_{\mu\nu\rho\sigma}R^{\mu\nu\rho\sigma}=12r_s^2/r^6$.`,R`Valutalo in $r=r_s$ e in $r=0$.`],
p:R`In $r_s$ vale $12/r_s^4$: finito. Con altre coordinate (Eddington-Finkelstein) la metrica attraversa liscia l'orizzonte.`}],
b:[
{t:R`Quanto vale $1-\dfrac{r_s}{r}$ lontanissimo e quanto a $r=r_s$?`,g:R`$1$ e $0$`,s:[[R`$0$ e $1$`,R`Per $r\to\infty$, $r_s/r\to0$.`],[R`$1$ e $\infty$`,R`$1-1$.`],[R`$1$ e $\frac12$`,R`Sostituisci $r=r_s$.`]],
a:[R`Sostituisci.`],p:R`Quindi $\sqrt{1-r_s/r}$ va da 1 a 0: gli orologi **fermi** rallentano avvicinandosi, visti da lontano. Il proprio orologio, per ciascuno, batte sempre normale.`},
{t:R`Al Polo Nord tutti i meridiani si incrociano e la longitudine è indefinita. Che cosa ha di strano la superficie terrestre in quel punto?`,g:R`Nulla: è un difetto delle coordinate`,s:[[R`È più curva`,R`La sfera ha la stessa curvatura ovunque.`],[R`C'è un buco`,R`Chi ci è stato ha trovato ghiaccio.`],[R`È piatta`,R`La curvatura è la stessa di ogni altro punto.`]],
a:[R`Un esploratore al Polo si accorge di qualcosa?`],p:R`Così è l'orizzonte: le coordinate si guastano, la geometria no. Per saperlo si guardano gli scalari, che non dipendono dalle coordinate.`},
{t:R`Per Newton, la gravità fuori da una sfera di massa $M$ dipende dal suo raggio?`,g:R`No, solo da $M$ e dalla distanza dal centro`,s:[[R`Sì, più è compatta più attira`,R`Alla stessa distanza dal centro, no. Compatta permette solo di avvicinarsi di più.`],[R`Sì, più è grande più attira`,R`A parità di $M$ il volume non conta.`],[R`Dipende dalla composizione`,R`Conta la massa, non la sostanza.`]],
a:[R`Teorema di Gauss.`],p:R`Birkhoff è la versione relativistica: fuori da una sfera la metrica dipende solo da $M$.`}],
gen:[()=>{const [a,b,n,d]=uno([[4,3,1,2],[9,8,1,3],[25,16,3,5],[25,9,4,5],[16,15,1,4],[169,144,5,13],[169,25,12,13]]);return{t:R`Un orologio è fermo a $r=\tfrac{${a}}{${b}}\,r_s$. A quale ritmo batte rispetto a uno lontanissimo?`,g:R`$${fr(n,d)}$`,s:[[R`$${fr(n*n,d*d)}$`,R`Questo è $1-r_s/r$. Manca un passaggio.`,0],[R`$${fr(d,n)}$`,R`Verrebbe un orologio più veloce vicino al buco nero.`,0],[R`$${fr(b,a)}$`,R`Questo è $r_s/r$: entra nella formula come sottrazione.`,0]],a:[R`$\dfrac{d\tau}{dt}=\sqrt{1-\dfrac{r_s}{r}}$.`,R`$\dfrac{r_s}{r}=\tfrac{${b}}{${a}}$.`,R`$\sqrt{\tfrac{${a-b}}{${a}}}$.`],p:R`$\sqrt{1-\tfrac{${b}}{${a}}}=${fr(n,d)}$: un'ora lontana equivale a $${num(60*n/d)}$ minuti laggiù.`}},
()=>{const m=caso(2,30);return{t:R`Per il Sole $r_s\approx3$ km. Quanto vale per un buco nero di $${m}$ masse solari?`,g:R`$${3*m}$ km`,s:[[R`$${3*m*m}$ km`,R`Guarda $r_s=2GM/c^2$: con quale potenza di $M$?`,0],[R`$3$ km`,R`$r_s$ contiene $M$.`,0],[R`$${num(3/m)}$ km`,R`Più massa, orizzonte più grande o più piccolo?`,0]],a:[R`$r_s=2GM/c^2$.`,R`È proporzionale a $M$.`,R`$3\cdot${m}$.`],p:R`$r_s\propto M$: $${3*m}$ km. La densità media necessaria cala come $1/M^2$.`}}]},

{id:'verifiche',parte:3,nome:'Le verifiche',f:R`\delta\varphi=\frac{4GM}{c^2b}`,pre:'schwarzschild',
lez:R`La teoria si giudica dai numeri. **Mercurio**: l'equazione dell'orbita ha un termine in più, $\frac{d^2u}{d\varphi^2}+u=\frac{GM}{L^2}+\frac{3GM}{c^2}u^2$ con $u=1/r$, e il perielio avanza a ogni giro di $$\Delta\varphi=\frac{6\pi GM}{c^2a(1-e^2)}$$ cioè 43″ al secolo. **Luce**: un raggio che passa a distanza $b$ è deviato di $\frac{4GM}{c^2b}$, 1,75″ al bordo del Sole: metà viene dalla curvatura del tempo, metà da quella dello spazio. **Orologi**: i satelliti GPS anticipano di 45 μs al giorno per la gravità e ritardano di 7 μs per la velocità: senza correzione l'errore di posizione crescerebbe di circa 10 km al giorno.`,
i:[
{t:R`Un orologio su un satellite GPS, rispetto a uno a terra…`,g:R`anticipa: la quota prevale sulla velocità`,s:[
[R`ritarda: si muove in fretta`,R`L'effetto della velocità è 7 μs al giorno. E quello del potenziale più alto?`,0],
[R`va uguale: i due effetti si annullano`,R`Hanno segni opposti ma grandezze diverse: 45 e 7.`,0],
[R`ritarda per entrambi i motivi`,R`In alto il tempo scorre più veloce o più lento?`,0]],
a:[R`Due effetti: potenziale e velocità.`,R`Gravità: $+45$ μs al giorno. Velocità: $-7$ μs al giorno.`,R`Somma con segno.`],
p:R`$+38$ μs al giorno. Moltiplicati per $c$ fanno più di 11 km: il GPS usa la relatività generale ogni secondo.`},
{t:R`Un calcolo "alla Newton", con la luce come proiettile a velocità $c$, dà per il Sole 0,87″. Einstein nel 1915 trovò 1,75″. Da dove viene il fattore 2?`,g:R`Dalla curvatura dello spazio, che si aggiunge a quella del tempo`,s:[
[R`Dalla massa del fotone`,R`Il fotone ha massa nulla, e comunque la massa del corpo si semplifica.`,1],
[R`Dalla rotazione del Sole`,R`Schwarzschild non ruota, eppure dà già 1,75″.`,1],
[R`Da un errore nella massa del Sole`,R`Le due previsioni usano la stessa massa. Che cosa trascura la prima?`,1]],
a:[R`Per corpi lenti conta solo $g_{00}$, perché $\dot x^i\ll c$.`,R`Per la luce $\dot x^i$ è dell'ordine di $c$.`,R`Allora $g_{rr}$ contribuisce quanto $g_{00}$.`],
p:R`Tempo e spazio danno lo stesso contributo per la luce. L'eclissi del 1919 scelse 1,75″.`}],
m:[
{t:R`Nell'equazione dell'orbita $u''+u=\dfrac{GM}{L^2}+\dfrac{3GM}{c^2}u^2$, quale termine è la novità di Einstein e che effetto ha?`,g:R`$\dfrac{3GM}{c^2}u^2$: l'ellisse non si chiude e ruota`,s:[
[R`$\dfrac{GM}{L^2}$: rende le orbite ellittiche`,R`Questo termine c'è già in Newton. Quale contiene $c$?`,2],
[R`$u$: rende le orbite chiuse`,R`$u''+u$ c'è già in Newton. Fai $c\to\infty$ e guarda che cosa sparisce.`,2],
[R`$\dfrac{3GM}{c^2}u^2$: fa cadere i pianeti nel Sole`,R`Il termine è quello giusto, ma per Mercurio $GMu/c^2\sim10^{-8}$: che cosa produce una correzione così piccola?`,2]],
a:[R`Fai il limite $c\to\infty$.`,R`Rimane l'equazione di Newton, con ellissi chiuse.`,R`Una piccola perturbazione cambia il periodo angolare: il perielio si sposta.`],
p:R`L'attrazione un po' più forte vicino al Sole fa avanzare il perielio. I 43″ al secolo erano un mistero dal 1859.`},
{t:R`In Schwarzschild il potenziale efficace di un fotone è $\propto\dfrac{1}{r^2}\left(1-\dfrac{r_s}{r}\right)$. A quale $r$ ha un'orbita circolare?`,g:R`$r=\tfrac32r_s$`,s:[
[R`$r=r_s$`,R`Lì il potenziale si annulla. Per un'orbita circolare serve un punto stazionario.`,1],
[R`$r=3r_s$`,R`È l'ultima orbita stabile per i corpi **massivi**. Per la luce annulla la derivata.`,1],
[R`$r=\tfrac23r_s$`,R`Ricontrolla l'equazione $2r=3r_s$. E questo valore sarebbe dentro l'orizzonte.`,1]],
a:[R`Deriva $r^{-2}-r_sr^{-3}$.`,R`$-2r^{-3}+3r_sr^{-4}=0$.`,R`Moltiplica per $r^4$: $-2r+3r_s=0$.`],
p:R`È la **sfera dei fotoni**, instabile: contribuisce all'anello luminoso nelle immagini dei buchi neri M87* e Sgr A*.`}],
b:[
{t:R`$\Phi=-GM/r$ e $d\tau\approx(1+\Phi/c^2-v^2/2c^2)dt$. Salire e correre che effetto hanno sull'orologio?`,g:R`Salire lo accelera, correre lo rallenta`,s:[[R`Entrambi lo rallentano`,R`Salendo $\Phi$ aumenta.`],[R`Entrambi lo accelerano`,R`$-v^2/2c^2$ è negativo.`],[R`Salire lo rallenta, correre lo accelera`,R`Guarda i segni dei due termini.`]],
a:[R`Segno di ciascun termine.`],p:R`Per i satelliti GPS vince la quota (45 contro 7). Il segno del totale va calcolato, non indovinato.`},
{t:R`Dov'è stazionaria $f(r)=r^{-2}-r_sr^{-3}$? Trova la condizione corretta.`,g:R`$-2r^{-3}+3r_sr^{-4}=0$`,s:[[R`$r^{-2}-r_sr^{-3}=0$`,R`Questo è lo zero di $f$, non della derivata.`],[R`$-2r^{-1}+3r_sr^{-2}=0$`,R`Derivando $r^{-2}$ l'esponente diventa $-3$.`],[R`$2r^{-3}+3r_sr^{-4}=0$`,R`La derivata di $r^{-2}$ ha il segno meno.`]],
a:[R`$\frac{d}{dr}r^{n}=nr^{n-1}$.`],p:R`Moltiplicando per $r^4$: $2r=3r_s$. Ricorda che per la luce contano $g_{00}$ e $g_{rr}$ insieme: la luce è troppo veloce per ignorare lo spazio.`},
{t:R`Una correzione relativistica contiene $\dfrac{1}{c^2}$. Che cosa diventa per $c\to\infty$?`,g:R`Zero: resta la teoria di Newton`,s:[[R`Infinita`,R`$1/c^2$ con $c$ enorme.`],[R`Resta uguale`,R`Dipende da $c$.`],[R`Cambia segno`,R`$c^2$ è sempre positivo.`]],
a:[R`Dividi per un numero sempre più grande.`],p:R`È il test per riconoscere i termini nuovi: quelli con $c$ al denominatore. Senza di essi, ellissi chiuse; con essi, ellissi che ruotano lentamente.`}],
gen:[()=>{const m=caso(1,6),b=uno([1,2,4,5,7]);const S=1.75;return{t:R`Un raggio che sfiora il Sole è deviato di $1{,}75''$. Una stella ha $${m}$ ${m===1?'massa solare':'masse solari'} e il raggio di luce passa a $${b}$ ${b===1?'raggio solare':'raggi solari'} dal centro. Quanto è la deviazione?`,g:R`$${num(S*m/b)}''$`,s:[[R`$${num(S*b/m)}''$`,R`Hai scambiato i ruoli: più massa devia di più o di meno? E passando più lontano?`,0],[R`$${num(S*m/(b*b))}''$`,R`La dipendenza è da $1/b$, non da $1/b^2$.`,0],[R`$${num(S*m*b)}''$`,R`Più lontano passa, meno è deviato.`,0]],a:[R`$\delta\varphi=\dfrac{4GM}{c^2b}$.`,R`Proporzionale a $M$, inversamente a $b$.`,R`$1{,}75\cdot\frac{${m}}{${b}}$.`],p:R`$1{,}75''\cdot\frac{${m}}{${b}}=${num(S*m/b)}''$.`}}]},

{id:'onde',parte:3,nome:'Le onde gravitazionali',f:R`\Box\bar h_{\mu\nu}=-\frac{16\pi G}{c^4}T_{\mu\nu}`,pre:'einstein',
lez:R`Scriviamo $g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu}$ con $h$ piccolo. Con una scelta opportuna delle coordinate e $\bar h_{\mu\nu}=h_{\mu\nu}-\frac12h\,\eta_{\mu\nu}$, l'equazione di Einstein diventa un'equazione d'onda: $$\Box\bar h_{\mu\nu}=-\frac{16\pi G}{c^4}T_{\mu\nu},\qquad\Box=-\frac{1}{c^2}\partial_t^2+\nabla^2$$ Le increspature dello spaziotempo viaggiano a $c$. Delle 10 componenti ne restano 2 fisiche, le polarizzazioni $+$ e $\times$, trasversali. Al passaggio dell'onda una distanza $L$ oscilla di $\Delta L=\frac12hL$. Il dipolo non irradia (impulso conservato): serve un **quadrupolo** che varia nel tempo, come due buchi neri in orbita. LIGO le rivelò nel 2015, con $h\sim10^{-21}$.`,
i:[
{t:R`Un'onda gravitazionale attraversa **perpendicolarmente** un anello di particelle libere. Che cosa vedi?`,g:R`L'anello si allunga in una direzione e si stringe nell'altra, alternandosi`,s:[
[R`L'anello si gonfia e si sgonfia`,R`Un cambio di area sarebbe una variazione di volume, controllata da Ricci. Nel vuoto quanto vale?`,0],
[R`L'anello si sposta avanti e indietro nel verso dell'onda`,R`Così farebbe un'onda sonora, longitudinale. Queste sono trasversali.`,0],
[R`L'anello ruota`,R`Segui un punto solo nella figura: gira o oscilla?`,0]],
a:[R`Guarda l'animazione.`,R`Nel vuoto $R_{\mu\nu}=0$: l'area dell'anello non cambia, al primo ordine.`,R`Allungato lungo $x$ e stretto lungo $y$, poi viceversa.`],
p:R`È una marea che viaggia. LIGO ha due bracci perpendicolari proprio per confrontare le due direzioni.`},
{t:R`Una stella perfettamente sferica pulsa, gonfiandosi e sgonfiandosi. Emette onde gravitazionali?`,g:R`No: resta sferica`,s:[
[R`Sì: la massa si muove`,R`Fuori da una sfera la metrica è sempre Schwarzschild, con la stessa $M$. Può oscillare?`,2],
[R`Sì, ma solo se è molto massiccia`,R`L'emissione può essere zero per simmetria, qualunque sia la massa.`,2],
[R`No, perché solo i buchi neri emettono`,R`Emettono anche due stelle di neutroni in orbita. Che cosa hanno di diverso dalla stella sferica?`,2]],
a:[R`Teorema di Birkhoff.`,R`Fuori da una massa sferica, anche pulsante, la metrica è statica.`,R`Serve un quadrupolo che varia: qualcosa di allungato che gira.`],
p:R`Niente quadrupolo, niente onde. Due corpi in orbita, invece, hanno un quadrupolo che varia due volte per giro: l'onda ha frequenza doppia di quella orbitale.`}],
m:[
{t:R`Nel vuoto $\left(-\dfrac{1}{c^2}\partial_t^2+\partial_z^2\right)h=0$. Con $h=A\cos(kz-\omega t)$, quale relazione deve valere?`,g:R`$\omega=ck$`,s:[
[R`$\omega=\dfrac{k}{c}$`,R`Controlla dove finisce $c^2$ quando isoli $\omega^2$.`,1],
[R`$\omega^2=-c^2k^2$`,R`Entrambe le derivate seconde del coseno danno un meno: come si combinano?`,1],
[R`Qualunque $\omega$ va bene`,R`Sostituisci: compare una condizione tra $\omega$ e $k$.`,1]],
a:[R`$\partial_t^2h=-\omega^2h$, $\partial_z^2h=-k^2h$.`,R`$\dfrac{\omega^2}{c^2}-k^2=0$.`,R`La velocità dell'onda è $\omega/k$.`],
p:R`$\omega/k=c$: la gravità viaggia alla velocità della luce. Nel 2017 onde gravitazionali e raggi gamma della stessa fusione arrivarono a meno di 2 secondi di distanza dopo 130 milioni di anni.`},
{t:R`Lungo $x$ la metrica è $ds^2=(1+h)\,dx^2$ con $h\ll1$. Quanto vale la distanza propria tra due specchi separati da $\Delta x=L$?`,g:R`$L\left(1+\tfrac h2\right)$`,s:[
[R`$L(1+h)$`,R`$ds^2$ è un quadrato: estrai la radice e poi sviluppa.`,1],
[R`$L$`,R`$L$ è la differenza di **coordinata**. La distanza la dà la metrica.`,1],
[R`$L\left(1+h^2\right)$`,R`Sviluppa $\sqrt{1+h}$ al primo ordine.`,1]],
a:[R`$ds=\sqrt{1+h}\,dx$.`,R`$\sqrt{1+h}\approx1+\frac h2$.`,R`Integra su $L$.`],
p:R`Quindi $\Delta L=\frac12hL$. Le coordinate degli specchi possono restare fisse mentre la distanza vera oscilla: contano le grandezze fisiche.`}],
b:[
{t:R`Un cerchio di raggio 1 diventa un'ellisse di semiassi $1+\varepsilon$ e $1-\varepsilon$. La sua area, al primo ordine in $\varepsilon$…`,g:R`non cambia`,s:[[R`aumenta di $2\pi\varepsilon$`,R`Un asse cresce, l'altro cala.`],[R`diminuisce di $2\pi\varepsilon$`,R`Moltiplica $(1+\varepsilon)(1-\varepsilon)$.`],[R`raddoppia`,R`$\varepsilon$ è piccolo.`]],
a:[R`Area $=\pi(1+\varepsilon)(1-\varepsilon)=\pi(1-\varepsilon^2)$.`],p:R`Deformazione a traccia nulla: è la firma del vuoto, $R_{\mu\nu}=0$, ed è trasversale al moto dell'onda.`},
{t:R`Per $h$ piccolo, $\sqrt{1+h}$ vale circa…`,g:R`$1+\dfrac h2$`,s:[[R`$1+h$`,R`Elevalo al quadrato: ottieni $1+2h$.`],[R`$1+\sqrt h$`,R`La radice di una somma non è la somma delle radici.`],[R`$1-\dfrac h2$`,R`$1+h$ è maggiore di 1: la radice anche.`]],
a:[R`$(1+\frac h2)^2=1+h+\frac{h^2}4$.`],p:R`Lo stesso sviluppo di $d\tau=\sqrt{-g_{00}}\,dt$. E ricorda: due derivate di $\cos(kz-\omega t)$ danno $-k^2$ e $-\omega^2$, da cui $\omega=ck$.`},
{t:R`Quale di questi oggetti in rotazione cambia forma vista da un osservatore fermo sul piano di rotazione?`,g:R`Un manubrio che gira ribaltandosi`,s:[[R`Una sfera che gira`,R`Ogni istante è identico al precedente.`],[R`Un disco che gira attorno al suo asse`,R`Per simmetria assiale appare sempre uguale.`],[R`Nessuno`,R`Pensa a un'elica vista di taglio: a volte lunga, a volte corta.`]],
a:[R`Cerca l'oggetto senza simmetria attorno all'asse.`],p:R`Il manubrio ha un quadrupolo che varia nel tempo, e torna uguale ogni mezzo giro. Due stelle in orbita sono un manubrio.`}],
gen:[()=>{const L=uno([2,3,4,10,40]),k=uno([20,21,22]),q=uno([1,2,4,6]);const s=(m,e)=>{while(m>=10){m/=10;e++}while(m<1){m*=10;e--}return R`$${m===1?'':num(m)+R`\cdot`}10^{${e}}$ m`};return{t:R`Un'onda con $h=${q}\cdot10^{-${k}}$ investe un rivelatore con bracci di $L=${L}$ km. Di quanto cambia la lunghezza di un braccio, al massimo?`,g:s(q*L/2,3-k),s:[[s(q*L,3-k),R`$ds^2=(1+h)dx^2$: che fattore lascia la radice?`,1],[s(q*L/2,-k),R`Hai usato i chilometri come metri.`,1],[s(q*L*2,3-k),R`Hai moltiplicato per 2 invece di dividere.`,1]],a:[R`$\Delta L=\frac12hL$.`,R`$L=${L*1000}$ m.`,R`$\frac12\cdot${q}\cdot10^{-${k}}\cdot${L*1000}$.`],p:R`${s(q*L/2,3-k)}. Un protone misura circa $10^{-15}$ m: LIGO distingue spostamenti migliaia di volte più piccoli.`}}]}
);

const PARTI=['Relatività ristretta','Tensori','La gravità come geometria','L’equazione di Einstein','Strumenti matematici'];
// Percorso consigliato: gli strumenti sono verificati subito prima di servire
const ORDINE=['galilei','luce','gamma','matrici','lorentz','intervallo','indici','derivate','covettori','metrica','tensori','impulso','equivalenza','curvo','christoffel','geodetiche','divergenza','laplaciano','newton','rotore','riemann','ricci','energia','einstein','schwarzschild','verifiche','onde'];
CONCETTI.sort((a,b)=>ORDINE.indexOf(a.id)-ORDINE.indexOf(b.id));
