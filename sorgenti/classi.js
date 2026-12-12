/* ── classi e griglia: un solo elenco per la prova guidata e per pannello.js (build.py lo copia in tutti e due) ──
   Ogni misura: [chiave, classe, misura, min, max, passo, partenza]. Nel CSS diventa --<classe>-<misura>,
   nei token classi.<classe>.<misura> (griglia.<misura> per la griglia), in Swift Tema.<Classe>.<misura>. */
const MISURE=[
 ["u","griglia","unita",2,8,1,4],["gb","griglia","barra",0,320,10,200],["gm","griglia","margine",8,64,2,20],
 ["pa","pulsante","altezza",20,48,1,24],["pc","pulsante","corpo",11,18,1,13],["pr","pulsante","angolo",0,24,1,6],
 ["ca","campo","altezza",22,48,1,28],["cr","campo","angolo",0,24,1,6],
 ["ra","riga","altezza",24,56,1,30],["rr","riga","angolo",0,24,1,6],
 ["ss","scheda","spazio",4,32,1,12],["sr","scheda","angolo",0,28,1,8],
 ["nr","pannello","angolo",0,32,1,12],
 ["t","miniatura","larghezza",90,240,10,150],["mr","miniatura","angolo",0,24,1,6]];
const NOMI_CLASSI={griglia:"Griglia",pulsante:"Pulsante",campo:"Campo",riga:"Riga di elenco",scheda:"Scheda",pannello:"Pannello e finestra",miniatura:"Miniatura"};
const NOMI_MISURE={unita:"Unità di spazio",barra:"Barra laterale",margine:"Margine",altezza:"Altezza",corpo:"Corpo",angolo:"Angolo",spazio:"Spazio interno",larghezza:"Larghezza"};
const PARTENZA_MISURE=Object.fromEntries(MISURE.map(m=>[m[0],m[6]]));
const LIMITI_MISURE=Object.fromEntries(MISURE.map(m=>[m[0],[m[3],m[4]]]));
const GRADINI=["minimo","piccolo","medio","grande"],gradini=u=>[u,u*2,u*3,u*5];
/* tiene solo i numeri validi, riportati nei limiti */
function limita(o){const v={};if(!o||typeof o!=="object")return v;
 Object.entries(LIMITI_MISURE).forEach(([k,[a,b]])=>{const n=parseFloat(o[k]);if(Number.isFinite(n))v[k]=Math.min(b,Math.max(a,Math.round(n)))});return v}
/* le variabili CSS che i mockup e la prova guidata usano: [nome, valore] */
function variabili(T){const g=gradini(T.u);
 return [...MISURE.map(([k,c,m])=>[`--${c}-${m}`,T[k]+"px"]),...GRADINI.map((n,i)=>[`--spazio-${n}`,g[i]+"px"])]}
/* token DTCG: spazio (i quattro gradini), griglia, classi */
function tokenMisure(T){const px=n=>({$type:"dimension",$value:n+"px"}),g=gradini(T.u),o={spazio:{},griglia:{},classi:{}};
 GRADINI.forEach((n,i)=>o.spazio[n]=px(g[i]));
 MISURE.forEach(([k,c,m])=>{if(c==="griglia")o.griglia[m]=px(T[k]);else(o.classi[c]??={})[m]=px(T[k])});return o}
const pxDi=x=>{const m=String(x?.$value??"").match(/^\s*(-?[\d.]+)\s*(px|rem|em)?\s*$/);return m?+m[1]*(m[2]&&m[2]!=="px"?16:1):NaN};
/* dai token alle misure; senza griglia.unita vale spazio.minimo (token di prima delle classi) */
function daTokenMisure(j){const v={};
 MISURE.forEach(([k,c,m])=>{const n=pxDi(c==="griglia"?j?.griglia?.[m]:j?.classi?.[c]?.[m]);if(Number.isFinite(n))v[k]=n});
 if(v.u===undefined){const n=pxDi(j?.spazio?.minimo);if(Number.isFinite(n))v.u=n}
 return limita(v)}
