// Bevegelse og bakgrunnstegning på velgersidene. Rører aldri rekkefølge, tall eller filtre.
{
const ro=matchMedia('(prefers-reduced-motion:reduce)').matches,ease='cubic-bezier(.2,.8,.2,1)';
// Tegningene får lengde 1, så streken kan tegnes opp uansett form
const gUC=renderUC;let sist;
window.renderUC=function(){gUC();for(const e of document.querySelectorAll('.tile b'))e.innerHTML=e.innerHTML.replace('e-sport','<span style="white-space:nowrap">e-sport</span>');for(const e of document.querySelectorAll('.tile .art :is(path,rect,circle)'))e.setAttribute('pathLength',1);
  const paa=document.querySelector('.tile.on');if(paa&&paa.dataset.u===sist)paa.querySelectorAll('.art *').forEach(e=>e.style.animation='none');sist=paa&&paa.dataset.u};
// Søylene og antallet glir til ny verdi
const bud=window.renderBud?'renderBud':'renderUC',gB=window[bud];let forN=null;
window[bud]=function(){const h=[...document.querySelectorAll('#hist i')].map(e=>e.style.height);gB();if(ro)return;
  document.querySelectorAll('#hist i').forEach((e,i)=>{const fra=h[i]||'0%';if(fra!==e.style.height)e.animate([{height:fra},{height:e.style.height}],{duration:450,delay:i*15,fill:'backwards',easing:ease})});
  const b=document.querySelector('#cnt b');if(!b)return;const til=+b.textContent.replace(/\D/g,''),fra=forN??0;forN=til;if(fra===til)return;const t0=performance.now();
  const steg=t=>{if(!b.isConnected)return;const k=Math.min(1,(t-t0)/450);b.textContent=Math.round(fra+(til-fra)*(1-(1-k)**3)).toLocaleString('nb-NO');if(k<1)requestAnimationFrame(steg)};requestAnimationFrame(steg)};
// Søylene setter makspris. Trykk på den samme en gang til, så er grensen borte. Siden hopper ikke, så det går an å prøve seg fram.
const hist=document.getElementById('hist'),histt=document.getElementById('histt'),fast=histt.textContent,vis=e=>{const b=e.target.closest?.('button');histt.textContent=b?b.dataset.t:fast};
hist.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const v=+b.dataset.tak,i=[...hist.children].indexOf(b);if(st.bs&&st.b===v){st.b=0;st.bs=0}else{st.b=v;st.bs=1}
  window[bud]();if(st.u){renderRes();hash()}hist.children[i].focus({preventScroll:true})});
for(const n of ['pointerover','focusin'])hist.addEventListener(n,vis);for(const n of ['pointerleave','focusout'])hist.addEventListener(n,()=>histt.textContent=fast);
// Kortene flytter seg til ny plass, nye glir inn
const kort=()=>[...document.querySelectorAll('#list .card')],id=c=>c.querySelector('[data-pris]')?.dataset.pris;
const gR=renderRes;
window.renderRes=function(){const L=document.getElementById('list'),o=()=>L.getBoundingClientRect(),F=new Map(),a=o();for(const c of kort()){const r=c.getBoundingClientRect();F.set(id(c),[r.left-a.left,r.top-a.top])}
  gR();const K=kort();if(K[0])K[0].classList.add('nr1');
  const fig=document.querySelector('.catA a.on svg,.hus a.on svg');for(const n of document.querySelectorAll('.list .noimg'))if(fig&&!n.firstChild)n.append(fig.cloneNode(true));
  document.getElementById('snote').hidden=st.srt==='match';if(ro)return;const b=o();
  K.forEach((c,i)=>{const r=c.getBoundingClientRect(),f=F.get(id(c));
    if(f){const x=f[0]-(r.left-b.left),y=f[1]-(r.top-b.top);if(x||y)c.animate([{transform:`translate(${x}px,${y}px)`},{transform:'none'}],{duration:520,easing:ease})}
    else c.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:420,delay:Math.min(i%12,8)*45,fill:'backwards',easing:ease})})};
// Listen under følger med med en gang bruken velges, også før prisen er valgt (siden gjør det ellers først etter prisvalg)
document.addEventListener('click',e=>{if(!st.bs&&st.u&&e.target.closest('.hero button[data-u],.hero .body button'))renderRes()});
// Tegningen bak resultatene, én per kategori (viewBox 200). d = tynnere detaljstrek.
const FIG={
headset:`<path d="M34 104V92a66 66 0 01132 0v12"/><path d="M46 100v-9a54 54 0 01108 0v9"/>
<path class="d" d="M62 62a50 50 0 0176 0M66 68a44 44 0 0168 0M74 55l3 5M87 48l2 6M100 45.5v6M113 48l-2 6M126 55l-3 5"/>
<path d="M34 98h12v18H34zM154 98h12v18h-12z"/><path class="d" d="M37 103h6M37 107h6M37 111h6M157 103h6M157 107h6M157 111h6"/>
<path d="M28 114h16q6 0 6 6v38q0 6-6 6H32q-14 0-14-14v-22q0-14 10-14z"/><path d="M172 114h-16q-6 0-6 6v38q0 6 6 6h12q14 0 14-14v-22q0-14-10-14z"/>
<path d="M50 118q13 2 13 21t-13 21M150 118q-13 2-13 21t13 21"/><path class="d" d="M54 124q4 5 4 15t-4 15M146 124q-4 5-4 15t4 15"/>
<circle class="d" cx="33" cy="139" r="10"/><circle class="d" cx="33" cy="139" r="5"/><circle class="d" cx="167" cy="139" r="10"/><path class="d" d="M163 139l3 3 5-6"/>
<path class="d" d="M24 120h14M176 158h-14M22 152h3M22 147h3"/>
<path d="M40 164q3 21 34 21h10"/><rect x="84" y="178" width="26" height="13" rx="6.5"/><path class="d" d="M90 181v7M95 180v9M100 180v9M105 181v7"/>
<path class="d" d="M8 126q-6 13 0 26M192 126q6 13 0 26"/>`,
skjerm:`<rect x="14" y="24" width="172" height="106" rx="7"/><rect class="d" x="20" y="30" width="160" height="90" rx="2"/><path class="d" d="M94 125h12"/><circle class="d" cx="178" cy="125" r="1.5"/>
<path d="M90 130l-3 34M110 130l3 34M58 168q42-9 84 0v4H58z"/><circle class="d" cx="100" cy="148" r="4"/>
<path class="d" d="M20 108l34-34 22 22 34-42 40 46 12-12 18 18"/><circle class="d" cx="50" cy="52" r="9"/><path class="d" d="M130 42h38M130 49h26M130 56h32"/>`,
mus:`<path d="M52 82c0-42 18-64 48-64s48 22 48 64v34c0 42-18 66-48 66s-48-24-48-66z"/><path d="M52 88q48 18 96 0M100 18v18M100 66v29"/><rect x="92" y="36" width="16" height="30" rx="8"/><path class="d" d="M95 43h10M95 48h10M95 53h10M95 58h10"/>
<rect class="d" x="96" y="74" width="8" height="12" rx="4"/><path d="M52 96q-6 2-6 10v6q0 5 6 6M52 122q-6 2-6 9v5q0 5 7 6"/><path class="d" d="M62 78q0-32 18-46M138 78q0-32-18-46M66 126q4 34 34 40M134 126q-4 34-34 40"/><circle class="d" cx="100" cy="138" r="11"/><path class="d" d="M95 138l4 4 7-8"/>`,
tastatur:`<rect x="6" y="48" width="188" height="100" rx="9"/><rect class="d" x="12" y="54" width="176" height="88" rx="5"/>${[0,1,2,3].map(r=>Array.from({length:11},(_,k)=>`<rect class="d" x="${17+k*15.2}" y="${59+r*16}" width="12.5" height="12.5" rx="2.5"/>`).join('')).join('')}
<rect class="d" x="17" y="123" width="20" height="13" rx="2.5"/><rect class="d" x="40" y="123" width="20" height="13" rx="2.5"/><rect x="63" y="123" width="74" height="13" rx="2.5"/><rect class="d" x="140" y="123" width="19" height="13" rx="2.5"/><rect class="d" x="162" y="123" width="19.5" height="13" rx="2.5"/><path d="M100 48q0-18 18-18h30q12 0 12-14"/>`,
stol:`<path d="M66 18q34-10 68 0l8 66q-42 12-84 0z"/><path class="d" d="M76 26q24-6 48 0l6 50q-30 7-60 0z"/><path class="d" d="M80 32h40M79 40h42M78 48h44M77 56h46"/><rect x="78" y="62" width="44" height="13" rx="6"/>
<path d="M48 106q52-12 104 0 6 16-6 20-46 8-92 0-12-4-6-20z"/><path class="d" d="M56 112q44-8 88 0"/><path d="M58 84l-20 4M142 84l20 4M28 82h22v7H28zM150 82h22v7h-22zM39 89v24l12 4M161 89v24l-12 4"/>
<path d="M94 129v24h12v-24M94 153l-46 18M106 153l46 18M100 153v24M97 153l-24 26M103 153l24 26"/><path class="d" d="M97 135h6M97 140h6M97 145h6"/><circle cx="46" cy="176" r="6"/><circle cx="154" cy="176" r="6"/><circle cx="100" cy="183" r="6"/><circle cx="71" cy="185" r="6"/><circle cx="129" cy="185" r="6"/>`};
FIG.robotstovsuger=`<circle cx="100" cy="100" r="84"/><circle class="d" cx="100" cy="100" r="77"/><circle cx="100" cy="82" r="21"/><circle class="d" cx="100" cy="82" r="14"/><path d="M28 62q72-34 144 0"/><path class="d" d="M62 128h76M56 138h88"/><rect x="78" y="150" width="44" height="14" rx="7"/><path d="M34 40L14 26M34 40L18 48M34 40l-4-22"/>`;
const KAT=location.pathname.match(/robotstovsuger|mus|tastatur|headset|stol/)?.[0]||'skjerm';
const res=document.getElementById('res');res.insertAdjacentHTML('afterbegin',`<svg class="bgfig" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${FIG[KAT]}</svg>`);
// På mobil ligger de valgfrie ønskene bak én knapp
const w=document.getElementById('hflt');w.classList.add('lukket');w.insertAdjacentHTML('beforebegin','<button type="button" class="flere" aria-expanded="false" aria-controls="hflt"><b>Flere ønsker <span>(valgfritt)</span></b><i aria-hidden="true">+</i></button>');
const f=document.querySelector('.flere');f.addEventListener('click',()=>f.setAttribute('aria-expanded',!w.classList.toggle('lukket')));
// Kom dataene før dette skriptet, er siden alt tegnet: tegn den på nytt, men behold overskriften
if(D){const T=['rh','rs'].map(i=>[i,document.getElementById(i).textContent]);renderUC();if(st.u){renderRes();for(const [i,t] of T)document.getElementById(i).textContent=t}}
}
