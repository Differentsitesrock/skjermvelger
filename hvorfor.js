// Kortet på alle fem kategoriene: hvorfor vi anbefaler akkurat denne, i vanlig språk (Audun 2026-12-30).
// Alt er regler ut fra dataene våre. Mangler et tall, sies ingenting om det. Setningene påvirker aldri rekkefølgen.
// Hver side kaller kort(p, i, L, o). o = { kat, navn, tall: spesifikasjoner, dom: prisvurdering, mer: detaljene fra insights(), hale: tester m.m. }
const SITU = {
  mus: { fps: 'Spiller du mye skytespill', spill: 'Spiller du litt av hvert', mmo: 'Spiller du MMO eller MOBA', jobb: 'Skal du ha en mus til jobb', ergonomi: 'Vil du ha en ergonomisk mus', reise: 'Skal musa være med i sekken' },
  skjerm: { jobb: 'Skal du ha en skjerm til jobb', 'jobb-usbc': 'Vil du koble laptopen til med én kabel', 'jobb-mac': 'Jobber du på Mac', 'foto-video': 'Jobber du med foto eller video', 'gaming-allround': 'Spiller du litt av hvert på PC', 'gaming-4k': 'Vil du spille i 4K', konsoll: 'Spiller du på PlayStation eller Xbox', fps: 'Spiller du mye skytespill', storformat: 'Vil du ha en stor og bred skjerm' },
  tastatur: { jobb: 'Skal du ha et tastatur til jobb', ergonomi: 'Vil du ha et ergonomisk tastatur', kompakt: 'Vil du ha et lite tastatur', stille: 'Skal det være stille', spill: 'Spiller du litt av hvert', fps: 'Spiller du mye skytespill', entusiast: 'Er du over middels glad i tastatur' },
  headset: { pc: 'Spiller du på PC', ps5: 'Spiller du på PlayStation 5', xbox: 'Spiller du på Xbox', switch: 'Spiller du på Switch', jobb: 'Sitter du mye i møter', stoy: 'Trenger du ro i åpent landskap', reise: 'Skal du ha et headsett til reise og hverdag' },
  stol: { gaming: 'Skal du ha en gamingstol', kontor: 'Skal du ha en kontorstol', begge: 'Skal stolen brukes til både jobb og spill', tung: 'Trenger du en stol som tåler mye' }
};
const NOUN = { mus: 'mus', skjerm: 'skjermer', tastatur: 'tastatur', headset: 'headsett', stol: 'stoler' }, DEN = { mus: 'den', skjerm: 'den', tastatur: 'det', headset: 'det', stol: 'den' }, DENNE = { mus: 'denne', skjerm: 'denne', tastatur: 'dette', headset: 'dette', stol: 'denne' }, NYORD = { den: 'god', det: 'godt' };
const lenke = (r, t) => r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">${t}</a>` : t, tall = v => String(v).replace('.', ',');
// Grunner og innvendinger per kategori: [vekt, setning]. Høyest vekt vises først.
const REG = {
  mus(p, a, u, J, N) {
    const G = ['fps', 'spill', 'mmo'].includes(u), w = a.weight_g >= 30 && a.weight_g <= 250 ? Math.round(a.weight_g) : 0;
    if (p.rv.some(r => (r.pros || []).some(t => /adjustable actuation/i.test(t)))) J(95, 'Klikkene er det spesielle. Du bestemmer selv hvor lite du må trykke før den reagerer.');
    if (G && w && u !== 'mmo') { if (w <= 50) J(88, `Den veier bare ${w} gram, så du merker den knapt i hånden.`); else if (w <= 65) J(u === 'fps' ? 80 : 62, `Den er lett (${w} gram)${a.wireless ? ' og trådløs, så ingenting holder igjen når du flytter raskt' : ', så den er rask å flytte'}.`); else if (w <= 80) J(50, `Den er ganske lett (${w} gram), så den er grei å flytte raskt.`); }
    if (G && a.wireless && !(w && w <= 65 && w > 50 && u !== 'mmo')) J(48, 'Den er trådløs, så ingen kabel drar i musa.');
    if (u === 'fps' && a.polling_hz >= 4000) J(58, 'Pekeren følger hånden tett, fordi musa melder fra om bevegelsene svært ofte.');
    if (u === 'mmo' && a.buttons >= 10) J(90, `Den har ${a.buttons} knapper, så du når det meste uten å slippe musa.`);
    if (a.shape === 'vertikal') J(92, 'Du holder den som når du håndhilser, så underarmen slipper å vri seg.');
    if (a.shape === 'styrekule') J(92, 'Du ruller en kule med fingrene i stedet for å flytte armen.');
    if (a.silent && !G) J(82, 'Klikkene er stille, så du forstyrrer ingen rundt deg.');
    if (a.bluetooth && a.dongle && !G) J(70, 'Den kobles til både med Bluetooth og USB-mottaker, så du kan bytte mellom laptop og stasjonær.');
    else if (a.bluetooth && !G) J(68, 'Den kobles rett til laptopen med Bluetooth, uten noe i USB-porten.');
    else if (a.wireless && !G) J(40, 'Den er trådløs, så du får ryddigere pult.');
    if (a.freescroll && !G) J(66, 'Rullehjulet kan spinne fritt, så lange dokumenter går fort.');
    if (u === 'reise' && a.length_mm && a.length_mm <= 112) J(72, 'Den er liten nok til å ligge i sekken.');
    if (st.h && p._fit?.includes('hånd')) J(76, 'Størrelsen passer trolig hånden din.');
    if (!G && a.shape === 'høyrehånds-ergonomisk') J(45, 'Den er formet etter høyre hånd, så den ligger godt.');
    if (G && w >= 100) N(80, `Den er tung for raske spill (${w} gram).`);
    if (u === 'reise' && !a.bluetooth) N(70, 'Den mangler Bluetooth, så du trenger en ledig USB-port.');
    if (u === 'fps' && !a.wireless) N(60, 'Den har kabel.');
    if (a.shape === 'høyrehånds-ergonomisk') N(55, 'Den passer bare for høyre hånd.');
    if (a.shape === 'vertikal') N(50, 'Det tar et par dager å bli vant til den.');
    if (a.rechargeable === 0) N(45, 'Den går på vanlige batterier, ikke oppladbart.');
  },
  skjerm(p, a, u, J, N) {
    const G = ['fps', 'gaming-allround', 'gaming-4k', 'konsoll', 'storformat'].includes(u), ol = /OLED/i.test(a.panel || ''), wide = a.res_w / a.res_h > 2;
    if (!G && a.ppi >= 135) J(80, 'Teksten er svært skarp og behagelig å lese hele dagen.'); else if (!G && a.ppi >= 100) J(60, 'Teksten er skarp nok til å lese på hele dagen.');
    if (!G && a.usbc_pd_w >= 60) J(u === 'jobb-usbc' || u === 'jobb-mac' ? 90 : 78, 'Én kabel gir bilde og lader laptopen samtidig.');
    if (!G && a.kvm) J(70, 'Du kan bytte mellom to PC-er med samme tastatur og mus.');
    if (a.height_adj) J(G ? 20 : 58, a.pivot ? 'Du kan heve, senke og snu den på høykant.' : 'Du kan heve og senke den, så du sitter godt.');
    if (u === 'foto-video' && /IPS/i.test(a.panel || '')) J(62, 'Fargene holder seg like selv om du ser litt fra siden.');
    if (G && ol) J(90, 'OLED gir helt svart og nesten ingen uskarphet når noe beveger seg.');
    if (u === 'konsoll') { if (a.hz >= 120) J(80, 'Den klarer 120 Hz, som er det raskeste konsollene gir.'); if (a.res_w === 3840) J(70, 'Den viser spillene i full 4K.'); }
    else if (G) { if (a.hz >= 360) J(84, `${a.hz} Hz gjør det lettere å følge raske bevegelser.`); else if (a.hz >= 144) J(u === 'fps' ? 76 : 64, `${a.hz} Hz gir jevne bevegelser i spill.`); if (a.res_w === 3840 && u !== 'fps') J(66, '4K gir et svært skarpt bilde.'); else if (a.res_w === 2560 && u !== 'fps') J(44, 'Oppløsningen er en god mellomting: skarp, uten at PC-en må jobbe for hardt.'); }
    if (wide) J(u === 'storformat' ? 86 : 55, 'Den er så bred at du får to vinduer side om side.'); else if (a.size_in >= 40) J(75, `Flaten er stor: ${Math.round(a.size_in)} tommer.`);
    if (p._slow) N(95, 'PC-en din kan slite med å utnytte den i nye spill.');
    if (ol && !G) N(75, 'OLED kan få merker etter vinduer som står stille hele dagen. Sjekk hva garantien dekker.');
    if (a.height_adj === 0 && !G) N(45, 'Vi har ikke fått bekreftet at stativet kan heves. Sjekk hos butikken.');
    if (G && a.hz && a.hz <= 75) N(85, `Den har bare ${a.hz} Hz, som er lite til raske spill.`);
    if (/VA/.test(a.panel || '') && G) N(50, 'Raske bevegelser kan bli litt utydelige i mørke scener.');
    if (a.brightness && a.brightness < 250) N(55, 'Den kan bli litt mørk i et lyst rom.');
  },
  tastatur(p, a, u, J, N) {
    const G = ['spill', 'fps'].includes(u), num = ['full', '96'].includes(String(a.size));
    if (a.adjustable) J(G ? 95 : 40, 'Du velger selv hvor langt ned en tast skal trykkes før den reagerer.');
    if (a.silent) J(u === 'stille' ? 92 : 60, 'Bryterne er dempet, så det er stillere enn vanlige mekaniske tastatur.'); else if (a.quiet && ['jobb', 'stille'].includes(u)) J(72, 'Det er stille å skrive på.');
    if (a.feel === 'lineær') J(G ? 62 : 40, 'Tastene går jevnt og lett ned.'); if (a.feel === 'taktil') J(u === 'jobb' || u === 'entusiast' ? 66 : 44, 'Du kjenner et lite hakk når tasten tar, og det er godt å skrive på.'); if (a.feel === 'klikk') J(u === 'entusiast' ? 60 : 25, 'Hver tast gir et tydelig klikk du både kjenner og hører.');
    if (a.ergo) J(u === 'ergonomi' ? 90 : 40, 'Formen er laget for en mer avslappet håndstilling.');
    if (a.bluetooth && a.dongle && !G) J(64, 'Du kan bytte mellom PC, laptop og mobil.'); else if (a.bluetooth && !G) J(60, 'Det kobles til laptop og mobil med Bluetooth.');
    if (num && u === 'jobb') J(58, 'Det har talltaster, som er fint i regneark.'); if (a.size && !num && G) J(56, 'Det er uten talltaster, så du får bedre plass til musa.'); if (a.size && !num && u === 'kompakt') J(74, 'Det tar liten plass på pulten.');
    if (a.lowprofile && !G) J(u === 'kompakt' ? 70 : 50, 'Tastene er lave, omtrent som på en laptop.');
    if (a.hotswap) J(u === 'entusiast' ? 85 : 34, 'Du kan bytte til andre brytere senere, uten å lodde.');
    if (a.layout === 'nordisk') J(42, 'Det har egne taster for æ, ø og å.');
    if (a.wristrest) J(30, 'Håndleddsstøtte følger med.');
    if (a.layout && a.layout !== 'nordisk') N(95, 'Det mangler egne taster for æ, ø og å.'); if (!a.layout) N(80, 'Butikken oppgir ikke om det har æ, ø og å. Sjekk før du kjøper.');
    if (a.feel === 'klikk') N(70, 'Klikkene høres godt, også i møter.'); if (u === 'jobb' && a.size && !num) N(50, 'Det har ikke talltaster.'); if (G && a.tech === 'membran') N(60, 'Tastene er mykere og mindre presise enn på mekaniske tastatur.');
  },
  headset(p, a, u, J, N) {
    const G = ['pc', 'ps5', 'xbox', 'switch'].includes(u), K = { ps5: 'PlayStation 5', xbox: 'Xbox', switch: 'Switch' }[u], w = a.weight_g ? Math.round(a.weight_g) : 0;
    if (K && a[u] === 'trådløst') J(86, `Det virker trådløst på ${K}.`);
    if (w && w < 200) J(74, `Det er svært lett (${w} gram).`); else if (w && w <= 280) J(60, `Det er lett (${w} gram), så det er greit å ha på lenge.`);
    if (a.anc && !G) J(u === 'stoy' || u === 'reise' ? 90 : 64, 'Støydempingen tar bort mye av duren rundt deg.');
    if (a.wireless && a.battery_h >= 70) J(66, `Batteriet varer i ${Math.round(a.battery_h)} timer, så du lader sjelden.`); else if (a.wireless && a.battery_h >= 40) J(46, `Batteriet varer i ${Math.round(a.battery_h)} timer.`);
    if (a.bluetooth && a.dongle && G) J(58, 'Du kan bruke det både til spillet og med mobilen.');
    if (a.multipoint && !G) J(70, 'Det er koblet til PC og mobil samtidig, så du rekker begge.');
    if (a.teams && u === 'jobb') J(62, 'Det er laget for Teams, med egen knapp.'); if (a.office && !a.teams && u === 'jobb') J(56, 'Det er laget for møter og telefon.');
    if (a.wireless && !G) J(40, 'Det er trådløst, så du kan gå rundt mens du snakker.'); if (a.foldable && u === 'reise') J(50, 'Det kan brettes sammen i sekken.');
    if (K && a[u] === 'kabel' && a.wireless) N(90, `På ${K} må du bruke kabel.`);
    if (a.open) N(66, 'Andre i rommet hører lyden.'); if (a.mono) N(60, 'Det har bare én ørekopp, så det er lite egnet til musikk.'); if (w >= 350) N(64, `Det er tungt på hodet (${w} gram).`); if (a.xbox === 'nei' && G && u !== 'xbox') N(40, 'Det virker ikke med Xbox.');
  },
  stol(p, a, u, J, N) {
    const r = range(p), h = +st.h, said = /^(verifisert|llm)/.test(((p.s || {}).fits || [])[0]), inne = h && r && h >= r[0] && h <= r[1];
    if (inne) J(92, said ? 'Produsenten sier at den passer høyden din.' : 'Setehøyden passer trolig høyden din.');
    if (a.lumbar) J(74, 'Den støtter korsryggen.'); if (a.arm_d >= 4) J(70, 'Armlenene kan flyttes i alle retninger, så albuene hviler godt.'); else if (a.arms) J(44, 'Armlenene kan justeres.');
    if (a.material === 'mesh') J(66, 'Ryggen puster, så du blir ikke så varm.'); if (a.max_kg >= 150) J(56, `Den er solid og tåler ${Math.round(a.max_kg)} kilo.`);
    if (a.headrest) J(42, 'Den har nakkestøtte.'); if (a.recline) J(u === 'gaming' ? 50 : 38, 'Du kan legge ryggen bakover når du vil slappe av.'); if (a.footrest) J(40, 'Den har fotstøtte.');
    if (h && r && !inne) N(85, h < r[0] ? 'Setet kan bli for høyt for deg.' : 'Setet kan bli for lavt for deg.'); if (h && !r) N(70, 'Produsenten oppgir ikke setehøyden. Prøv den før du kjøper.'); if (st.w && !a.max_kg) N(68, 'Maks vekt er ikke oppgitt. Sjekk hos butikken.');
    if (['kunstskinn', 'skinn'].includes(a.material)) N(40, 'Trekket puster dårligere enn stoff, så den kan bli varm.');
  }
};
// RTINGS skriver på engelsk: bare tydelige utsagn oversettes, og de står alltid med lenke. [mønster, setning, vekt]
const RT_PRO = { mus: [[/(remarkabl|exceptional|outstanding|extreme|incredibl|excellent|great|very (low|good)).*click latency/i, 'Klikkene registreres svært raskt', 64], [/build quality|very well-built/i, 'Den er solid bygget', 46]], tastatur: [[/(excellent|great|impressive|good) build quality|very well-built/i, 'Det er solid bygget', 46], [/(remarkabl|outstanding).*latency/i, 'Tastetrykkene registreres svært raskt', 60], [/great typing/i, 'Det er svært godt å skrive på', 62]],
  headset: [[/(very good|excellent|superb|great|outstanding).*mic/i, 'Mikrofonen er svært god', 72], [/comfortable/i, 'Det sitter behagelig', 56], [/(outstanding|exceptional) noise (isolation|cancel)/i, 'Det stenger ute svært mye støy', 78]] };
const SPILL = ['fps', 'spill', 'mmo', 'pc', 'ps5', 'xbox', 'switch'];
const RT_CON = { mus: [[/loud clicks/i, 'Klikkene er høye', 60], [/only suitable for larger/i, 'Den passer bare for store hender', 62], [/feet don.t feel as fast/i, 'Den glir litt tregere enn de beste konkurrentene', 40, 1]], tastatur: [[/latency is too high/i, 'Det er for tregt til konkurransespill', 66, 1], [/loud typing/i, 'Det bråker en del', 58]], headset: [[/no microphone compat.*analog/i, 'Mikrofonen virker ikke med vanlig lydkabel', 44], [/fall off|unstable|not the most stable|not very stable/i, 'Det sitter litt løst når du beveger deg', 50], [/(poor|bad|disappointing|sub-par).*isolation/i, 'Det stenger ute lite støy', 36]] };
function hvorfor(p, u, L, kat) {
  const Ja = [], Nei = [], J = (w, t) => Ja.push([w, t]), N = (w, t) => Nei.push([w, t]), e = expert(p, u), Den = DEN[kat][0].toUpperCase() + DEN[kat].slice(1);
  REG[kat](p, p.a, u, J, N);
  const tek = p.rv.find(r => r.src === 'tek' && r.score), rt = p.rv.find(r => r.src === 'rtings' && r.url), T = L._alle || L, S = T.map(q => (q.rv.find(r => r.src === 'tek') || {}).score || 0), E = T.map(q => (expert(q, u) || [0])[0]);
  if (tek && e) { if (tek.score >= 8) { const topp = E.filter(Boolean).length >= 5 && tek.score >= Math.max(...S, ...E); J(topp ? 86 : 68, `${lenke(tek, 'Tek.no')} ga ${DEN[kat]} ${tall(tek.score)} av 10.${topp ? ` Ingen andre ${NOUN[kat]} her har fått høyere.` : ''}`); } else if (tek.score < 7) N(82, `${lenke(tek, 'Tek.no')} ga ${DEN[kat]} bare ${tall(tek.score)} av 10.`); }
  else if (rt && e && e[0] >= 9) J(67, `${lenke(rt, 'RTINGS')} vurderer ${DEN[kat]} som svært ${NYORD[DEN[kat]]} til dette.`); else if (rt && e && e[0] < 6) N(78, `${lenke(rt, 'RTINGS')} er lite begeistret for ${DEN[kat]} til dette.`);
  if (rt) { for (const [re, t, w] of RT_PRO[kat] || []) if ((rt.pros || []).some(x => re.test(x) && !/\b(not|no|lacks?|poor)\b/i.test(x))) J(w, `${t}, ifølge ${lenke(rt, 'RTINGS')}.`); for (const [re, t, w, bareSpill] of RT_CON[kat] || []) if ((!bareSpill || SPILL.includes(u)) && (rt.cons || []).some(x => re.test(x))) N(w, `${t}, ifølge ${lenke(rt, 'RTINGS')}.`); }
  const yt = p.rv.find(r => r.src === 'youtube'); if (yt) J(36, `Se ${lenke(yt, 'videoen fra ' + esc(yt.ch))}.`);
  const sort = A => A.sort((a, b) => b[0] - a[0]).map(x => x[1]);
  // Kortene skal ikke gjenta hverandre: en grunn som nettopp er brukt over, viker for noe som er særegent for denne.
  const B = L._brukt = L._brukt || {}, k = t => t.replace(/\d+|<[^>]+>/g, ''); for (const x of Ja) if (x[0] > 40) x[0] = Math.max(41, x[0] - 14 * (B[k(x[1])] || 0));
  const ja = sort(Ja); return { ja, nei: sort(Nei), e, Den, brukt: n => ja.slice(0, n).forEach(t => B[k(t)] = (B[k(t)] || 0) + 1) };
}
// Nr. 1: én setning som sier hva vi ville gjort. Den er forsiktigere når vi ikke har en god test.
function innledning(p, u, kat, H, enig) {
  const s = SITU[kat][u] || 'Er du usikker på hva du trenger', b = st.b ? ` til under ${Pris.kr(st.b)}` : '';
  if (H.e && H.e[0] >= 7.5) return `${s}, er det ${DENNE[kat]} vi ville kjøpt${b}.`;
  return H.e || p.rv.length ? `${s}, er ${DENNE[kat]} det beste treffet på lager${b}.` : `${s}, er ${DENNE[kat]} det beste treffet på papiret${b}. Vi har ikke funnet noen test av ${DEN[kat]}.`;
}
// Nr. 2 og nedover: hva skiller den fra førstevalget?
// «Nesten like god» krever at den billige er testet når den dyre er det
const jevn = (t, p) => !expert(t, st.u) || !!expert(p, st.u);
function rolle(p, i, L, kat) {
  if (st.srt !== 'match' || !i) return ''; const t = L[0], d = t.o[0][1] - p.o[0][1], bill = d >= Math.max(100, t.o[0][1] * .1) ? Pris.kr(d) + ' billigere' : '', w = k => k.a.weight_g || 0;
  if (i === L._val && jevn(t, p)) return `Nesten like ${NYORD[DEN[kat]]}, ${bill || 'billigere'}`; const x = [];
  if (kat === 'mus' && ['fps', 'spill'].includes(st.u) && w(p) && w(t) && w(p) <= w(t) - 4) x.push('Lettere'); if (kat === 'mus' && t.a.wireless && !p.a.wireless) x.push('Med kabel');
  if (kat === 'headset' && p.a.battery_h && t.a.battery_h && p.a.battery_h >= t.a.battery_h * 1.4) x.push('Lengre batteritid'); if (kat === 'skjerm' && p.a.size_in >= (t.a.size_in || 99) + 3) x.push('Større'); if (kat === 'tastatur' && p.a.size && t.a.size && p.a.numpad && !t.a.numpad) x.push('Med talltaster');
  const s = [...x.slice(0, 1), bill].filter(Boolean).join(', '); return s && s[0].toUpperCase() + s.slice(1);
}
const FORST = { match: 'Førstevalget vårt', verdi: 'Mest for pengene', test: 'Best i test', pris: 'Lavest pris' };
function kort(p, i, L, o) {
  const kat = o.kat, u = st.u, H = hvorfor(p, u, L, kat), forst = i === 0 && st.srt === 'match', s0 = p.o[0], navn = esc(o.navn || p.n), ut = 'target="_blank" rel="noopener sponsored"', r = rolle(p, i, L, kat), alt = forst && L._val > 0 ? L[L._val] : null;
  const tags = (i === 0 ? `<span class="tag t-best">${FORST[st.srt]}</span>` : '') + (r ? `<span class="tag t-val">${r}</span>` : '') + (Pris.bra(p.pd) ? `<span class="tag t-deal">${p.pd.k}</span>` : '');
  const men = [...H.nei.slice(0, 1), ...(alt ? [`${esc(o.navnAv ? o.navnAv(alt) : alt.n)} ${jevn(p, alt) ? 'er nesten like ' + NYORD[DEN[kat]] : 'passer nesten like godt på papiret, men er ikke testet,'} og koster ${Pris.kr(s0[1] - alt.o[0][1])} mindre.`] : [])].join(' '), lik = p.o.slice(1).filter(x => x[1] === s0[1]);
  const n = forst ? 3 : 2; H.brukt(n);
  return `<div class="card"><div class="main">${p.img ? `<a class="til-vare" href="${esc(s0[2])}" ${ut} tabindex="-1" aria-hidden="true"><img class="pic" src="${esc(p.img)}" alt="" loading="lazy" referrerpolicy="no-referrer"></a>` : '<div class="noimg"></div>'}<div>${tags}<h3><a class="til-vare" href="${esc(s0[2])}" ${ut}>${navn}</a></h3>
  ${forst ? `<p class="hv-led">${innledning(p, u, kat, H)}</p>` : ''}${H.ja.length ? `<ul class="hv">${H.ja.slice(0, n).map(t => `<li>${t}</li>`).join('')}</ul>` : ''}${men ? `<p class="men"><b>Men:</b> ${men}</p>` : ''}
  <details class="mer"><summary>Alle detaljer og tester</summary><div class="specs">${o.tall}</div>${o.dom || ''}<div class="ins">${o.mer.good.length ? `<h4>Det som er bra</h4><ul class="why">${o.mer.good.map(t => `<li>${t}</li>`).join('')}</ul>` : ''}${o.mer.know.length ? `<h4>Verdt å vite</h4><ul class="why know">${o.mer.know.map(t => `<li>${t}</li>`).join('')}</ul>` : ''}</div>${o.hale || ''}</details></div></div>
  <div class="price"><div class="prisrad"><div class="big">${Pris.prisknapp(p.id, s0[1])}</div>${Pris.bjelle(p.id, o.navn || p.n)}</div><div class="shop">${lik.length ? `Samme pris hos ${lik.map(x => `<a href="${esc(x[2])}" ${ut}>${esc(x[0])}</a>`).join(' og ')}` : p.o.length > 1 ? `Billigst av ${p.o.length} butikker` : `På lager hos ${esc(s0[0])}`}</div>
  <div class="src">Sjekket ${when(p.od, p.ot || '')}</div>${Pris.dom(p.pd && { ...p.pd, h: 0 })}${o.pris || ''}
  <a class="btn" href="${esc(s0[2])}" ${ut}>Til ${esc(s0[0])}</a></div></div>`;
}
