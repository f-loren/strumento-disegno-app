/* ── sistema di misure: un solo elenco per la prova guidata, pannello.js e il campionario (build.py lo copia) ──
   Ogni misura: [chiave, gruppo, misura, min, max, passo, partenza, unità]. Nel CSS diventa --<gruppo>-<misura>;
   nei token classi.<gruppo>.<misura> per le classi, <gruppo>.<misura> per gli altri gruppi; in Swift Tema.<Gruppo>.<misura>.
   Unità: px se manca, "ms" per le durate, "" per un numero puro. */
const MISURE=[
 ["u","griglia","unita",2,8,1,4],["gb","griglia","barra",0,320,10,200],["gm","griglia","margine",8,64,2,20],
 ["pa","pulsante","altezza",20,48,1,24],["pc","pulsante","corpo",8,28,1,13],["pr","pulsante","angolo",0,24,1,6],
 ["ca","campo","altezza",22,48,1,28],["cr","campo","angolo",0,24,1,6],
 ["ra","riga","altezza",24,56,1,30],["rr","riga","angolo",0,28,1,6],
 ["ss","scheda","spazio",4,32,1,12],["sr","scheda","angolo",0,28,1,8],
 ["nr","pannello","angolo",0,32,1,12],
 ["t","miniatura","larghezza",90,240,10,150],["mr","miniatura","angolo",0,24,1,6],
 /* da qui in giù solo pannello.js e il campionario: la prova guidata ha i suoi comandi per icone e movimento */
 ["ea","etichetta","altezza",20,40,1,28],["er","etichetta","angolo",0,20,1,14],["sa","segno","angolo",0,12,1,4],["tm","tocco","minimo",24,56,1,44],
 ["pd","pulsante","altezza-dito",32,56,1,44],["cd","campo","altezza-dito",36,56,1,44],["ed","etichetta","altezza-dito",24,48,1,36],
 ["cb","carattere","base",12,22,1,17],["cq","carattere","rapporto",1.05,1.333,.001,1.125,""],
 ["it","icona","tratto",1,2.5,.25,1.5],["ip","icona","piccola",12,20,1,16],["im","icona","media",16,24,1,20],["ig","icona","grande",20,32,1,24],
 ["lp","larghezza","pannello",240,420,10,320],["ls","larghezza","scheda",160,360,10,240],["lm","larghezza","modulo",400,720,10,560],
 ["lg","larghezza","pagina",800,1440,10,1040],["la","larghezza","ampia",1040,1680,10,1360],
 ["bs","rottura","stretta",360,640,10,520],["bm","rottura","media",600,900,10,760],["ba","rottura","ampia",900,1280,10,1000],
 ["dr","durata","rapida",80,240,10,160,"ms"],["dn","durata","normale",160,360,10,240,"ms"],["da","durata","ampia",240,480,10,320,"ms"],["df","durata","foglio",300,600,10,400,"ms"]];
/* nome, nella prova guidata, è una classe (token sotto classi.*) */
const GRUPPI={griglia:["Griglia",1,0],pulsante:["Pulsante",1,1],campo:["Campo",1,1],riga:["Riga di elenco",1,1],scheda:["Scheda",1,1],
 pannello:["Pannello e finestra",1,1],miniatura:["Miniatura",1,1],etichetta:["Etichetta, pillola, filtro",0,1],segno:["Segno (barre, punti)",0,1],tocco:["Area da toccare",0,0],carattere:["Caratteri",0,0],
 icona:["Icone",0,0],larghezza:["Larghezze",0,0],rottura:["Punti di rottura",0,0],durata:["Durate",0,0]};
const NOMI_CLASSI=Object.fromEntries(Object.entries(GRUPPI).map(([g,[n]])=>[g,n]));
const NOMI_MISURE={unita:"Unità di spazio",barra:"Barra laterale",margine:"Margine",altezza:"Altezza",corpo:"Corpo",angolo:"Angolo",spazio:"Spazio interno",
 larghezza:"Larghezza",base:"Corpo base",rapporto:"Rapporto",tratto:"Tratto visibile",piccola:"Piccola",media:"Media",grande:"Grande",pannello:"Pannello",
 scheda:"Scheda minima",modulo:"Modulo",pagina:"Pagina",ampia:"Ampia",stretta:"Stretta",rapida:"Rapida",normale:"Normale",foglio:"Foglio",minimo:"Minimo","altezza-dito":"Altezza col dito"};
const PARTENZA_MISURE=Object.fromEntries(MISURE.map(m=>[m[0],m[6]]));
const LIMITI_MISURE=Object.fromEntries(MISURE.map(m=>[m[0],[m[3],m[4],m[5]]]));
/* regole per ricavare il resto (design, references/misure.md): gradini = unità × questi; corpi = base × rapporto^n,
   interlinea arrotondata all'unità; spessore dell'icona = tratto × 24 / grandezza, così il segno visibile resta uguale */
const GRADINI=[1,2,3,4,5,6,8,12],gradini=u=>GRADINI.map(n=>u*n);
const RUOLI=[["didascalia",-2,400,1.35],["secondario",-1,400,1.35],["testo",0,400,1.35],["titolo-3",1,500,1.25],["titolo-2",2,500,1.25],["titolo-1",4,500,1.25],["cifra",6,500,1.15]];
const LIVELLI=[["fisso",10],["barra",20],["menu",30],["foglio",40],["avviso",50],["visore",60]];
const ICONE=[["ip","piccola"],["im","media"],["ig","grande"]];
function scala(T){return RUOLI.map(([r,n,peso,f])=>{const c=Math.round(T.cb*T.cq**n);return {ruolo:r,corpo:c,interlinea:Math.max(T.u,Math.round(c*f/T.u)*T.u),peso}})}
const spessore=(T,k)=>+(T.it*24/T[k]).toFixed(2);
/* un angolo a metà altezza o più è una pillola: si scrive 999, che resta tonda a ogni altezza */
const ALTEZZA_DI={pr:"pa",cr:"ca",rr:"ra",er:"ea"};
const pillola=(T,k)=>ALTEZZA_DI[k]&&T[k]*2>=T[ALTEZZA_DI[k]];
/* tiene solo i numeri validi, sul passo del cursore e nei limiti */
function limita(o){const v={};if(!o||typeof o!=="object")return v;
 Object.entries(LIMITI_MISURE).forEach(([k,[a,b,p]])=>{const n=parseFloat(o[k]);if(!Number.isFinite(n))return;
  const d=(String(p).split(".")[1]||"").length;v[k]=+Math.min(b,Math.max(a,Math.round(n/p)*p)).toFixed(d)});return v}
const conUnita=(n,un)=>n+(un??"px");
/* le variabili CSS: [nome, valore, chiavi da cui dipende] (pannello.js scrive solo quelle che dipendono da un valore toccato) */
function variabili(T){const v=[];
 /* un angolo dipende dall'altezza solo se è una pillola; i pesi non dipendono da niente: il pannello non li riscrive */
 MISURE.forEach(([k,g,m,,,,,un])=>v.push([`--${g}-${m}`,pillola(T,k)?"999px":conUnita(T[k],un),pillola(T,k)?[k,ALTEZZA_DI[k]]:[k]]));
 GRADINI.forEach(n=>v.push([`--spazio-${n}`,T.u*n+"px",["u"]]));
 scala(T).forEach(s=>v.push([`--corpo-${s.ruolo}`,s.corpo+"px",["cb","cq"]],[`--interlinea-${s.ruolo}`,s.interlinea+"px",["cb","cq"]],[`--peso-${s.ruolo}`,String(s.peso),[]]));
 ICONE.forEach(([k,n])=>v.push([`--icona-${n}-tratto`,spessore(T,k)+"px",["it",k]]));
 return v}
/* token DTCG: classi sotto classi.*, gli altri gruppi in cima; più i valori ricavati e i livelli */
function tokenMisure(T){const t=(n,un)=>un==="ms"?{$type:"duration",$value:n+"ms"}:un===""?{$type:"number",$value:n}:{$type:"dimension",$value:n+"px"};
 const o={spazio:{},classi:{},corpo:{},interlinea:{},peso:{},livello:{}};
 MISURE.forEach(([k,g,m,,,,,un])=>{const x=pillola(T,k)?t(999):t(T[k],un);GRUPPI[g][2]?(o.classi[g]??={})[m]=x:(o[g]??={})[m]=x});
 GRADINI.forEach(n=>o.spazio[n]=t(T.u*n));
 scala(T).forEach(s=>{o.corpo[s.ruolo]=t(s.corpo);o.interlinea[s.ruolo]=t(s.interlinea);o.peso[s.ruolo]={$type:"fontWeight",$value:s.peso}});
 ICONE.forEach(([k,n])=>o.icona[n+"-tratto"]=t(spessore(T,k)));
 LIVELLI.forEach(([n,z])=>o.livello[n]={$type:"number",$value:z});return o}
/* un valore di token o di CSS in numero: px, rem/em (×16), ms, s (×1000), o numero puro */
const pxDi=x=>{const m=String(x?.$value??x??"").match(/^\s*(-?[\d.]+)\s*(px|rem|em|ms|s)?\s*$/);if(!m)return NaN;
 return +m[1]*({rem:16,em:16,s:1000}[m[2]]||1)};
/* dai token alle misure; senza griglia.unita vale spazio.1 (o spazio.minimo, token di prima dei gradini) */
function daTokenMisure(j){const v={};
 MISURE.forEach(([k,g,m])=>{const n=pxDi(GRUPPI[g][2]?j?.classi?.[g]?.[m]:j?.[g]?.[m]);if(Number.isFinite(n))v[k]=n});
 if(v.u===undefined){const n=pxDi(j?.spazio?.[1]??j?.spazio?.minimo);if(Number.isFinite(n))v.u=n}
 return limita(v)}
