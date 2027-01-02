// Shared by all category pages: sort bar over the result list, and chips with live counts for the optional wishes in the picker.
// The pages provide st (state, st.srt), D, $, expert(p,u) and price in p.o[0][1]. Commission is never part of any sort.
document.head.insertAdjacentHTML('beforeend','<style>.chip:disabled{opacity:.35;cursor:default}.sortbar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 8px}.sortbar label{font-weight:700;font-size:14px;margin-right:4px}.sortbar .chip{padding:7px 14px}.snote{font-size:14px;color:var(--mut);margin:0 0 16px}.fbox .hint{flex-basis:100%;color:var(--m0);opacity:.85;font-size:13px;margin:0}@media(max-width:600px){header .catA{margin-left:auto;gap:3px}header .catA a{padding:6px 5px}header .catA a.on svg{display:none}}@media(max-width:380px){header .logo>svg{display:none}}</style>');
// The optional wishes belong to one use: picking another use clears them (Audun 2026-12-30). Budget and sorting are kept.
function setUse(u,wishes){if(st.u!==u)wishes.forEach(k=>st[k]='');st.u=u;st.n=12}
const SORT=[['match','Anbefalt',n=>`Vi ser først på hvor godt ${n} passer det du har valgt, og så på hva uavhengige tester sier. Provisjon teller aldri.`],
  ['verdi','Mest for pengene',n=>`Kvalitet mot pris: halv pris teller like mye som to poeng bedre i test. Vi ser på den beste halvdelen og tar bort dem som koster mer enn midtprisen der. ${n[0].toUpperCase()+n.slice(1)} uten test trekkes ned.`],
  ['test','Best i test',n=>`Bare ${n} med uavhengig test, høyeste vurdering først.`],
  ['pris','Lavest pris',n=>`Billigst først. Alle passer bruken, men kvaliteten varierer.`]];
// L has p._s (match score). fold: optional, keeps one card per model.
let hasTest=true;
function sortRes(L,u,mode,fold=x=>x){const pr=p=>p.o[0][1],best=(a,b)=>b._s-a._s||pr(a)-pr(b);L=[...L].sort(best);hasTest=L.some(p=>expert(p,u));
  if(mode==='test'&&!hasTest)mode=st.srt='match'; // nothing tested for this use: fall back instead of an empty list
  if(mode==='pris')return fold(L.sort((a,b)=>pr(a)-pr(b)||b._s-a._s));
  if(mode==='test')return fold(L.filter(p=>expert(p,u)).sort((a,b)=>expert(b,u)[0]-expert(a,u)[0]||best(a,b)));
  if(mode==='verdi'){const G=fold(L),cut=G.length>6?G[Math.ceil(G.length/2)-1]._s:-1e9; // only the better half by quality can win
    G.forEach(p=>p._v=p._s-20*Math.log2(pr(p))-(expert(p,u)?0:15));
    const H=G.filter(p=>p._s>=cut),mid=H.map(pr).sort((a,b)=>a-b)[H.length>>1];return H.filter(p=>H.length<7||pr(p)<=mid).sort((a,b)=>b._v-a._v)}
  return fold(L)}
function sortBar(noun){$('srt').innerHTML='<label>Sorter:</label>'+SORT.map(([v,t])=>`<button class="chip${st.srt===v?' on':''}" data-s="${v}"${v==='test'&&!hasTest?' disabled title="Ingen uavhengige tester funnet for dette valget"':''}>${t}</button>`).join('');
  $('snote').textContent=SORT.find(x=>x[0]===st.srt)[2](noun)}
// count(key,value) = how many products are left with that choice; leave it out for choices that only change the ranking
const wishChips=(lab,arr,key,count)=>`<div><label>${lab}</label><div class="chips">${arr.map(([v,t])=>{const on=(st[key]||'')===v,n=count?count(key,v):null;return `<button class="chip${on?' on':''}" data-f="${key}" data-v="${v}"${n===0&&!on?' disabled':''}>${t}${n==null?'':`<small>${n}</small>`}</button>`}).join('')}</div></div>`;
// Prissøylene, 12 stykker: tell(maks) = antall treff opp til en makspris (0 = ingen grense), samme telling som på budsjettknappene. steg = kroner per søyle.
// Klikk på en søyle setter makspris til øvre kant (siste = ingen grense), se utseende.js.
function soyler(tell,steg){const S=[...Array(12)].map((_,i)=>tell(i<11?(i+1)*steg:0)),B=S.map((s,i)=>s-(S[i-1]||0)),mx=Math.max(1,...B),lim=st.b||1e9,k=v=>v.toLocaleString('nb-NO');return B.map((n,i)=>{const tak=i<11?(i+1)*steg:0,t=(tak?`Inntil ${k(tak)} kr`:'Uten makspris')+`: ${k(S[i])} treff`;
  return `<button type="button" class="${st.bs&&i*steg<lim?'in':''}" data-tak="${tak}" data-t="${t}" aria-label="${t}, ${n} av dem over ${k(i*steg)} kr"${S[i]?'':' disabled'}><small>${n}</small><i style="height:calc((100% - 18px)*${n?Math.max(.04,n/mx).toFixed(2):0})"></i></button>`}).join('')}
