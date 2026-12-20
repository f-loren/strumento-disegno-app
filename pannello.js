/* pannello.js: regolare il sistema di misure (griglia, classi, caratteri, icone, larghezze, punti di rottura, durate) sopra un mockup
   HTML o una pagina web, con lo stesso tokens.json della prova guidata. Uso: <script src="pannello.js"></script> in fondo alla pagina.
   La pagina usa le variabili --<gruppo>-<misura> su :root (elenco nel README). Generato da sorgenti/build.py: non si modifica a mano. */
(()=>{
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

const radice=document.documentElement,chiave="pannello-misure:"+location.pathname,esa=/^#[0-9a-f]{6}$/i;
/* l'accento: --colore-accento (nome di genera.py), o --accento nelle pagine fatte prima */
const accento=getComputedStyle(radice).getPropertyValue("--colore-accento").trim()?"--colore-accento":"--accento";
let importato=null;
/* si parte dai valori che la pagina ha già: aprire il pannello non cambia il mockup */
/* le variabili si leggono su :root (px, rem, em, ms o numero); i gradini --spazio-* della pagina si tengono finché non si tocca l'unità;
   un valore fuori dai limiti dei cursori si segnala, non si cambia in silenzio */
let fuori=[];
/* i gradini col nome di prima (pagine e token fatti prima del 20/12): si tengono in pari con l'unità */
const VECCHI={minimo:1,piccolo:2,medio:3,grande:5};
/* col dito @media (pointer: coarse) mette l'altezza col dito al posto di --<classe>-altezza: quella vera sta nelle regole :root fuori da @media */
const coarse=matchMedia("(pointer: coarse)").matches,ALTE=new Set(MISURE.filter(m=>m[2]==="altezza-dito").map(m=>`--${m[1]}-altezza`));
function fuoriMedia(n){let v="";for(const f of document.styleSheets){let r;try{r=f.cssRules}catch(_){continue}
 for(const x of r)if(x.selectorText===":root"&&x.style.getPropertyValue(n).trim())v=x.style.getPropertyValue(n)}return v}
function dallaPagina(){const cs=getComputedStyle(radice),v={},num=n=>pxDi(coarse&&ALTE.has(n)&&fuoriMedia(n)||cs.getPropertyValue(n));fuori=[];
 MISURE.forEach(([k,g,m])=>{const n=num(`--${g}-${m}`);if(!Number.isFinite(n))return;v[k]=n;
  const[a,b]=LIMITI_MISURE[k];if(n>=999&&ALTEZZA_DI[k])v[k]=b;else if(n<a||n>b)fuori.push(`--${g}-${m} ${n}`)});
 if(v.u===undefined){const n=num("--spazio-1")||num("--spazio-minimo");if(n)v.u=n}
 const a=cs.getPropertyValue(accento).trim();return {...PARTENZA_MISURE,...limita(v),acc:esa.test(a)?a.toLowerCase():null}}
/* il corpo del pulsante è un gradino della scala dei corpi, non un numero libero: il ruolo più vicino */
const ruolo=n=>{const c=scala(T).map(s=>s.corpo);return c.reduce((a,x,i)=>Math.abs(x-n)<Math.abs(c[a]-n)?i:a,0)};
/* scelti: solo i valori toccati, che sono gli unici che il pannello scrive nella pagina */
let T=dallaPagina(),scelti={};
try{const s=JSON.parse(localStorage.getItem(chiave)||"{}");scelti=limita(s);if(esa.test(s.acc))scelti.acc=s.acc}catch(_){}
Object.assign(T,scelti);

const host=document.createElement("pannello-misure");
/* in linea e !important: le regole della pagina (div{position:relative}, *{…}) non devono spostarlo */
host.style.cssText="all:initial!important;position:fixed!important;right:16px!important;bottom:16px!important;z-index:2147483647!important;display:block!important";
const sh=host.attachShadow({mode:"open"});
let h="",gl="";
MISURE.forEach(([k,g,m,a,b,p])=>{if(g!==gl){h+=`${gl?"</details>":""}<details${gl?"":" open"}><summary>${NOMI_CLASSI[g]}</summary>`;gl=g}const n=NOMI_MISURE[m];
 h+=`<label class="cur"><span data-n="${k}">${n}</span><input type="range" data-k="${k}" min="${a}" max="${b}" step="${p}" aria-label="${NOMI_CLASSI[g]}, ${n.toLowerCase()}"><input type="number" data-k="${k}" min="${a}" max="${b}" step="${p}" aria-label="${NOMI_CLASSI[g]}, ${n.toLowerCase()}"></label>`});
h+="</details>";
sh.innerHTML=`<style>
*{box-sizing:border-box}:host{all:initial;position:fixed;right:16px;bottom:16px;z-index:2147483647;font:400 13px/1.35 -apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;color:#1d1d1f}
/* il carattere sugli elementi e non su :host: lo stile in linea all:initial!important dell'host lo cancellerebbe */
#apri,#p{font:400 13px/1.35 -apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;color:#1d1d1f}
button{font:inherit;color:inherit;cursor:pointer;border:1px solid rgb(0 0 0/.15);background:#fff;border-radius:8px;height:30px;padding:0 10px}
#apri{box-shadow:0 4px 14px rgb(0 0 0/.18);font-weight:500}
#p{display:none;width:300px;max-height:min(78vh,720px);overflow:auto;background:#fcfbf9;border:1px solid rgb(0 0 0/.12);border-radius:14px;box-shadow:0 18px 50px -12px rgb(0 0 0/.35);padding:12px 14px}
:host([aperto]) #p{display:block}:host([aperto]) #apri{display:none}
header{display:flex;align-items:center;justify-content:space-between;margin-bottom:4px}h2{font-size:15px;font-weight:600;margin:0}
h3,summary{font-size:12px;font-weight:600;color:#6e6e73;margin:12px 0 4px}summary{cursor:pointer;min-height:24px;display:flex;align-items:center}
.cur{display:grid;grid-template-columns:96px 1fr 66px;gap:8px;align-items:center;min-height:30px}
.cur input[type=range]{min-width:0;width:100%;margin:0}
.cur input[type=number]{width:66px;height:26px;border:1px solid rgb(0 0 0/.15);border-radius:6px;padding:0 4px;font:inherit;font-variant-numeric:tabular-nums}
.az{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}#stato{min-height:18px;color:#6e6e73;margin:8px 0 0}
:focus-visible{outline:2px solid #0a7aff;outline-offset:2px}
</style>
<button id="apri" aria-expanded="false">Misure</button>
<section id="p" aria-label="Pannello delle misure">
 <header><h2>Misure</h2><button id="chiudi" aria-label="Chiudi il pannello">Chiudi</button></header>
 ${h}<h3>Colore</h3><label class="cur"><span>Accento</span><input type="color" id="acc" aria-label="Colore d'accento"></label>
 <div class="az"><button id="copia">Copia token</button><button id="scarica">Scarica tokens.json</button><button id="apriT">Apri token</button><button id="pagina">Valori della pagina</button></div>
 <input type="file" id="f" accept=".json,application/json" hidden><p id="stato" role="status"></p>
</section>`;
const $=q=>sh.querySelector(q),$$=q=>sh.querySelectorAll(q),stato=t=>$("#stato").textContent=t;

function mostra(){$$("input[data-k]").forEach(i=>i.value=T[i.dataset.k]);$("#acc").value=T.acc||"#0a7aff";
 Object.keys(ALTEZZA_DI).forEach(k=>$(`[data-n="${k}"]`).textContent=pillola(T,k)?"Angolo: pillola":"Angolo")}
function applica(){const toccati=new Set(Object.keys(scelti)),cs=getComputedStyle(radice);
 /* col dito l'altezza resta quella col dito, come fa @media (pointer: coarse) nel CSS generato: lo stile in linea la coprirebbe */
 variabili(T).forEach(([n,v,dip])=>{if(dip.some(k=>toccati.has(k)))radice.style.setProperty(n,coarse&&ALTE.has(n)?`var(${n}-dito, ${v})`:v)});
 if(toccati.has("u"))Object.entries(VECCHI).forEach(([g,x])=>{if(cs.getPropertyValue("--spazio-"+g).trim())radice.style.setProperty("--spazio-"+g,T.u*x+"px")});if(scelti.acc)radice.style.setProperty(accento,scelti.acc);
 mostra();try{localStorage.setItem(chiave,JSON.stringify(scelti))}catch(_){}}
const cambia=v=>{const r=ruolo(T.pc),prima=T.pc;Object.assign(scelti,v);Object.assign(T,v);const c=scala(T).map(s=>s.corpo);
 /* cambiata la scala, il pulsante resta nel suo ruolo (secondario resta secondario); mosso il corpo, va al gradino in quella direzione */
 if("pc" in v)T.pc=v.pc>prima?c.find(x=>x>=v.pc)??c.at(-1):v.pc<prima?c.findLast(x=>x<=v.pc)??c[0]:c[ruolo(v.pc)];
 else if("cb" in v||"cq" in v)T.pc=c[r];
 if("pc" in v||"cb" in v||"cq" in v)scelti.pc=T.pc;applica()};
/* i token: quelli aperti (con ciò che il pannello non regola, come colori e curve) più i valori di qui sopra */
function token(){const t=tokenMisure(T),o=structuredClone(importato||{}),cs=getComputedStyle(radice),toccati=new Set(Object.keys(scelti));
 const dip=Object.fromEntries(variabili(T).map(([n,,d])=>[n,d]));
 o.$description??=`${document.title||"Pagina"}: valori regolati con pannello.js`;
 /* valori ricavati e livelli: rifatti solo se si è toccato ciò da cui dipendono; se no restano quelli aperti o quelli della pagina */
 ["spazio","corpo","interlinea","peso","livello","icona"].forEach(g=>Object.keys(t[g]).forEach(m=>{const n=`--${g}-${m}`;
  if(g==="icona"&&!m.endsWith("-tratto")||(dip[n]||[]).some(k=>toccati.has(k)))return;
  if(o[g]?.[m]){delete t[g][m];return}
  const x=pxDi(cs.getPropertyValue(n));
  if(Number.isFinite(x))t[g][m]=g==="peso"?{$type:"fontWeight",$value:x}:g==="livello"?{$type:"number",$value:x}:{$type:"dimension",$value:x+"px"}}));
 if(toccati.has("u"))Object.entries(VECCHI).forEach(([g,x])=>{if(o.spazio?.[g])t.spazio[g]={$type:"dimension",$value:T.u*x+"px"}});
 Object.entries(t).forEach(([g,v])=>{if(g!=="classi")o[g]={...o[g],...v}});o.classi??={};
 Object.entries(t.classi).forEach(([c,v])=>o.classi[c]={...o.classi[c],...v});
 if(T.acc)o.colore={...o.colore,accento:{$type:"color",$value:T.acc}};return JSON.stringify(o,null,2)}

sh.addEventListener("input",e=>{const k=e.target.dataset.k;
 if(k){const n=+e.target.value,[a,b]=LIMITI_MISURE[k];if(e.target.value===""||n<a||n>b)return;cambia({[k]:n})}
 else if(e.target.id==="acc")cambia({acc:e.target.value})});
sh.addEventListener("change",e=>{const k=e.target.dataset.k;if(k)cambia(limita({[k]:e.target.value}))});
const apri=v=>{v?host.setAttribute("aperto",""):host.removeAttribute("aperto");$("#apri").setAttribute("aria-expanded",v);(v?$("#chiudi"):$("#apri")).focus()};
$("#apri").onclick=()=>{apri(true);if(fuori.length&&!Object.keys(scelti).length)stato(`Fuori dai limiti dei cursori: ${fuori.join(", ")}. Se li tocchi, rientrano nei limiti.`)};$("#chiudi").onclick=()=>apri(false);
$("#copia").onclick=async()=>{try{await navigator.clipboard.writeText(token());stato("Token copiati.")}catch(_){stato("Copia non permessa qui: usa «Scarica».")}};
$("#scarica").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([token()],{type:"application/json"}));a.download="tokens.json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);stato("Scaricato tokens.json.")};
$("#apriT").onclick=()=>$("#f").click();
$("#f").onchange=e=>{const f=e.target.files[0];e.target.value="";if(!f)return;f.text().then(t=>{let j;try{j=JSON.parse(t)}catch(_){return stato("Il file non è un JSON valido.")}
 const v=daTokenMisure(j),a=j?.colore?.accento?.$value;if(esa.test(a))v.acc=a.toLowerCase();
 if(!Object.keys(v).length)return stato("Nel file non ci sono token che conosco.");
 importato=j;cambia(v);stato(`Aperti ${Object.keys(v).length} valori dai token.`)})};
$("#pagina").onclick=()=>{[...variabili(T).map(v=>v[0]),accento].forEach(n=>radice.style.removeProperty(n));
 try{localStorage.removeItem(chiave)}catch(_){}scelti={};T=dallaPagina();mostra();stato("Tornati i valori scritti nella pagina.")};

/* finché non si tocca niente la pagina resta com'è: si riapplicano solo valori già regolati */
const monta=()=>{document.body.append(host);applica()};
document.body?monta():addEventListener("DOMContentLoaded",monta);
})();
