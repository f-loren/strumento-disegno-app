/* pannello.js: regolare il sistema di misure (griglia, classi, caratteri, icone, larghezze, punti di rottura, durate) sopra un mockup
   HTML o una pagina web, con lo stesso tokens.json della prova guidata. Uso: <script src="pannello.js"></script> in fondo alla pagina.
   La pagina usa le variabili --<gruppo>-<misura> su :root (elenco nel README). Generato da sorgenti/build.py: non si modifica a mano. */
(()=>{
__CLASSI__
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
