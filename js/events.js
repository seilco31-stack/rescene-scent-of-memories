/* =====================================================================
   RESCENE : SCENT OF MEMORIES · 이벤트 엔진 (v15)
   - 이벤트·시즌 데이터는 data/events/*.js 에 JSON 형태로 분리
   - 새 이벤트 추가: data/events/ 에 파일을 만들고 manifest.js 목록에 이름만 추가
   - 역사 모드 / 자유 육성 모드, 선행 조건, 보상, 자유 시간(장소·행동 선택), 누락 그림 목록
   ===================================================================== */
(function(){
'use strict';
const D = window.RG || {};
const EV = {}; const SEASONS = []; const NPC = {};
const SCENE_ART = new Set(window.RG_SCENE_ART || []);   // v17.12: 이야기 id 와 같은 이름의 장면 그림
window.RG_ADD = function(list){ (Array.isArray(list) ? list : [list]).forEach(e => { if (!e || !e.id) return; if (!e.cg && SCENE_ART.has(e.id)) e.cg = e.id; EV[e.id] = e; }); };
window.RG_SEASONS = function(list){ SEASONS.splice(0, SEASONS.length, ...list); };
window.RG_NPCS = function(map){ Object.assign(NPC, map); Object.keys(map).forEach(id => { if (!CH[id]) CH[id] = { name: map[id].name, color: map[id].color || '#6b6478' }; }); };

/* ---------- 데이터 파일 불러오기 (file:// 에서도 동작하도록 script 방식) ---------- */
let ready = false; const waiters = [];
function whenReady(f){ ready ? f() : waiters.push(f); }
(function loadAll(){
  const files = (window.RG_EVENT_FILES || []).slice();
  const next = () => {
    const f = files.shift();
    if (!f){ ready = true; waiters.splice(0).forEach(w => w()); return; }
    if (/\.json$/i.test(f)){
      fetch('data/events/' + f).then(r => r.json()).then(j => { if (j.seasons) RG_SEASONS(j.seasons); if (j.npcs) RG_NPCS(j.npcs); if (j.events) RG_ADD(j.events); }).catch(() => console.warn('이벤트 파일을 못 읽었어요:', f)).finally(next);
      return;
    }
    const s = document.createElement('script'); s.src = 'data/events/' + f; s.onload = next; s.onerror = () => { console.warn('이벤트 파일을 못 읽었어요:', f); next(); };
    document.head.appendChild(s);
  };
  next();
})();

/* ---------- NPC 그림 (그림 파일 없으면 실루엣) ---------- */
const _sd2 = sd;
sd = function(id, e){
  if (!NPC[id]) return _sd2(id, e);
  // 그 표정 그림이 없으면 비슷한 표정, 그다음 기본 표정으로 (인사·하트·응원 포즈는 웃는 얼굴)
  const ex = e || 'normal', exs = [...new Set([ex, ...(['wave','heart','cheer','sing','dance','moved','wink'].includes(ex) ? ['smile'] : []), 'normal'])];
  const L = exs.flatMap(x => [`art/npc_${id}_${x}.png`, `art/npc_${id}_${x}.webp`]);
  const u = L.find(x => RGX.OK.get(x) === true);
  L.forEach(x => { if (!RGX.PROBE){ if (!RGX.OK.has(x)){ RGX.OK.set(x, false); missing(x); } } else if (!RGX.OK.has(x)){ RGX.OK.set(x, 'p'); const im = new Image(); im.onload = () => RGX.OK.set(x, true); im.onerror = () => { RGX.OK.set(x, false); missing(x); }; im.src = x; } });
  if (u) return `<img src="${u}" srcset="${u} 1.5x" alt="${NPC[id].name}">`;   // 600px 그림을 멤버와 같은 크기로
  const c = NPC[id].color || '#8f84a3';
  return `<svg viewBox="0 0 200 300" role="img" aria-label="${NPC[id].name}"><ellipse cx="100" cy="110" rx="52" ry="58" fill="${c}" opacity=".85"/><path d="M28 300 Q28 190 100 186 Q172 190 172 300Z" fill="${c}" opacity=".85"/><text x="100" y="126" text-anchor="middle" font-size="44" fill="#fff" font-family="sans-serif">${NPC[id].icon || NPC[id].name.slice(0,1)}</text></svg>`;
};

/* ---------- 누락 그림 목록 ---------- */
const MISS = new Set();
function missing(u){ if (/\.png$/.test(u)) MISS.add(u.replace(/^art\//, '')); }
const _origImage = window.Image;
// 기존 확장 모듈의 그림 확인 결과 중 실패한 PNG를 누락 목록으로 모음
setInterval(() => { if (window.RGX) RGX.OK.forEach((v, k) => { if (v === false) missing(k); }); }, 1500);

/* ---------- 상태 ---------- */
const _fresh2 = fresh;
fresh = function(){ return Object.assign(_fresh2(), { mode: null, chap: null, evDone: [], items: [] }); };
const META = RGX.META; META.items = META.items || []; META.ev = META.ev || [];
function saveMeta(){ try { localStorage.setItem('rescene-meta', JSON.stringify(META)); } catch(_){} }

/* ---------- 조건 · 노드 만들기 ---------- */
function reqOk(ev){
  const r = ev.requires || {};
  if (ev.mode && ev.mode !== 'both' && ev.mode !== S.mode) return false;
  if (r.events && !r.events.every(id => S.evDone.includes(id))) return false;
  if (r.flags && !r.flags.every(f => S.flags[f])) return false;
  if (r.notFlags && r.notFlags.some(f => S.flags[f])) return false;
  if (r.stats) for (const k in r.stats){ const v = k in S.trust ? S.trust[k] : S[k]; if ((v || 0) < r.stats[k]) return false; }
  return true;
}
function findIdx(nodes, m, from){
  if (m == null) return from ? nodes.length : 0;
  if (typeof m === 'number') return m;
  const i = nodes.findIndex(n => n.day === m || n.clue === m || (n.t && n.t.startsWith(m)));
  return i < 0 ? (from ? nodes.length : 0) : i;
}
function legacyNodes(L){
  const src = SCRIPT[L.scene] || [];
  const a = findIdx(src, L.from, false), b = findIdx(src, L.to, true);
  return JSON.parse(JSON.stringify(src.slice(a, b))).filter(n => !('go' in n) && !n.chapter && !(n.ext === 'pulseEnd'));
}
const SRC_TXT = { verified: '✅ 실제 확인', crossChecked: '✅ 교차 확인', secondarySource: '🔎 2차 자료 기준', fan: '🔎 팬 자료 기준', pending: '⏳ 검증 대기', fiction: '✏️ 게임 창작', fictional: '✏️ 게임 창작', announced: '📢 공식 예정', future: '🔮 가상 미래' };
function evNodes(ev){
  const head = { day: ev.dayLabel || ev.title };
  if (ev.bg) head.bg = ev.bg; if ('outfit' in ev) head.outfit = ev.outfit; if (ev.cast) head.on = ev.cast.concat(ev.npcs || []);
  if (ev.era) head.era_ = ev.era;
  const body = [...(ev.legacy ? legacyNodes(ev.legacy) : []), ...JSON.parse(JSON.stringify(ev.script || []))];
  // v17.2: 이벤트에 적힌 장면 그림(cg)을 이야기 끝에 한 번 보여 줌. 본문이 이미 같은 그림을 쓰면 그대로 둠
  if (ev.cg && RGX.OK.get(`art/cg_${ev.cg}.webp`) === true && !body.some(n => n.cg && String(n.cg).split('|').includes(ev.cg))){
    const at = body.findIndex(n => n.ext === 'ending');
    body.splice(at < 0 ? body.length : at, 0, { cg: ev.cg, t: `📸 오늘의 한 장 · ${ev.title}` }, { cg: false });
  }
  // v17.11: 광고 이야기는 끝에서 기념품을 받음(js/ads.js). 엔딩이 없는 이야기에만 붙음
  const ad = window.RG_ADS && RG_ADS.info(ev.id);
  return [head, { ext: 'evIntro', id: ev.id }, ...(ad ? [{ ext: 'adStart' }, ...body, { ext: 'adGet', id: ev.id }] : body)];
}
function rewards(ev){
  const R = ev.rewards || {}, got = [];
  (R.items || []).forEach(it => { if (!S.items.includes(it)) S.items.push(it); if (!META.items.includes(it)){ META.items.push(it); got.push(it); } });
  if (R.fans) S.fans += R.fans;
  if (R.flag) S.flags[R.flag] = true;
  if (!META.ev.includes(ev.id)) META.ev.push(ev.id);
  saveMeta();
  if (got.length) toast('🎁 획득: ' + got.join(', '));
}

/* ---------- step 확장 노드 ---------- */
const _step2 = step;
step = function(){
  const n = S && S.queue && S.queue[0];
  if (n && n.era_){ S.era = n.era_; delete n.era_; }
  if (n && n.ext && H[n.ext]){ S.queue.shift(); H[n.ext](n); return; }
  return _step2();
};
const H = {};
H.ev = n => { const ev = EV[n.id]; if (!ev || !reqOk(ev)){ step(); return; } S.queue.unshift(...evNodes(ev), { ext: 'evDone', id: ev.id }); step(); };
H.evIntro = n => { const ev = EV[n.id]; const st = (ev.source && ev.source.status) || 'fiction'; if (st !== 'verified') toast(`${SRC_TXT[st] || ''} · ${ev.title}`); step(); };
H.evDone = n => { const ev = EV[n.id]; if (!S.evDone.includes(n.id)) S.evDone.push(n.id); if (ev) rewards(ev); step(); };
H.chapEnd = n => showChapterEnd(n.i);
H.hub = n => openHub(n.turns || 2, n.places);
H.gate = n => { if (S.mode === n.mode) S.queue.unshift(...(n.then || [])); else S.queue.unshift(...(n.else || [])); step(); };
H.ending = () => showEnding();
H.setFlag = n => { S.flags[n.flag] = true; step(); };

/* ---------- 챕터 진행 ---------- */
/* allChapters() 의 자리(i)는 저장에 쓰이는 고정 번호(key - 1), playOrder() 는 실제로 진행하는 날짜순 (v17.11) */
function playOrder(){ return SEASONS.flatMap(s => s.chapters.map(c => c.key - 1)); }
function allChapters(){ const out = []; SEASONS.forEach(s => s.chapters.forEach(c => { out[c.key - 1] = Object.assign({ season: s.no, seasonTitle: s.title }, c); })); return out; }
/* 다음 챕터: 날짜순으로 아직 안 본 첫 챕터. 예전 순서로 하던 저장도 건너뛴 이야기 없이 이어짐 */
function nextChapter(i){
  const C = allChapters(), O = playOrder();
  const k = O.find(k => k !== i && C[k].events.some(id => EV[id] && !S.evDone.includes(id) && reqOk(EV[id])));
  return k === undefined ? -1 : k;
}
function runChapter(i){
  const C = allChapters(), ch = C[i];
  if (!ch){ showEnding(); return; }
  S.chap = i; S.scene = 'season'; S.day = `시즌 ${ch.season} · ${ch.no}장`; hud();
  if (ch.era) S.era = ch.era;
  const q = [{ chapter: `시즌 ${ch.season} · ${ch.no}. ${ch.title}`, sub: ch.sub || '' }];
  (ch.events || []).forEach(id => q.push({ ext: 'ev', id }));
  (ch.picks || []).forEach(p => q.push({ pick: p }));
  if (ch.free) q.push({ ext: 'hub', turns: ch.free, places: ch.places });
  q.push({ ext: 'chapEnd', i });
  S.queue = q; liveOff(); $('cg').hidden = true; step();
}
function grade(){
  const avg = MEM.reduce((a, m) => a + S.trust[m], 0) / 5;
  const sc = S.skill * 0.4 + S.team * 0.3 + avg * 0.3 + Math.min(20, S.fans / 5000) + Math.random() * 10;
  return sc >= 75 ? ['S', '대성공'] : sc >= 62 ? ['A', '호평'] : sc >= 50 ? ['B', '무난'] : ['C', '아쉬움'];
}
function showChapterEnd(i){
  const ch = allChapters()[i];
  if (!ch){ showEnding(); return; }
  if (ch.memory && !RGX.META.mem.includes(ch.memory)){ RGX.META.mem.push(ch.memory); saveMeta(); }
  let res = '';
  if (ch.release){
    if (S.mode === 'free'){
      const [g, w] = grade(); const gain = { S: 9000, A: 5000, B: 2500, C: 1000 }[g]; S.fans += gain; hud();
      res = `<div class="mcard"><b>가상 성과 · ${ch.release}</b><span class="tag tag-game">자유 육성 모드</span><div class="res"><div><span class="label">평가</span><b>${g} · ${w}</b></div><div><span class="label">팬</span><b>+${gain.toLocaleString('ko-KR')}</b></div></div><p class="fine">자유 육성 모드의 성과는 실제 기록과 관계없는 게임 결과예요.</p></div>`;
    } else {
      const e = (D.ERAS || []).find(x => x.id === ch.era);
      res = `<div class="mcard"><b>실제 기록 · ${ch.release}</b><span class="tag tag-official">역사 모드</span><p>${e ? e.date : ''}</p><p class="fine">역사 모드에서는 확인된 기록만 보여 주고, 확인되지 않은 순위·수상은 표시하지 않아요.</p></div>`;
    }
  }
  $('sheet').innerHTML = `<div class="eyebrow">시즌 ${ch.season} · 챕터 ${ch.no} 완료</div><h2>${ch.title}</h2>${res}${trustRows()}
    <button class="go" id="chNext">${nextChapter(i) >= 0 ? '다음 챕터 · ' + allChapters()[nextChapter(i)].title : '엔딩 보기'}</button>`;
  $('panel').hidden = false; SND.sfx('ok');
  $('chNext').onclick = () => { $('panel').hidden = true; if (S.cal && window.RG_CAL) RG_CAL.afterChapter(i); else runChapter(nextChapter(i)); };
  if (S.cal) $('chNext').textContent = '달력으로 돌아가기';
}

/* ---------- 자유 시간 (장소 → 멤버 → 행동) ---------- */
const PLACES = { dorm: ['숙소', 'dorm'], practice: ['연습실', 'practice'], office: ['회사', 'office'], cafe: ['단골 카페', 'cafe'], night: ['밤 연습실', 'practice_night'] };
const ACTIONS = {
  talk:  ['이야기하기', { cond: 2 }, 3],
  snack: ['간식 주기', { cond: 5 }, 2],
  train: ['같이 연습하기', { skill: 3, cond: -4 }, 2],
  rest:  ['쉬라고 하기', { cond: 8 }, 1],
};
const LINES = {
  woni:   { talk: ['매니저님, 오늘 브이로그 각 나오는 일 있었어요! 들어 보실래요?', '맏이라서 괜찮은 척하는데, 사실 저도 가끔 떨려요.'], snack: ['오이쉬에~! 이거 어디서 샀어요? 저 단골 될래요.'], train: ['한 번만 더! 이번엔 진짜 완벽하게 할게요.'], rest: ['쉬는 것도 일이다… 맞죠? 그럼 열심히 쉴게요!'] },
  liv:    { talk: ['너도? 나도! 저도 그 노래 좋아해요!', '분위기 띄우는 거 좋아해요. 근데 가끔은 저도 누가 띄워 줬으면.'], snack: ['헐, 대박. 저 배고팠던 거 어떻게 알았어요?'], train: ['후반에 강해지는 타입이라… 마지막까지 봐 주세요.'], rest: ['진짜요? 그럼 저 낮잠 30분만!'] },
  minami: { talk: ['매니저님, 오늘 한국어 새로운 단어 배웠어요. "든든하다"!', '갸루는 당당함이에요. 근데 오늘은 조금 덜 당당해도 돼요?'], snack: ['오이시~! 아, 한국어로는 맛있다!'], train: ['이 동작, 거울 보고 백 번 했어요. 백한 번째 봐 주세요!'], rest: ['야호~ 휴식이다!'] },
  may:    { talk: ['저 오늘 생각해 봤는데요. 연습실 거울은 왜 항상 조금 차가울까요.', '말은 적어도 다 보고 있어요. 다들 오늘 좀 지쳤어요.'], snack: ['기회는 그립감이 좋다. 간식도요. 꽉 잡을게요.'], train: ['동선 표 새로 그렸어요. 3번 구간만 같이 봐 주세요.'], rest: ['효율적으로 쉬겠습니다.'] },
  zena:   { talk: ['아니이~ 저 오늘 실수 안 했어요. …한 번만 했어요.', '경주 생각나는 날이 있어요. 오늘이 좀 그래요.'], snack: ['이거 제 최애 과자인데! 어떻게 아셨어요?'], train: ['막내라고 봐주지 마세요. 끝까지 할 거예요.'], rest: ['그럼 언니들 몰래 먼저 누울게요.'] },
};
function openHub(turns, places){
  let left = turns;
  const P = (places || Object.keys(PLACES)).filter(k => PLACES[k]);
  const choosePlace = () => {
    $('sheet').innerHTML = `<div class="eyebrow">자유 시간 · 남은 행동 ${left}번</div><h2>어디로 가 볼까요?</h2>
      <p class="fine">장소에서 만난 멤버와 대화하거나 행동을 골라요. 신뢰와 컨디션이 달라져요.</p>
      <div class="cards">${P.map(k => `<button class="card" data-pl="${k}"><b>${PLACES[k][0]}</b><span>${placeWho(k).map(m => CH[m].name).join(' · ')}</span></button>`).join('')}
      <button class="card" data-pl="skip"><b>오늘은 여기까지</b><span>남은 시간은 쉬어요</span></button></div>`;
    $('panel').hidden = false;
    $('sheet').querySelectorAll('[data-pl]').forEach(b => b.onclick = () => { const k = b.dataset.pl; if (k === 'skip'){ $('panel').hidden = true; step(); return; } chooseMember(k); });
  };
  const chooseMember = k => {
    const who = placeWho(k);
    $('sheet').innerHTML = `<div class="eyebrow">${PLACES[k][0]}</div><h2>누구에게 말을 걸까요?</h2>
      <div class="cards">${who.map(m => `<button class="card" data-m="${m}"><b>${CH[m].name}</b><span>신뢰 ${S.trust[m]}</span></button>`).join('')}</div>`;
    $('sheet').querySelectorAll('[data-m]').forEach(b => b.onclick = () => chooseAct(k, b.dataset.m));
  };
  const chooseAct = (k, m) => {
    $('sheet').innerHTML = `<div class="eyebrow">${PLACES[k][0]} · ${CH[m].name}</div><h2>무엇을 할까요?</h2>
      <div class="cards">${Object.keys(ACTIONS).map(a => `<button class="card" data-a="${a}"><b>${ACTIONS[a][0]}</b><span>${fxTxt(ACTIONS[a][1])} · 신뢰 +${ACTIONS[a][2]}</span></button>`).join('')}</div>`;
    $('sheet').querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
      const a = b.dataset.a, L = LINES[m][a], line = L[Math.floor(Math.random() * L.length)];
      left--;
      const f = Object.assign({ trust: { [m]: ACTIONS[a][2] } }, ACTIONS[a][1]);
      S.queue.unshift({ bg: PLACES[k][1], on: [m] }, { s: m, e: a === 'train' ? 'normal' : 'smile', t: line, fx: f }, ...(left > 0 ? [{ ext: 'hub', turns: left, places }] : []));
      $('panel').hidden = true; step();
    });
  };
  choosePlace();
}
function placeWho(k){
  const seed = (S.chap || 0) * 7 + k.length + (S.evDone.length || 0);
  const order = MEM.slice().sort((a, b) => ((a.charCodeAt(0) + seed) % 5) - ((b.charCodeAt(0) + seed) % 5));
  return order.slice(0, k === 'night' ? 1 : k === 'cafe' ? 2 : 3);
}
const fxTxt = f => Object.entries(f).map(([k, v]) => `${{ cond: '컨디션', skill: '실력' }[k] || k} ${v > 0 ? '+' : ''}${v}`).join(' · ');

/* ---------- 엔딩 (시즌 8, 가상 미래) ---------- */
function showEnding(){
  if (window.RG_QUALITY && RG_QUALITY.ending()) return;
  liveOff();
  const avg = Math.round(MEM.reduce((a, m) => a + S.trust[m], 0) / 5);
  let end;
  if (avg >= 70 && S.team >= 70) end = ['향기로 기억될 무대', '다섯 명과 리마인이 함께 만든 단독 콘서트. 마지막 곡이 끝나도 아무도 자리를 뜨지 않았다.'];
  else if (S.fans >= 150000) end = ['더 넓은 무대로', '더 많은 사람이 리센느를 알게 됐다. 다음 목표는 더 큰 공연장이다.'];
  else end = ['계속되는 장면', '아직 갈 길이 남았다. 그래도 다섯 명은 같은 곳을 보고 있다.'];
  $('sheet').innerHTML = `<div class="eyebrow">엔딩 · 🔮 가상 미래</div><h2>${end[0]}</h2><p>${end[1]}</p>
    <div class="res"><div><span class="label">평균 신뢰</span><b>${avg}</b></div><div><span class="label">팬</span><b>${S.fans.toLocaleString('ko-KR')}</b></div>
    <div><span class="label">본 이벤트</span><b>${S.evDone.length}</b></div><div><span class="label">모드</span><b>${S.mode === 'free' ? '자유 육성' : '역사'}</b></div></div>
    ${trustRows()}<p class="fine">2027년 이후 이야기와 엔딩은 실제 활동이 아닌 게임 속 가상 시나리오예요.</p>
    <div class="row"><button class="go" id="eBook" style="flex:1">📖 추억 보기</button><button class="go" id="eTitle" style="flex:1">타이틀로</button></div>`;
  $('panel').hidden = false;
  $('eBook').onclick = () => RGX.openMenu('memory');
  $('eTitle').onclick = () => { S = fresh(); title(); };
}

/* ---------- 기존 엔딩·에필로그를 시즌 흐름에 이어 붙이기 ---------- */
const _sf = showFinal;
showFinal = function(){
  _sf();
  if (!S.mode) return;
  const eb = $('sheet').querySelector('.eyebrow'); if (eb) eb.textContent = '1부 완료 · 연습생에서 첫 1위까지';
  const b = document.createElement('button'); b.className = 'go'; b.textContent = '2부로 계속하기';
  const again = $('again'); if (again) again.parentNode.insertBefore(b, again);
  $('sheet').querySelectorAll('.go').forEach(x => { if (x !== b) x.remove(); });
  b.onclick = () => { $('panel').hidden = true; step(); };
};

/* ---------- 타이틀: 새 게임 모드 ---------- */
const _title3 = title;
title = function(){
  _title3();
  const h = $('sheet').querySelector('h2'); if (h) h.innerHTML = 'RESCENE<br><span style="font-size:.7em">SCENT OF MEMORIES</span>';
  const start = $('startBtn');
  start.textContent = '처음부터 · 역사 모드';
  const free = document.createElement('button'); free.className = 'go'; free.id = 'freeBtn'; free.textContent = '처음부터 · 자유 육성 모드';
  free.style.background = '#fff'; free.style.color = 'var(--accent)'; free.style.border = '2px solid var(--accent)';
  start.after(free);
  const note = document.createElement('p'); note.className = 'fine';
  note.textContent = '역사 모드는 확인된 실제 활동 순서와 기록을 따라가요. 자유 육성 모드는 선택에 따라 가상의 성과와 결과가 달라져요.';
  free.after(note);
  start.onclick = () => { SND.init(); whenReady(() => newGame('history')); };
  free.onclick = () => { SND.init(); whenReady(() => newGame('free')); };
  // 장 고르기를 시즌 챕터로 바꾸기
  const seg = $('sheet').querySelector('.seg');
  if (seg){ whenReady(() => {
    const C = allChapters();
    seg.innerHTML = SEASONS.map(s => `<button data-season="${s.no}">시즌 ${s.no}</button>`).join('');
    seg.previousElementSibling && (seg.previousElementSibling.textContent = '시즌 골라서 하기 (역사 모드)');
    seg.querySelectorAll('[data-season]').forEach(b => b.onclick = () => { SND.init(); const i = playOrder().find(k => C[k].season === +b.dataset.season); newGame('history', i); });
  }); }
};
function newGame(mode, i){
  S = fresh(); S.started = true; S.mode = mode;
  const at = playOrder().indexOf(i || 0);
  if (at > 0){ // 앞 챕터를 본 것으로 처리 (플래그만, 아이템은 주지 않음)
    playOrder().slice(0, at).map(k => allChapters()[k]).forEach(c => (c.events || []).forEach(id => { const ev = EV[id]; if (!ev) return; S.evDone.push(id); if (ev.rewards && ev.rewards.flag) S.flags[ev.rewards.flag] = true; }));
  }
  if (at > 0){ const lv = Math.min(4, Math.floor(at / 8)); MEM.forEach(m => S.trust[m] = 30 + lv * 8); S.skill = 40 + lv * 6; S.fans = [300, 3000, 9000, 20000, 60000][lv]; if (S.evDone.includes('s4_bear')) S.flags.anwonOpen = true; if (S.evDone.includes('s6_reverse')) S.flags.reverse = true; }
  $('panel').hidden = true; runChapter(i || 0);
}

/* ---------- 메뉴에 탭 추가: 시즌 · 누락 그림 ---------- */
const ST_ICON = { verified: '✅', crossChecked: '✅', secondarySource: '🔎', fan: '🔎', pending: '⏳', fiction: '✏️', fictional: '✏️', announced: '📢', future: '🔮' };
RGX.TABS.splice(RGX.TABS.length - 1, 0, ['story', '시즌·자료']);
RGX.TABFN.story = () => {
  const C = allChapters(), cur = S && S.chap;
  const seasons = SEASONS.map(s => `<div class="mcard"><b>시즌 ${s.no} · ${s.title}</b><ol style="margin:.4em 0 0 1.2em;padding:0">${s.chapters.map(c => {
    const evs = (c.events || []).map(id => EV[id]).filter(Boolean);
    const done = evs.length && evs.every(e => META.ev.includes(e.id));
    return `<li value="${c.no}" style="margin:.2em 0">${done ? '' : '<span class="fine">🔒</span> '}<b>${c.title}</b> <span class="fine">${c.sub || ''}</span><br>${evs.map(e => {
      const st = (e.source && e.source.status) || 'fiction', u = (e.source && e.source.urls) || [];
      return `<span class="fine">${ST_ICON[st] || ''} ${e.date} · ${e.title}${u.length ? ' · ' + u.map(x => `<a href="${x.url}" target="_blank" rel="noopener">자료</a>`).join(' ') : ''}</span>`; }).join('<br>')}</li>`; }).join('')}</ol></div>`).join('');
  const npcs = Object.keys(NPC).map(k => `<li><b>${NPC[k].name}</b> <span class="fine">${NPC[k].role} · ${NPC[k].source === 'game' ? '게임 인물' : '실존 인물 · 대사와 얼굴 그림은 게임 창작'}</span></li>`).join('');
  const miss = [...MISS].sort();
  return `<p class="fine">✅ 실제 확인 · 🔎 팬 자료 · ⏳ 검증 대기 · 🔮 가상 미래(2027년 이후). 자료 링크는 원본 확인용이에요.</p>${seasons}
    <div class="mcard"><b>등장 NPC</b><ul style="margin:.4em 0 0 1.2em;padding:0">${npcs}</ul></div>
    <div class="mcard"><b>이번 플레이에서 못 찾은 그림 ${miss.length}개</b><p class="fine">없는 그림은 기본 의상·기본 표정·SVG 배경으로 대신 보여 줘요. 이 파일명으로 그림을 만들어 art 폴더에 넣으면 바로 바뀌어요.</p>
    <textarea readonly style="width:100%;min-height:8em;font-size:12px">${miss.join('\n')}</textarea></div>`;
};
window.RG_ENGINE = { EV, SEASONS, NPC, MISS, allChapters, playOrder, nextChapter, runChapter, reqOk, evNodes, rewards, showChapterEnd, whenReady, newGame: (m, i) => newGame(m, i), H, saveMeta, showEnding };
whenReady(() => { if (!S || !S.started) title(); });
})();
