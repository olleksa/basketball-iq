/* Basketball IQ — game logic. Data: js/data.js, texts: js/i18n/*.js */
(() => {
const B = window.BBIQ;
const $ = s => document.querySelector(s);
const app = $('#app');

/* ---------- state ---------- */
const KEY = 'bbiq.v1';
const fresh = () => ({xp:0, streak:0, last:'', tokens:1, done:{}, wrong:{}, box:{}, due:{},
  sk:{atk:0,def:0,pass:0,vis:0,head:0}, badges:{}, spots:{}, color:'#1f5bd6', num:7, lang:'', onb:0});
let st = fresh();
try { const r = localStorage.getItem(KEY); if (r) st = Object.assign(fresh(), JSON.parse(r)); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
if (!B.LANGS.includes(st.lang)) {
  const n = (navigator.language || '').slice(0, 2).toLowerCase();
  st.lang = B.LANGS.includes(n) ? n : 'ru';
}

/* ---------- helpers ---------- */
const L = () => B.I18N[st.lang];
const fmt = (s, v = {}) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '');
const ui = (k, v) => fmt(L().ui[k], v);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0'); };
const dayN = s => { const [a,b,c] = s.split('-').map(Number); return Math.round(new Date(a, b-1, c) / 864e5); };
const todayN = () => dayN(today());
const gap = () => st.last ? todayN() - dayN(st.last) : 99;
const liveStreak = () => { const g = gap(); return g <= 1 || (g === 2 && st.tokens > 0) ? st.streak : 0; };
const lvlOf = xp => { let i = 0; B.LEVELS.forEach((t, j) => { if (xp >= t) i = j; }); return i; };
const level = () => lvlOf(st.xp) + 1;
const maxDiff = () => level() >= B.UNLOCK.diff3 ? 3 : level() >= B.UNLOCK.diff2 ? 2 : 1;
const shuffle = a => { a = a.slice(); for (let i = a.length-1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2600); }
function badge(id) { if (!st.badges[id]) { st.badges[id] = 1; toast(ui('badgeGot', {n: L().badges[id][0]})); } }
const cardOpen = c => c[2].sc ? !!st.done[c[2].sc] : level() >= c[2].lvl;

/* ---------- header ---------- */
function header() {
  document.documentElement.lang = st.lang;
  document.title = ui('title');
  $('#title').textContent = ui('title');
  const l = lvlOf(st.xp), cur = B.LEVELS[l], nx = B.LEVELS[l+1];
  $('#lvlChip').textContent = ui('lvl') + ' ' + (l+1) + ' · ' + st.xp + ' XP';
  $('#streakChip').title = ui('streak');
  $('#streakChip').innerHTML = '<svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true"><path d="M7 0C8 4 13 6 13 10.5A6 6 0 0 1 1 10.5C1 8 3 6.5 4 5c.4 2 1.4 3 2.4 3C6 5 6 2.5 7 0z" fill="var(--ball)"/></svg> ' + liveStreak();
  $('#xpbar').setAttribute('aria-label', ui('xpAria'));
  $('#xpFill').style.width = (nx ? Math.min(100, (st.xp-cur)/(nx-cur)*100) : 100) + '%';
  $('#langs').innerHTML = B.LANGS.map(k => `<button data-l="${k}" class="${k===st.lang?'on':''}" aria-label="${B.I18N[k].name}" title="${B.I18N[k].name}">${k.toUpperCase()}</button>`).join('');
  $('#langs').querySelectorAll('button').forEach(b => b.onclick = () => { st.lang = b.dataset.l; save(); rerender(); });
}
let view = home;
function rerender() { header(); if (R && view === question) { R.redraw = true; question(); } else view(); }

function addXP(n) {
  const before = lvlOf(st.xp), d0 = maxDiff();
  st.xp += n;
  const after = lvlOf(st.xp);
  if (after > before) {
    setTimeout(() => toast(ui('newLevel', {n: L().lv[after]})), 500);
    if (maxDiff() > d0) setTimeout(() => toast(ui('newDiff')), 3200);
    if (after + 1 >= 10) badge('lvl10');
    if (after + 1 >= 20) badge('lvl20');
  }
}

/* ---------- court ---------- */
function court(sc, extra = '') {
  const pl = (p, us) => {
    const [x, y, n = '', f = ''] = p, you = f.includes('y'), ball = f.includes('b');
    let g = '';
    if (you) g += `<circle cx="${x}" cy="${y}" r="23" fill="none" stroke="var(--gold)" stroke-width="5"/><rect x="${x-26}" y="${y-48}" width="52" height="20" rx="6" fill="#111"/><text x="${x}" y="${y-33}" text-anchor="middle" font-size="13" fill="#ffcf4a" font-family="Russo One,sans-serif">${esc(ui('you'))}</text>`;
    g += `<circle cx="${x}" cy="${y+3}" r="16" fill="rgba(0,0,0,.25)"/><circle cx="${x}" cy="${y}" r="16" fill="${you ? st.color : (us ? 'var(--us)' : 'var(--them)')}" stroke="#fff" stroke-width="2"/>`;
    if (n) g += `<text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" fill="#fff" font-family="Russo One,sans-serif">${n}</text>`;
    if (ball) g += `<circle cx="${x+15}" cy="${y-14}" r="8" fill="var(--ball)" stroke="#5a2400" stroke-width="1.5"/><path d="M${x+7} ${y-14}h16M${x+15} ${y-22}v16" stroke="#5a2400" stroke-width="1"/>`;
    return g;
  };
  const ar = (sc.a || []).map(([a,b,c,d,k]) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${k==='p'?'#fff':'#1d1712'}" stroke-width="3" stroke-dasharray="${k==='p'?'2 7':'9 7'}" stroke-linecap="round" marker-end="url(#ah${k})"/>`).join('');
  return `<svg class="court" viewBox="0 0 500 400" role="img" aria-label="${esc(ui('court'))}">
  <defs><linearGradient id="wood" x1="0" x2="1"><stop offset="0" stop-color="#e4b373"/><stop offset=".5" stop-color="#dca563"/><stop offset="1" stop-color="#e8bb7e"/></linearGradient>
  <pattern id="pl" width="500" height="22" patternUnits="userSpaceOnUse"><rect width="500" height="22" fill="url(#wood)"/><path d="M0 21.5H500" stroke="#c48a4a" stroke-opacity=".35"/></pattern>
  <marker id="ahm" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#1d1712"/></marker>
  <marker id="ahp" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#fff"/></marker></defs>
  <rect width="500" height="400" fill="url(#pl)"/>
  <rect x="190" y="0" width="120" height="190" fill="var(--key)" opacity=".92"/>
  <g fill="none" stroke="#fff" stroke-width="3"><rect x="2" y="2" width="496" height="420"/><rect x="190" y="0" width="120" height="190"/>
  <path d="M190 190A60 60 0 0 0 310 190"/><path d="M190 190A60 60 0 0 1 310 190" stroke-dasharray="8 8"/>
  <path d="M45 0V86A210 210 0 0 0 455 86V0"/><path d="M190 400A60 60 0 0 1 310 400"/><path d="M226 40A24 24 0 0 0 274 40"/></g>
  <line x1="220" y1="22" x2="280" y2="22" stroke="#fff" stroke-width="5"/><circle cx="250" cy="40" r="11" fill="none" stroke="var(--ball)" stroke-width="4"/>
  ${ar}${(sc.t || []).map(p => pl(p, false)).join('')}${(sc.u || []).map(p => pl(p, true)).join('')}${extra}</svg>`;
}

/* ---------- onboarding ---------- */
let onbStep = 0;
function onboarding() {
  view = onboarding; header();
  const [t, x] = L().ui.onb[onbStep], last = onbStep === L().ui.onb.length - 1;
  const demo = onbStep === 1 ? court({u:[[180,230,'2','yb'],[330,200,'3']], t:[[200,190],[320,165]]}) : '';
  app.innerHTML = `<div class="card onb">
    ${onbStep === 0 ? `<div class="mut">${esc(ui('lang'))}</div>` : ''}
    <h2>${esc(t)}</h2><p style="font-size:17px">${esc(x)}</p>${demo}
    <button class="big" id="go">${esc(last ? ui('onbGo') : ui('onbNext'))}</button>
    <div class="dots">${L().ui.onb.map((_, i) => `<i class="${i===onbStep?'on':''}"></i>`).join('')}</div></div>`;
  $('#go').onclick = () => { if (last) { st.onb = 1; save(); home(); } else { onbStep++; onboarding(); } };
}

/* ---------- home ---------- */
function home() {
  view = home; R = null; header();
  const l = lvlOf(st.xp), done = gap() === 0;
  const solved = B.SCENARIOS.filter(s => st.done[s.id]).length;
  const bossLocked = level() < B.UNLOCK.boss;
  app.innerHTML = `<div class="card hero">
    <svg viewBox="0 0 96 96" width="96" height="96" aria-hidden="true"><path d="M30 8h36l22 14-8 18-10-5v53H26V35l-10 5-8-18z" fill="${st.color}" stroke="#111" stroke-width="2"/><path d="M38 8a10 9 0 0 0 20 0" fill="none" stroke="#fff" stroke-width="3"/><text x="48" y="70" text-anchor="middle" font-size="30" fill="#fff" font-family="Russo One,sans-serif">${st.num}</text></svg>
    <div><div class="mut">${esc(ui('yourLevel'))} · ${l+1}/20</div><h2>${esc(L().lv[l])}</h2>
    <div class="mut">${B.LEVELS[l+1] ? esc(ui('toNext', {n: L().lv[l+1], x: B.LEVELS[l+1]-st.xp})) : esc(ui('maxLvl'))} · ${esc(ui('solved', {a: solved, b: B.SCENARIOS.length}))}</div></div></div>
  <div class="modes">
    <button class="mode main" data-go="daily"><b>${esc(done ? ui('dailyDone') : ui('daily'))}</b><span>${esc(done ? ui('dailyDoneSub', {n: liveStreak()}) : ui('dailySub'))}</span></button>
    <button class="mode" data-go="freeze"><b>${esc(ui('freeze'))}</b><span>${esc(ui('freezeSub'))}</span></button>
    <button class="mode" data-go="spot"><b>${esc(ui('spot'))}</b><span>${esc(ui('spotSub'))}</span></button>
    <button class="mode boss" data-go="boss" ${bossLocked ? 'disabled' : ''}><b>${esc(ui('boss'))}</b><span>${esc(bossLocked ? ui('lockedAt', {n: B.UNLOCK.boss}) : ui('bossSub'))}</span></button>
    <button class="mode" data-go="cards"><b>${esc(ui('cards'))}</b><span>${esc(ui('cardsSub', {a: B.CARDS.filter(cardOpen).length, b: B.CARDS.length}))}</span></button>
    <button class="mode" data-go="me"><b>${esc(ui('me'))}</b><span>${esc(ui('meSub'))}</span></button>
  </div>`;
  app.querySelectorAll('[data-go]').forEach(b => b.onclick = () => {
    const g = b.dataset.go;
    if (g === 'cards') return cardsView();
    if (g === 'me') return meView();
    start(g);
  });
}

/* ---------- rounds ---------- */
let R = null;
/* Spaced repetition: wrong first, then due reviews, then new, then the rest */
function pick(n, list) {
  const now = todayN(), ok = list.filter(s => s.d <= maxDiff());
  const wrong = ok.filter(s => st.wrong[s.id]);
  const due = ok.filter(s => !st.wrong[s.id] && st.done[s.id] && (st.due[s.id] ?? 0) <= now);
  const fresh = ok.filter(s => !st.done[s.id] && !st.wrong[s.id]);
  const out = [];
  for (const s of [...shuffle(wrong), ...shuffle(due), ...shuffle(fresh), ...shuffle(ok)]) {
    if (!out.includes(s)) out.push(s);
    if (out.length === n) break;
  }
  return shuffle(out);
}
function start(mode) {
  const q = mode === 'spot' ? pick(B.SPOTS.length, B.SPOTS) : pick(mode === 'boss' ? 10 : mode === 'daily' ? 5 : 8, B.SCENARIOS);
  R = {mode, q, i:0, ok:0, xp:0, combo:0};
  question();
}
const LIMIT = 12, BONUS = 8;
function question() {
  view = question;
  if (R.i >= R.q.length) return summary();
  const sc = R.q[R.i], spot = R.mode === 'spot', T = spot ? L().pos[sc.id] : L().sc[sc.id];
  if (!R.redraw) { R.t0 = performance.now(); R.locked = false; R.ans = undefined; }
  R.redraw = false;
  const boss = R.mode === 'boss';
  app.innerHTML = `<div class="qtop">
      <div class="qrow"><button class="chip" id="quit">${esc(ui('exit'))}</button><span class="mut">${esc(ui('progress', {i: R.i+1, n: R.q.length, ok: R.ok}))}</span></div>
      <div class="tlabel"><span id="tl"></span><b id="ts"></b></div>
      <div class="timer" id="tw"><i id="tb" style="width:100%"></i></div>
    </div>
    <div id="cw">${court(sc)}</div>
    <div class="board"><span class="side">${esc(sc.s === 'd' ? ui('defense') : ui('attack'))} · ${esc(L().sk[sc.sk])}</span><span>${esc(T.b || ui('legend'))}</span></div>
    <p class="q">${esc(T.q)}</p>
    ${spot ? `<p class="mut">${esc(ui('tapHint'))}</p>` : `<div class="opts">${T.o.map((o, i) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}</div>`}
    <div id="fb"></div>`;
  $('#quit').onclick = home;
  if (spot) {
    const svg = app.querySelector('svg.court');
    svg.style.cursor = 'crosshair';
    svg.addEventListener('click', ev => {
      if (R.locked) return;
      const p = svg.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY;
      const m = p.matrixTransform(svg.getScreenCTM().inverse());
      spotAnswer(sc, m.x, m.y);
    });
  } else {
    app.querySelectorAll('.opt').forEach(b => b.onclick = () => answer(sc, +b.dataset.i));
  }
  if (R.locked) { // language switched after answering: redraw the result
    if (spot) spotAnswer(sc, R.ans[0], R.ans[1], true); else answer(sc, R.ans, true);
  }
  const tick = () => {
    const tb = document.getElementById('tb');
    if (!tb || R.locked || R.q[R.i] !== sc) return;
    const el = (performance.now() - R.t0) / 1000, total = boss ? LIMIT : BONUS, left = Math.max(0, total - el);
    tb.style.width = (left / total * 100) + '%';
    $('#tw').className = 'timer' + (boss && left < 4 ? ' warn' : '') + (!boss && left <= 0 ? ' off' : '');
    $('#tl').textContent = boss ? ui('left') : (left > 0 ? ui('bonus') : ui('noBonus'));
    $('#ts').textContent = left > 0 ? Math.ceil(left) + ' ' + ui('sec') : '';
    if (boss && el >= LIMIT) return answer(sc, -1);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  window.scrollTo(0, 0);
}
function reward(sc, good, sec, half) {
  let g = 0;
  if (good) {
    g = 10; if (sec < BONUS) g += 5;
    R.combo++; if (R.combo % 3 === 0) g += 5;
    R.ok++; st.sk[sc.sk]++; st.done[sc.id] = 1; delete st.wrong[sc.id];
    const bx = Math.min(4, (st.box[sc.id] || 0) + 1); st.box[sc.id] = bx; st.due[sc.id] = todayN() + B.BOX_DAYS[bx];
    badge('first'); if (R.combo >= 5) badge('combo5'); if (sec < 3) badge('fast');
    if (B.SCENARIOS.every(s => st.done[s.id])) badge('all');
  } else {
    R.combo = 0; g = half ? 5 : 1;
    if (!half) { st.wrong[sc.id] = 1; st.box[sc.id] = 0; st.due[sc.id] = todayN(); }
  }
  R.xp += g; addXP(g); save(); header();
  return g;
}
function feedback(good, g, text, src, label) {
  const fb = $('#fb'), lastQ = R.i + 1 >= R.q.length;
  $('#tl').textContent = ui('took'); $('#ts').textContent = R.sec.toFixed(1) + ' ' + ui('sec');
  fb.innerHTML = `<div class="card fb ${good ? '' : 'bad'}"><h2>${esc(label)}</h2><div>${esc(text)}</div>${src ? `<div class="src">${esc(L().src[src])}</div>` : ''}
    <div class="src">+${g} XP${R.combo >= 3 ? ' · ' + esc(ui('combo', {n: R.combo})) : ''}</div>
    <button class="big" id="nx">${esc(lastQ ? ui('results') : ui('next'))}</button></div>`;
  $('#nx').onclick = () => { R.i++; question(); };
}
function answer(sc, i, redraw) {
  if (R.locked && !redraw) return;
  const T = L().sc[sc.id], good = i === sc.c;
  if (!redraw) { R.locked = true; R.ans = i; R.sec = (performance.now() - R.t0) / 1000; R.g = reward(sc, good, R.sec); R.lbl = good ? Math.floor(Math.random()*4) : -1;
    try { navigator.vibrate && navigator.vibrate(good ? 30 : [60,40,60]); } catch (e) {} }
  app.querySelectorAll('.opt').forEach(b => { b.disabled = true; const k = +b.dataset.i; if (k === sc.c) b.classList.add('ok'); else if (k === i) b.classList.add('no'); });
  const lbl = good ? L().ui.good[R.lbl] : (i < 0 ? ui('timeUp') : ui('notQuite'));
  feedback(good, R.g, T.e, sc.src, lbl);
  if (!redraw) $('#fb').scrollIntoView({behavior:'smooth', block:'nearest'});
}
function spotAnswer(sc, x, y, redraw) {
  const d = Math.hypot(x - sc.x, y - sc.y), good = d <= sc.r, half = !good && d <= sc.r * 1.8;
  if (!redraw) {
    R.locked = true; R.ans = [x, y];
    if (good) st.spots[sc.id] = 1;
    if (B.SPOTS.every(p => st.spots[p.id])) badge('spot');
    R.sec = (performance.now() - R.t0) / 1000; R.g = reward(sc, good, R.sec, half);
    delete st.done[sc.id]; save();
  }
  const mark = `<circle cx="${sc.x}" cy="${sc.y}" r="${sc.r}" fill="rgba(23,138,85,.35)" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/><circle cx="${x}" cy="${y}" r="16" fill="${st.color}" stroke="var(--gold)" stroke-width="5"/>`;
  $('#cw').innerHTML = court(sc, mark);
  feedback(good, R.g, L().pos[sc.id].e + ' ' + ui('zone'), null, good ? ui('spotGood') : half ? ui('spotHalf') : ui('spotBad'));
  if (!redraw) $('#fb').scrollIntoView({behavior:'smooth', block:'nearest'});
}
function summary() {
  view = summary;
  const m = R.mode;
  if (!R.closed) {
    R.closed = true; R.notes = [];
    if (m === 'daily') {
      const g = gap();
      if (g !== 0) {
        if (g === 1) st.streak++;
        else if (g === 2 && st.tokens > 0) { st.tokens--; st.streak++; R.notes.push('tokenUsed'); }
        else st.streak = 1;
        st.last = today();
        if (st.streak % 7 === 0) st.tokens = Math.min(2, st.tokens + 1);
        R.chest = true; // one surprise per day
      }
      if (st.streak >= 3) badge('day3'); if (st.streak >= 7) badge('day7'); if (R.ok === 5) badge('perfect');
      R.notes.push('streak');
    }
    if (m === 'boss') { if (R.ok >= 8) { badge('boss'); addXP(50); R.xp += 50; R.notes.push('bossWin'); } else R.notes.push('bossLose'); }
    save(); header();
  }
  const pct = R.ok / R.q.length;
  const notes = R.notes.map(n => n === 'streak' ? ui('streakMsg', {n: st.streak, t: st.tokens}) : ui(n)).join(' ');
  app.innerHTML = `<div class="card" style="text-align:center"><div class="mut">${esc(ui('summary'))}</div>
    <h2 style="font-size:46px;margin:6px 0">${R.ok} / ${R.q.length}</h2>
    <p style="font-size:18px;margin:0">${esc(ui(pct === 1 ? 'r100' : pct >= .7 ? 'r70' : pct >= .4 ? 'r40' : 'r0'))}</p>
    <p class="mut">+${R.xp} XP. ${esc(notes)}</p>
    ${R.chest ? `<div class="chest" id="chest"><svg width="90" height="80" viewBox="0 0 90 80" aria-hidden="true"><rect x="8" y="30" width="74" height="44" rx="6" fill="#9a5a26" stroke="#111" stroke-width="2"/><path d="M8 30q37-34 74 0z" fill="#b8702f" stroke="#111" stroke-width="2"/><rect x="38" y="36" width="14" height="16" rx="3" fill="var(--gold)" stroke="#111" stroke-width="2"/><rect x="8" y="46" width="74" height="6" fill="var(--gold)" opacity=".8"/></svg>
      <div><b>${esc(ui('chestT'))}</b></div><div class="mut">${esc(ui('chestText'))}</div><button class="big" id="openChest">${esc(ui('chestOpen'))}</button></div>` : ''}
    <button class="big ${R.chest ? 'ghost' : ''}" id="again">${esc(ui('again'))}</button><button class="big ghost" id="hm">${esc(ui('home'))}</button></div>`;
  $('#again').onclick = () => start(m);
  $('#hm').onclick = home;
  if (R.chest) $('#openChest').onclick = () => {
    const g = [5,10,10,15,20,30][Math.floor(Math.random()*6)];
    R.chest = false; addXP(g); R.xp += g; save(); header();
    $('#chest').innerHTML = `<h2 style="font-size:34px;color:var(--ball)">${esc(ui('chestGot', {g}))}</h2>`;
  };
}

/* ---------- cards & profile ---------- */
function cardsView() {
  view = cardsView; header();
  app.innerHTML = `<div class="row" style="justify-content:space-between"><h2 style="font-size:24px">${esc(ui('cards'))}</h2><button class="chip" id="bk">${esc(ui('back'))}</button></div>
  <p class="mut">${esc(ui('cardsHint'))}</p>
  <div class="grid2">${B.CARDS.map(c => cardOpen(c)
    ? `<div class="wcard"><b>${esc(L().cards[c[0]][0])}</b>${esc(L().cards[c[0]][1])}<div class="src">${esc(L().srcShort[c[1]])}</div></div>`
    : `<div class="wcard off"><b>${esc(ui('locked'))}</b><span class="mut">${esc(c[2].sc ? ui('lockSc') : ui('lockLvl', {n: c[2].lvl}))}</span></div>`).join('')}</div>`;
  $('#bk').onclick = home;
}
function meView() {
  view = meView; header();
  const lv = level();
  app.innerHTML = `<div class="row" style="justify-content:space-between"><h2 style="font-size:24px">${esc(ui('me'))}</h2><button class="chip" id="bk">${esc(ui('back'))}</button></div>
  <h2 class="sec">${esc(ui('skillsT'))}</h2>
  <div class="card">${Object.keys(L().sk).map(k => { const stars = Math.min(5, Math.floor(st.sk[k] / 3));
    return `<div class="sk"><span>${esc(L().sk[k])}</span><div class="xpbar"><i style="width:${stars/5*100}%"></i></div><span class="mut">${stars}/5</span></div>`; }).join('')}
    <div class="mut">${esc(ui('starHint'))}</div></div>
  <h2 class="sec">${esc(ui('roadT'))}</h2>
  <div class="card road">${L().lv.map((n, i) => `<div class="step ${i+1 < lv ? 'done' : i+1 === lv ? 'cur' : ''}"><i>${i+1}</i><span>${esc(n)}</span><span class="mut">${B.LEVELS[i]} XP</span></div>`).join('')}</div>
  <h2 class="sec">${esc(ui('badgesT'))}</h2>
  <div class="grid2">${B.BADGES.map(b => `<div class="badge ${st.badges[b] ? '' : 'off'}"><b>${esc(L().badges[b][0])}</b>${esc(L().badges[b][1])}</div>`).join('')}</div>
  <h2 class="sec">${esc(ui('kitT'))}</h2>
  <div class="card"><div class="row">${B.COLORS.map(([c, need]) => `<button class="sw ${st.color === c ? 'on' : ''}" style="background:${c}" data-c="${c}" ${lv >= need ? '' : 'disabled'} aria-label="${esc(lv >= need ? ui('pickColor') : ui('colorLvl', {n: need}))}" title="${esc(lv >= need ? ui('pickColor') : ui('colorLvl', {n: need}))}"></button>`).join('')}</div>
  <p class="mut">${esc(ui('colorsHint'))}</p>
  <label class="row">${esc(ui('number'))}: <input type="number" id="num" min="0" max="99" value="${st.num}"></label></div>
  <h2 class="sec">${esc(ui('parentsT'))}</h2>
  <div class="card"><p style="margin-top:0">${esc(ui('parentsText'))}</p><button class="big ghost" id="reset">${esc(ui('reset'))}</button></div>`;
  $('#bk').onclick = home;
  app.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { st.color = b.dataset.c; save(); meView(); });
  $('#num').onchange = e => { st.num = Math.max(0, Math.min(99, parseInt(e.target.value) || 0)); save(); };
  $('#reset').onclick = e => {
    if (e.target.dataset.sure) { const lang = st.lang; st = fresh(); st.lang = lang; st.onb = 1; save(); home(); }
    else { e.target.dataset.sure = 1; e.target.textContent = ui('resetSure'); }
  };
}

/* ---------- start ---------- */
if (st.onb) home(); else onboarding();
if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude|claudeusercontent/.test(location.hostname)) {
  try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {}
}
})();
