/* RESCENE · 품질 업그레이드 (v17.2)
   1. 설정      글자 크기 · 글자 속도 · 자동 진행 속도 · 선택 힌트
   2. 읽기 도구  대사 기록 · 자동 진행 · 빨리 넘기기
   3. 선택의 방향 선택마다 마음 / 무대 / 소통 점수가 쌓여 중간 장면과 결말이 달라짐
   4. 결말      방향별 5가지 × 가장 가까워진 멤버별 마무리 장면
   5. 매니저 지원 모아 둔 예산을 쓰는 곳
   6. 시기 고르기 원하는 때의 달력으로 바로 시작
   저장: S.q(방향 점수), S.frac(수치 소수점)이 추가됨. 옛 저장에는 없어도 그대로 이어짐.
   새 저장 키: rescene-prefs(설정), rescene-endings(본 결말), rescene-save-before(새로 시작하기 직전 저장) */
(function(){
'use strict';
const E = window.RG_ENGINE, X = window.RGX, C = window.RG_CAL;
if (!E || !X || !C) return;
const $id = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') || d; } catch(_){ return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch(_){ return false; } };

/* ---------- 1. 설정 ---------- */
const PREF = Object.assign({ size: 'm', speed: 'n', auto: 'n', hint: true, live: 'all' }, read('rescene-prefs', {}));
window.RG_PREF = PREF;
const LIVE = { all: ['이야기 중에 보기'], later: ['다시보기로 모으기'] };
const SIZE = { s: ['작게', .92], m: ['보통', 1], l: ['크게', 1.16], xl: ['아주 크게', 1.32] };
const SPEED = { s: ['천천히', 1], n: ['보통', 2], f: ['빠르게', 5], i: ['한 번에', 999] };
const AUTO = { s: ['여유 있게', 1.5], n: ['보통', 1], f: ['빠르게', .6] };
function applyPref(){
  $id('game').style.setProperty('--tz', (SIZE[PREF.size] || SIZE.m)[1]);
  window.RG_TYPE = (SPEED[PREF.speed] || SPEED.n)[1];
}
/* 전체화면 (v17.11): 지원하는 브라우저에서만 단추가 보임. 설정은 저장하지 않음(브라우저가 매번 직접 누르기를 요구함) */
const FS = {
  root: document.documentElement,
  can: () => !!(document.fullscreenEnabled || document.webkitFullscreenEnabled) && !!(FS.root.requestFullscreen || FS.root.webkitRequestFullscreen),
  on: () => !!(document.fullscreenElement || document.webkitFullscreenElement),
  set(v){
    try {
      if (v && !FS.on()){ const r = FS.root.requestFullscreen ? FS.root.requestFullscreen({ navigationUI: 'hide' }) : FS.root.webkitRequestFullscreen(); if (r && r.catch) r.catch(() => toast('전체화면으로 바꾸지 못했어요')); }
      else if (!v && FS.on()){ const r = document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen(); if (r && r.catch) r.catch(() => {}); }
    } catch(_){ toast('전체화면으로 바꾸지 못했어요'); }
  },
  sync(){ const b = $id('fsBtn'); if (!b) return; b.hidden = !FS.can(); b.setAttribute('aria-pressed', FS.on()); b.setAttribute('aria-label', FS.on() ? '전체화면 끝내기' : '전체화면으로 보기'); document.body.classList.toggle('fs-on', FS.on());
    const f = $id('fsBtn2'); if (f) f.textContent = FS.on() ? '전체화면 끝내기' : '전체화면으로 보기';
    if (!$id('menu').hidden && document.querySelector('[data-qfs]')) X.openMenu('settings'); }
};
['fullscreenchange', 'webkitfullscreenchange'].forEach(n => document.addEventListener(n, FS.sync));
$id('fsBtn').onclick = () => FS.set(!FS.on()); FS.sync();
window.RG_FS = FS;
X.TABFN.settings = () => {
  const row = (key, label, map) => `<div class="mcard"><b>${label}</b><div class="seg">${Object.keys(map).map(k => `<button data-pref="${key}" data-val="${k}" class="btn44 ${PREF[key] === k ? 'on' : ''}">${map[k][0]}</button>`).join('')}</div></div>`;
  return `${row('size', '글자 크기', SIZE)}${row('speed', '글자가 나오는 속도', SPEED)}${row('auto', '자동 진행 속도', AUTO)}
    <div class="mcard"><b>선택 힌트</b><span class="fine">선택지 아래에 그 선택이 어느 방향(마음·무대·소통)인지 보여 줘요.</span>
      <div class="seg"><button data-pref="hint" data-val="1" class="btn44 ${PREF.hint ? 'on' : ''}">보기</button><button data-pref="hint" data-val="" class="btn44 ${PREF.hint ? '' : 'on'}">숨기기</button></div></div>
    <div class="mcard"><b>새 그림 찾기</b><span class="fine">art 폴더에 새 그림을 넣어 시험할 때만 켜요. 켜면 화면이 새로고침되고 조금 느려져요.</span>
      <div class="seg"><button data-qprobe="1" class="btn44 ${read('rescene-probe', 0) === 1 ? 'on' : ''}">켜기</button><button data-qprobe="0" class="btn44 ${read('rescene-probe', 0) === 1 ? '' : 'on'}">끄기</button></div></div>
    <div class="mcard"><b>공식 라이브 방송</b><span class="fine">라이브 방송 이야기가 많아서 고를 수 있어요. 모으기를 고르면 본편은 그대로 흘러가고, 지나간 라이브는 메뉴의 다시보기에서 볼 수 있어요.</span>
      <div class="seg">${Object.keys(LIVE).map(k => `<button data-pref="live" data-val="${k}" class="btn44 ${PREF.live === k ? 'on' : ''}">${LIVE[k][0]}</button>`).join('')}</div></div>
    <div class="mcard"><b>전체화면</b><span class="fine">${FS.can() ? '주소창과 위아래 줄을 숨기고 화면 가득 보여 줘요. 다시 누르거나 뒤로 가기를 하면 돌아와요.' : '이 화면에서는 전체화면 단추를 쓸 수 없어요. 브라우저 메뉴의 "홈 화면에 추가"로 넣어 두면 주소창 없이 화면 가득 열려요.'}</span>
      ${FS.can() ? `<div class="seg"><button data-qfs="1" class="btn44 ${FS.on() ? 'on' : ''}">켜기</button><button data-qfs="0" class="btn44 ${FS.on() ? '' : 'on'}">끄기</button></div>` : ''}</div>
    <button class="go ghost" data-qsnd="1">🔊 소리·음악 설정</button>`;
};

/* ---------- 2. 읽기 도구 ---------- */
const LOG = []; let auto = false, skip = false, waited = 0;
const bar = document.createElement('div'); bar.className = 'qbar'; bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', '읽기 도구');
bar.innerHTML = '<button data-q="log">📜 기록</button><button data-q="auto" aria-pressed="false">▶ 자동</button><button data-q="skip" aria-pressed="false">⏩ 넘기기</button>';
$id('box').appendChild(bar);
bar.addEventListener('keydown', e => e.stopPropagation());
bar.addEventListener('click', e => {
  e.stopPropagation(); const b = e.target.closest('[data-q]'); if (!b) return;
  if (b.dataset.q === 'log') openLog();
  if (b.dataset.q === 'auto') setMode(!auto, false);
  if (b.dataset.q === 'skip') setMode(false, !skip);
});
function setMode(a, s){
  auto = a; skip = s; waited = 0;
  [['auto', a], ['skip', s]].forEach(([k, v]) => { const b = bar.querySelector(`[data-q="${k}"]`); b.classList.toggle('on', v); b.setAttribute('aria-pressed', String(v)); });
}
const logEl = document.createElement('div'); logEl.id = 'qLog'; logEl.hidden = true; $id('game').appendChild(logEl);
function openLog(){
  setMode(false, false);
  logEl.innerHTML = `<div class="qlog-in" role="dialog" aria-label="대사 기록"><b class="qlog-h">대사 기록</b><div class="qlog-b">${LOG.length ? LOG.map(l =>
    l.c ? `<p class="qlog-c">▸ ${esc(l.t)}</p>` : `<p>${l.n ? `<b style="color:${l.col || 'var(--accent)'}">${esc(l.n)}</b> ` : ''}<span class="${l.n ? '' : 'fine'}">${esc(l.t)}</span></p>`).join('') : '<p class="fine">아직 읽은 대사가 없어요.</p>'}</div><button class="go" data-qx="1">닫기</button></div>`;
  logEl.hidden = false; const b = logEl.querySelector('.qlog-b'); b.scrollTop = b.scrollHeight;
}
logEl.addEventListener('click', e => { if (e.target === logEl || e.target.closest('[data-qx]')) logEl.hidden = true; });
function addLog(o){ const p = LOG[LOG.length - 1]; if (p && p.t === o.t && p.n === o.n) return; LOG.push(o); if (LOG.length > 200) LOG.shift(); }
const _say = say;
say = function(name, text, color, narr){
  _say(name, text, color, narr); waited = 0;
  if (text) addLog({ n: name || '', t: text, col: color });
};
const blocked = () => ['panel', 'choices', 'menu', 'hbGame', 'adGame', 'pcView', 'qLog'].some(k => $id(k) && !$id(k).hidden);
setInterval(() => {
  if (!auto && !skip) return;
  if (typeof S === 'undefined' || !S || !S.started) return setMode(false, false);
  if (blocked()){ if (skip) setMode(false, false); waited = 0; return; }
  if (skip){ if (typing){ clearInterval(typing); typing = null; $id('text').textContent = full; } step(); return; }
  if (typing || document.hidden){ waited = 0; return; }
  waited += 80;
  if (waited > (900 + full.length * 62) * (AUTO[PREF.auto] || AUTO.n)[1]){ waited = 0; step(); }
}, 80);

/* ---------- 3. 선택의 방향 ---------- */
const WAY = { heart: ['💗', '마음', '멤버의 마음을 먼저 살핀 매니저'], stage: ['🎤', '무대', '무대의 완성도를 끝까지 챙긴 매니저'], talk: ['💬', '소통', '팬과 세상에 멤버를 이어 준 매니저'] };
const sumPos = o => Object.values(o || {}).reduce((a, v) => a + Math.max(0, v), 0);
/* 선택지에 이미 적힌 효과로 방향을 정함. 신뢰는 거의 모든 선택에 붙어 있어 비중을 낮게 봄 */
function wayOf(f){
  if (!f) return null;
  const v = { heart: sumPos(f.trust) * .2 + Math.max(0, f.trustAll || 0) * .75 + Math.max(0, f.cond || 0) * .22, stage: Math.max(0, f.skill || 0) * .8 + Math.max(0, f.team || 0) * .45, talk: Math.max(0, f.fans || 0) / 480 };
  const k = Object.keys(v).sort((a, b) => v[b] - v[a]); return v[k[0]] > 0 ? k[0] : null;
}
function Q(){ if (!S.q) S.q = { way: { heart: 0, stage: 0, talk: 0 }, mem: {}, seen: [], day: '' }; return S.q; }
function record(c){
  const q = Q(), w = wayOf(c.fx); if (w) q.way[w] += 2;
  Object.entries((c.fx && c.fx.trust) || {}).forEach(([m, v]) => { if (v > 0) q.mem[m] = (q.mem[m] || 0) + v; });
}
const _choices = showChoices;
showChoices = function(list){
  _choices(list);
  $id('choices').querySelectorAll('.choice').forEach(b => {
    const c = list[+b.dataset.i], w = wayOf(c.fx);
    if (PREF.hint && w) b.insertAdjacentHTML('beforeend', `<small>${WAY[w][0]} ${WAY[w][1]}</small>`);
    const go = b.onclick; b.onclick = () => { addLog({ c: 1, t: String(c.t).replace(/<[^>]*>/g, '') }); if (!S.replay) record(c); go(); };
  });
};
const total = () => { const w = Q().way; return w.heart + w.stage + w.talk; };
/* 방향이 뚜렷하면 heart/stage/talk, 고르게 섞였으면 'even' */
const FAIR = { heart: .52, stage: .20, talk: .28 }; // 이야기 전체 선택지에서 각 방향이 차지하는 비율
function lead(){
  const w = Q().way, n = total(); if (n < 6) return null;
  const r = Object.keys(w).map(k => [k, w[k] / n / FAIR[k]]).sort((a, b) => b[1] - a[1]);
  return r[0][1] - r[2][1] < .45 ? 'even' : r[0][0];
}
function closest(){
  const q = Q(), r = MEM.map(m => [m, (q.mem[m] || 0) + S.trust[m] / 10]).sort((a, b) => b[1] - a[1]);
  return r[0][1] - r[1][1] < 1.5 ? 'all' : r[0][0];
}
const wayBars = () => { const w = Q().way, n = Math.max(1, total());
  return `<div class="label" style="margin-bottom:6px">매니저의 방향</div>${Object.keys(WAY).map(k => `<div class="trow"><span>${WAY[k][0]} ${WAY[k][1]}</span><div class="track"><div class="fill" style="width:${Math.round(w[k] / n * 100)}%;background:var(--accent)"></div></div><span class="num">${w[k]}</span></div>`).join('')}`; };
const _trustBtn = $id('trustBtn').onclick;
$id('trustBtn').onclick = () => {
  _trustBtn(); if (!S.started) return;
  $id('closeT').insertAdjacentHTML('beforebegin', `<div class="trust">${wayBars()}</div><p class="fine">선택이 쌓인 방향에 따라 중간 장면과 결말이 달라져요. 정답은 없어요.</p>`);
};

/* 시즌이 끝날 때 한 번씩, 지금까지의 방향에 맞는 장면 (게임 창작) */
const TURN = {
  3: { bg: 'dorm', heart: [['woni', 'smile', '매니저님은 늘 저희 표정부터 보시더라고요. 그래서 숨길 수가 없어요.'], ['liv', 'smile', '너도 들켰어? 나도! 근데 그게 좋더라.']],
    stage: [['may', 'smile', '연습 영상 비교해 봤어요. 작년보다 동선이 두 걸음 빨라졌어요.'], ['minami', 'smile', '두 걸음! 갸루는 숫자로도 당당해요.']],
    talk: [['zena', 'surprise', '팬분들이 저희 말투까지 따라 하세요. 이거 우짜지?'], ['woni', 'smile', '그게 이어졌다는 거지. 매니저님이 자꾸 카메라 켜 주신 덕분이야.']],
    even: [['may', 'normal', '연습도, 쉬는 것도, 인사도 빠진 게 없었어요.'], ['woni', 'smile', '골고루가 제일 어려운 건데. 매니저님, 오이쉬에~ 아니, 최고예요!']] },
  6: { bg: 'car', heart: [['zena', 'normal', '잘될수록 더 물어봐 주시네요. 밥 뭇나, 잠은 잤나.'], ['minami', 'smile', '그래서 우리 안 무너졌어요. 진짜로요.']],
    stage: [['liv', 'smile', '노래가 다시 불렸을 때, 우리 준비돼 있었잖아. 너도 느꼈지? 나도!'], ['may', 'smile', '기회는 그립감이 좋다. 근데 손힘은 연습으로 기르는 거예요.']],
    talk: [['woni', 'smile', '댓글 하나하나 같이 읽던 밤들이 여기까지 데려왔네요.'], ['zena', 'smile', '사투리 댓글엔 제가 답장 달았어요. 단디!']],
    even: [['liv', 'smile', '무대도 팬도 우리도, 셋 다 챙긴 사람이 누구게?'], ['minami', 'smile', '매니저님! 야호~!']] },
  7: { bg: 'practice', heart: [['liv', 'normal', '첫 1위 한 날 제일 먼저 안아 준 게 서로여서 좋았어.'], ['may', 'smile', '그 순서를 알려 준 사람이 매니저님이에요.']],
    stage: [['minami', 'normal', '1위 다음 날도 우리 연습실에 있었어요. 이상한데, 자랑스러워요.'], ['woni', 'smile', '콘서트에선 스무 곡도 버틸 수 있어요. 한번 믿어 보세요!']],
    talk: [['zena', 'smile', '콘서트 오실 분들 사연을 모으고 있어요. 벌써 상자가 꽉 찼습니다.'], ['liv', 'smile', '그거 무대에서 읽자. 울 준비 됐어? 나도!']],
    even: [['woni', 'normal', '돌아보니까 어느 한 장면도 안 버렸더라고요, 우리.'], ['zena', 'smile', '그럼 콘서트에 다 넣으면 되겠네요.']] }
};
const seasonEnd = i => { const A = E.allChapters(), O = E.playOrder(), c = A[i], n = A[O[O.indexOf(i) + 1]]; return c && (!n || n.season !== c.season) ? c.season : 0; };
const _chapEnd = E.H.chapEnd;
E.H.chapEnd = n => {
  const no = seasonEnd(n.i), T = TURN[no], q = Q(), w = lead();
  if (T && w && !S.replay && !q.seen.includes('turn' + no)){
    q.seen.push('turn' + no);
    const L = T[w], on = L.map(l => l[0]);
    S.queue.unshift({ bg: T.bg, on, outfit: null, liveOff: true, cg: false, day: `시즌 ${no} · 그날 밤` },
      { t: `${w === 'even' ? '어느 한쪽으로 기울지 않은' : `「${WAY[w][1]}」 쪽으로 기운`} 선택들이 모여, 이런 밤이 되었다. (게임 창작)` },
      ...L.map(l => ({ s: l[0], e: l[1], t: l[2] })), n);
    step(); return;
  }
  _chapEnd(n);
};

/* 자율 활동 결과: 실제로 오른 만큼만 보여 줌 */
E.H.actGain = n => {
  const b = { cond: S.cond, skill: S.skill, team: S.team, fans: S.fans, trust: Object.assign({}, S.trust) };
  const f = JSON.parse(JSON.stringify(n.fx || {}));
  if (f.fans && S.flags.upCam) f.fans = Math.round(f.fans * 1.3);
  if (f.skill > 0 && S.flags.upMirror) f.skill += 1;
  fx(f); hud();
  if (!S.replay) Object.keys(f.trust || {}).forEach(m => { const q = Q(); q.mem[m] = (q.mem[m] || 0) + .5; });
  const nm = { cond: '컨디션', skill: '실력', team: '팀워크', fans: '팬' }, out = [];
  Object.keys(nm).forEach(k => { const d = S[k] - b[k]; if (d) out.push(`${nm[k]} ${d > 0 ? '+' : ''}${d}`); });
  const near = Object.keys(f.trust || {}).map(m => CH[m].name).join(', ');
  S.queue.unshift({ t: `(${n.name}${out.length ? ' · ' + out.join(' · ') : ''}${near ? ` · ${near}와 조금 더 가까워졌다` : ''})` }); step();
};

/* ---------- 4. 결말 ---------- */
const ENDS = {
  even:  ['향기로 기억될 무대', '마음도 무대도 소통도 놓치지 않았다. 마지막 곡이 끝나도 아무도 자리를 뜨지 않았다.', '세 방향을 고르게 고르기'],
  heart: ['다섯 개의 자리', '빛나는 날보다 지친 날을 먼저 물어봐 준 매니저. 다섯 명은 서로의 자리를 한 번도 비우지 않았다.', '💗 마음을 자주 고르기'],
  stage: ['불이 꺼지지 않는 무대', '한 번 더, 한 번만 더. 그렇게 쌓인 밤이 가장 큰 무대에서 흔들리지 않는 발끝이 되었다.', '🎤 무대를 자주 고르기'],
  talk:  ['더 넓은 무대로', '카메라 너머로 건넨 인사가 돌고 돌아 객석을 채웠다. 다음 목표는 더 큰 공연장이다.', '💬 소통을 자주 고르기'],
  start: ['계속되는 장면', '아직 서로 알아 갈 것이 많다. 그래도 다섯 명은 같은 곳을 보고 있다.', '선택이 적거나 아직 서먹한 채로 끝까지 가기']
};
const STAGE_SCENE = {
  even: [['t', '몇 시간 전. 조명이 다섯 번 바뀌는 동안 노래도, 인사도, 눈맞춤도 빠진 것이 없었다.'], ['all', 'smile', '"오늘 이 장면, 향기까지 다 기억해 주세요!"']],
  heart: [['t', '몇 시간 전. 마지막 곡을 앞두고 다섯 명이 마이크를 내리고 서로를 먼저 바라봤다.'], ['liv', 'sad', '연습생 때 제일 무서웠던 게 혼자 남는 거였는데… 이제 하나도 안 무서워.'], ['woni', 'smile', '우리 자리, 다섯 개 다 있지? 그럼 됐어. 가자!']],
  stage: [['t', '몇 시간 전. 음향이 잠깐 끊겼지만 다섯 명의 발소리는 한 박자도 어긋나지 않았다.'], ['may', 'normal', '…반주가 없어도 맞네요. 우리.'], ['minami', 'smile', '백 번 했으니까요. 백한 번째도 당당하게!']],
  talk: [['t', '몇 시간 전. 객석에서 보낸 사연이 스크린 대신 멤버들의 목소리로 읽혔다.'], ['zena', 'sad', '"처음 댓글 단 날을 기억해요"… 저도 기억해요. 진짜로.'], ['all', 'smile', '"리마인, 같이 불러요!"']],
  start: [['t', '몇 시간 전. 떨리는 목소리로 시작한 무대가 조금씩 다섯 사람의 것이 되어 갔다.'], ['woni', 'normal', '아직 부족한 거 알아요. 그래서 다음이 더 기대돼요.']]
};
const EPI = {
  woni: ['원이와 바다 사진', [['t', '모두 잠든 뒤, 원이가 거제 바다 사진이 담긴 액자를 들고 왔다.'], ['woni', 'normal', '맏이라서 괜찮은 척하던 거, 매니저님한텐 한 번도 안 통했죠?'], ['woni', 'smile', '다음엔 매니저님이 힘들 때 제가 먼저 물어볼게요. 약속! 우이!']]],
  liv: ['리브의 마지막 농담', [['t', '리브가 불 꺼진 거실에서 대본 뒷면을 펼쳤다. 빼곡한 메모 끝에 한 줄이 남아 있었다.'], ['liv', 'normal', '"분위기 띄우는 사람도 누가 띄워 줘야 한다." 이거 매니저님이 해 주신 말이에요.'], ['liv', 'smile', '저 그 말로 여기까지 왔어요. 고마워요, 매니저님. 너도? …나도!']]],
  minami: ['미나미의 새 단어', [['t', '미나미의 단어장 마지막 장에는 오늘 날짜가 적혀 있었다.'], ['minami', 'normal', '오늘 배운 말은요, "우리 집". 일본에도 있고, 여기에도 있어요.'], ['minami', 'smile', '갸루는 울어도 당당해요. 매니저님, 앞으로도 잘 부탁드려요. 야호!']]],
  may: ['메이의 동선 표', [['t', '메이가 접힌 종이 한 장을 내밀었다. 연습생 때 그린 첫 동선 표였다.'], ['may', 'normal', '다섯 점 옆에 점이 하나 더 있죠. 무대 옆, 매니저님 자리예요. 처음부터 그려 놨어요.'], ['may', 'smile', '기회는 그립감이 좋다. 근데 사람은… 온기가 좋네요.']]],
  zena: ['제나의 첫 가사', [['t', '제나가 노트를 등 뒤에 숨기고 한참을 서 있었다.'], ['zena', 'surprise', '저 가사 하나 썼는데요… 아니이, 웃지 마세요!'], ['zena', 'smile', '제목은 "문 앞"이에요. 그날 문 열어 준 사람한테 제일 먼저 보여 주고 싶었어요.']]],
  all: ['여섯 번째 컵', [['t', '식탁 위에 컵이 여섯 개 놓였다. 누가 먼저 챙겼는지는 아무도 말하지 않았다.'], ['may', 'smile', '누구 한 명이 아니라 다 같이 고른 거예요.'], ['all', 'smile', '"매니저님 자리는 여기!"']]]
};
const SEEN = read('rescene-endings', { end: [], epi: [] });
const toNode = l => l[0] === 't' ? { t: l[1] } : l[0] === 'all' ? { all: true, e: l[1], t: l[2] } : { s: l[0], e: l[1], t: l[2] };
function pickEnd(){
  const avg = MEM.reduce((a, m) => a + S.trust[m], 0) / 5, w = lead();
  /* 선택 기록이 거의 없는 옛 저장: 쌓아 둔 수치로 결정 */
  const end = avg < 55 ? 'start' : w || (avg >= 70 && S.team >= 70 ? 'even' : S.fans >= 150000 ? 'talk' : 'start');
  return { end, epi: avg < 45 ? 'all' : closest() };
}
function ending(){
  if (S.replay) return false;
  const r = pickEnd();
  S.queue = [{ bg: 'concert', on: MEM.slice(), outfit: 'stage', cg: false, liveOff: true, day: '🔮 가상 미래 · 콘서트' }, ...STAGE_SCENE[r.end].map(toNode),
    { bg: 'dorm', on: r.epi === 'all' ? MEM.slice() : [r.epi], outfit: 'casual', day: '🔮 가상 미래 · 그날 밤' }, ...EPI[r.epi][1].map(toNode), { ext: 'endSheet', end: r.end, epi: r.epi }];
  $id('panel').hidden = true; step(); return true;
}
E.H.endSheet = n => {
  liveOff(); setMode(false, false);
  const e = ENDS[n.end], p = EPI[n.epi]; const fresh1 = !SEEN.end.includes(n.end), fresh2 = !SEEN.epi.includes(n.epi);
  if (fresh1) SEEN.end.push(n.end); if (fresh2) SEEN.epi.push(n.epi); write('rescene-endings', SEEN);
  const avg = Math.round(MEM.reduce((a, m) => a + S.trust[m], 0) / 5);
  $id('sheet').innerHTML = `<div class="eyebrow">엔딩 · 🔮 가상 미래${fresh1 ? ' · 새로운 결말' : ''}</div><h2>${e[0]}</h2><p>${e[1]}</p>
    <div class="mcard"><b>마무리 장면 · ${p[0]}</b><span class="fine">${n.epi === 'all' ? '다섯 명과 고르게 가까워졌어요' : `가장 가까워진 멤버 · ${CH[n.epi].name}`}</span></div>
    <div class="res"><div><span class="label">평균 신뢰</span><b>${avg}</b></div><div><span class="label">팬</span><b>${S.fans.toLocaleString('ko-KR')}</b></div><div><span class="label">본 이벤트</span><b>${S.evDone.length}</b></div><div><span class="label">모은 결말</span><b>${SEEN.end.length} / 5</b></div></div>
    <div class="trust">${wayBars()}</div>
    <p class="fine">2027년 이후 이야기와 엔딩은 실제 활동이 아닌 게임 속 가상 시나리오예요.</p>
    <div class="row"><button class="go" id="eBook" style="flex:1">🎬 결말 모아 보기</button><button class="go" id="eTitle" style="flex:1">타이틀로</button></div>`;
  $id('panel').hidden = false;
  $id('eBook').onclick = () => X.openMenu('ends');
  $id('eTitle').onclick = () => { S = fresh(); title(); };
};
X.TABFN.ends = () => `<p class="fine">선택의 방향에 따라 결말 5가지, 가장 가까워진 멤버에 따라 마무리 장면 6가지가 있어요. 모두 게임 창작이에요.</p>
  <div class="mcard"><b>모은 결말 ${SEEN.end.length} / 5 · 마무리 ${SEEN.epi.length} / 6</b></div>
  <div class="grid2">${Object.keys(ENDS).map(k => { const g = SEEN.end.includes(k); return `<div class="mcard"><b class="qt">${g ? '🎬 ' + ENDS[k][0] : '🔒 아직 못 본 결말'}</b><span class="fine">${g ? ENDS[k][1] : '힌트 · ' + ENDS[k][2]}</span></div>`; }).join('')}</div>
  <div class="grid2">${Object.keys(EPI).map(k => { const g = SEEN.epi.includes(k); return `<div class="mcard"><b class="qt">${g ? '🌙 ' + EPI[k][0] : '🔒 마무리 장면'}</b><span class="fine">힌트 · ${k === 'all' ? '다섯 명과 고르게 가까워지기' : CH[k].name + '의 편에 자주 서기'}</span></div>`; }).join('')}</div>`;

/* ---------- 5. 매니저 지원 (예산) ---------- */
const SHOP = [
  { k: 'snack', i: '🍓', n: '간식 상자', d: '컨디션 +12, 모두와 조금 가까워짐', p: 150, f: { cond: 12, trustAll: 1 } },
  { k: 'lesson', i: '🎼', n: '특별 레슨', d: '실력이 오름', p: 300, f: { skill: 5 } },
  { k: 'dinner', i: '🍲', n: '다 같이 외식', d: '팀워크가 오름, 컨디션 +5', p: 250, f: { team: 6, cond: 5 } },
  { k: 'letter', i: '💌', n: '손편지 이벤트', d: '팬 +1,500', p: 250, f: { fans: 1500 } }
];
const UP = [
  { k: 'upSofa', i: '🛋', n: '숙소 새 소파', d: '앞으로 쉬기의 컨디션 회복이 4에서 8로', p: 700 },
  { k: 'upMirror', i: '🪞', n: '연습실 새 거울', d: '앞으로 연습 활동의 실력 +1', p: 900 },
  { k: 'upCam', i: '🎥', n: '촬영 장비', d: '앞으로 자율 활동에서 느는 팬 +30%', p: 900 }
];
function openShop(){
  if (!S.cal) return; const q = Q(), bought = q.day === S.cal.date;
  const btn = (x, dis, note) => `<button class="card" data-shop="${x.k}" ${dis ? 'disabled style="opacity:.5"' : ''}><b>${x.i} ${x.n}</b><span>${x.d}</span><span>${note || `예산 ${x.p}`}</span></button>`;
  $id('sheet').innerHTML = `<div class="eyebrow">매니저 지원</div><h2>예산 ${Math.max(0, S.money).toLocaleString('ko-KR')}</h2>
    <p class="fine">역사 일정을 하나 끝낼 때마다 회사가 예산 100을 줘요. 게임 속 가상 예산이에요.</p>
    <div class="label">오늘의 지원 (하루에 한 번)</div><div class="cards">${SHOP.map(x => btn(x, bought || S.money < x.p, bought ? '오늘은 이미 지원했어요' : '')).join('')}</div>
    <div class="label">오래 쓰는 물건</div><div class="cards">${UP.map(x => btn(x, S.flags[x.k] || S.money < x.p, S.flags[x.k] ? '✔ 갖췄어요' : '')).join('')}</div>
    <button class="go" id="shopX">하루 화면으로</button>`;
  $id('panel').hidden = false; $id('shopX').onclick = () => C.openDay();
  $id('sheet').querySelectorAll('[data-shop]').forEach(b => b.onclick = () => {
    const x = SHOP.concat(UP).find(v => v.k === b.dataset.shop); if (S.money < x.p) return;
    S.money -= x.p;
    if (x.f){ q.day = S.cal.date; fx(x.f); } else S.flags[x.k] = true;
    hud(); toast(`${x.i} ${x.n} 완료`); openShop();
  });
}
const _evDone = E.H.evDone;
E.H.evDone = n => { if (S && !S.replay && !S.evDone.includes(n.id)) S.money = (S.money || 0) + 100; _evDone(n); };

/* ---------- 6. 원하는 시기부터 ---------- */
const SPOTS = [
  ['s1_minami', '🌱', '연습생 시절', '미나미와 첫 만남부터'], ['s2_yoyo', '🎀', '데뷔', 'YoYo · UhUh · LOVE ATTACK'], ['s3_glowup', '🌸', '새로운 색', 'Glow Up · Dearest'],
  ['s4_lipbomb', '💄', '핸들을 잡다', 'lip bomb · 첫 차 · 안원잘부'], ['s5_gyaru', '🏁', '달려 나가다', '갸루 · Runaway · 거제'], ['s6_dialect', '🔥', '다시 피어난 노래', 'LOVE ATTACK 역주행'],
  ['s7_pretty', '🏆', '첫 1위', 'Pretty Girl · PULSE'], ['x26_cu_meeting', '🥐', '편의점 이야기', '빵 취향 회의 · 빵 출시'], ['@winter2026', '❄️', '2026년 12월', '데뷔 1000일과 겨울'], ['s8_rehearsal', '🔮', '콘서트와 결말', '가상 미래 · 엔딩 직전']
];
function spotEvent(id){ const T = C.timeline(); return id[0] === '@' ? T.find(e => e.series === id.slice(1)) : T.find(e => e.id === id); }
function flagsIn(ev){
  const out = []; if (ev.rewards && ev.rewards.flag) out.push(ev.rewards.flag);
  const walk = a => (a || []).forEach(n => { if (!n) return; if (n.ext === 'setFlag') out.push(n.flag); if (n.fx && n.fx.flag) out.push(n.fx.flag); if (n.c && n.c[0]){ if (n.c[0].fx && n.c[0].fx.flag) out.push(n.c[0].fx.flag); walk(n.c[0].then); } });
  walk(E.evNodes(ev)); return out;
}
function backup(){ const a = read('rescene-save-auto', null); if (a && a.S && !a.S.replay) write('rescene-save-before', a); }
function startSpot(ev, mode){
  backup(); C.newCal(mode || 'history');
  const T = C.timeline(), i = T.findIndex(e => e.id === ev.id), past = T.slice(0, i), A = E.allChapters();
  past.forEach(e => { S.evDone.push(e.id); flagsIn(e).forEach(f => { S.flags[f] = true; }); });
  S.cal.date = ev.gameDate; S.cal.slot = ['am', 'pm', 'eve', 'night'].indexOf(ev.slot || 'pm');
  A.forEach((c, k) => { if ((c.events || []).some(id => S.evDone.includes(id))) S.cal.chShown.push(k); });
  const r = T.length ? i / T.length : 0;
  MEM.forEach(m => S.trust[m] = Math.round(30 + r * 45)); S.skill = Math.round(40 + r * 40); S.team = Math.round(50 + r * 30);
  S.fans = Math.round(300 + Math.pow(r, 2.2) * 160000); S.money = 500 + Math.round(r * 1500);
  S.flags.jumped = true;
  C.openDay(); toast(`${ev.gameDate.replace(/-/g, '.')}부터 시작해요`);
}
function openSpots(){
  $id('sheet').innerHTML = `<div class="eyebrow">원하는 시기부터</div><h2>언제로 가 볼까요?</h2>
    <p class="fine">그 전 이야기는 지나온 것으로 두고 시작해요. 지금 자동 저장은 저장 메뉴의 "새로 시작하기 전"에 따로 남겨요.</p>
    <div class="cards">${SPOTS.map(([id, i, n, d]) => { const e = spotEvent(id); return e ? `<button class="card" data-spot="${e.id}"><b>${i} ${n}</b><span>${e.gameDate.slice(0, 7).replace('-', '년 ')}월 · ${d}</span></button>` : ''; }).join('')}</div>
    <button class="go ghost" id="spotX">돌아가기</button>`;
  $id('panel').hidden = false; $id('spotX').onclick = () => title();
  $id('sheet').querySelectorAll('[data-spot]').forEach(b => b.onclick = () => { SND.init(); startSpot(E.EV[b.dataset.spot]); });
}
const _title = title;
title = function(){
  _title(); setMode(false, false); LOG.length = 0;
  const st = $id('startBtn'), fr = $id('freeBtn'); if (!st) return;
  [st, fr].forEach(b => { if (b && b.onclick){ const h = b.onclick; b.onclick = () => { backup(); h(); }; } });
  const g = document.createElement('button'); g.className = 'go ghost'; g.id = 'spotBtn'; g.textContent = '🗓 원하는 시기부터 시작';
  (fr || st).after(g); g.onclick = () => E.whenReady(openSpots);
  /* 챕터만 순서대로 보는 옛 방식은 접어 둠 */
  const seg = $id('sheet').querySelector('.seg'), lab = seg && seg.previousElementSibling;
  if (seg){ const d = document.createElement('details'); d.className = 'qfold'; d.innerHTML = '<summary>달력 없이 챕터만 순서대로 하기</summary>'; seg.before(d); d.appendChild(seg); if (lab && lab.classList.contains('label')) lab.remove(); }
};

document.addEventListener('click', e => {
  const t = e.target.closest && e.target.closest('[data-pref],[data-qsnd],[data-qprobe],[data-qfs]'); if (!t) return;
  if (t.dataset.qfs){ FS.set(t.dataset.qfs === '1'); return; }
  if (t.dataset.qprobe){ write('rescene-probe', +t.dataset.qprobe); location.reload(); return; }
  if (t.dataset.qsnd){ $id('menu').hidden = true; SND.init(); const open = !$id('panel').hidden; soundPanel(open && S && S.cal && !(S.queue || []).length ? C.openDay : S && S.started ? null : title); return; }
  const k = t.dataset.pref; PREF[k] = k === 'hint' ? !!t.dataset.val : t.dataset.val; write('rescene-prefs', PREF); applyPref(); X.openMenu('settings');
});

const css = document.createElement('style');
css.textContent = `
.text{font-size:calc(17px * var(--tz,1))}.choice{font-size:calc(16px * var(--tz,1))}
@media (min-width:700px) and (min-height:700px){.text{font-size:calc(18px * var(--tz,1))}}
@media (max-width:560px){.text{font-size:calc(15.5px * var(--tz,1))}}
/* 넓은 화면에서 인물을 크게 */
@media (min-width:700px){.ch{flex-basis:390px;margin:0 -20px}}
.qbar{position:absolute;right:8px;top:-46px;display:flex;gap:6px;cursor:default}
.qbar button{min-height:44px;min-width:44px;padding:0 11px;border:0;border-radius:12px;background:rgba(255,250,243,.9);color:var(--ink);font-size:13px;cursor:pointer}
.qbar button.on{background:var(--accent);color:#fff}
@media (max-width:560px){.qbar button{padding:0 8px;font-size:12px}.qbar{gap:4px;right:4px}}
#qLog{position:absolute;inset:0;z-index:13;background:rgba(32,24,42,.72);display:grid;place-items:center;padding:12px}#qLog[hidden]{display:none}
.qlog-in{background:var(--paper);border-radius:18px;width:min(620px,100%);max-height:100%;display:flex;flex-direction:column;gap:10px;padding:16px;overflow:hidden}
.qlog-h{font-family:var(--display);font-weight:400;font-size:20px}.qlog-b{overflow:auto;display:grid;gap:8px;align-content:start;min-height:0}
.qlog-b p{margin:0;line-height:1.6;font-size:calc(15px * var(--tz,1))}.qlog-c{color:var(--accent);background:#f3ebff;border-radius:10px;padding:6px 10px}
.qt{font-family:var(--display);font-weight:400!important;font-size:17px}
.qfold summary{cursor:pointer;min-height:44px;display:flex;align-items:center;color:var(--muted);font-size:14px}.qfold .seg{margin-top:4px}
/* 장면 그림: 대사 상자에 얼굴이 가리지 않게 위로 올리고, 남는 곳은 흐린 같은 그림으로 채움 */
.cg{overflow:hidden}.cg img{position:absolute;inset:0;height:calc(100% - 96px);object-position:50% 60%}
.cg img[src*="ad_pizza"]{object-position:50% 0}
/* v17.12: 네 칸씩 그린 장면 그림은 얼굴이 위쪽에 있어서 위를 살림 */
.cg img[src*="cg_x"],.cg img[src*="cg_s1_"],.cg img[src*="cg_s2_"],.cg img[src*="cg_s3_"],.cg img[src*="cg_s4_"],.cg img[src*="cg_s5_"],.cg img[src*="cg_s6_"],.cg img[src*="cg_s7_"],.cg img[src*="cg_s8_"],.cg img[src*="cg_ad_"]{object-position:50% 12%}
.cg img.cgb{height:100%;object-fit:cover;filter:blur(22px) brightness(.62);transform:scale(1.15)}
@media (max-aspect-ratio:1/1){.cg img:not(.cgb){height:100%;object-fit:contain;object-position:50% 36%}}
#pcPop{top:auto;bottom:calc(50% - 30px)}
/* v17.11: 폰에서 세 명 이상이 함께 나오면 앞줄·뒷줄로 세워 크게. 얼굴은 읽기 단추 위로 올라옴 */
@media (max-width:560px){.stage[data-rows] .ch{position:absolute;margin:0;height:auto;align-items:flex-start}
.stage[data-rows] .ch img{max-height:none;width:100%}
.stage[data-rows] .ch.b{z-index:0;-webkit-mask-image:linear-gradient(#000 72%,transparent 98%);mask-image:linear-gradient(#000 72%,transparent 98%)}.stage[data-rows] .ch.f{z-index:1}}`;
document.head.appendChild(css);
/* 자리: [왼쪽 %, 너비 %, 아래 px, 앞줄인지] */
const ROWS = { 3: [[20, 60, 150, 0], [-7, 62, 0, 1], [45, 62, 0, 1]], 4: [[-3, 57, 165, 0], [46, 57, 165, 0], [-7, 62, 0, 1], [45, 62, 0, 1]],
  5: [[-9, 51, 165, 0], [24.5, 51, 185, 0], [58, 51, 165, 0], [-3, 60, 0, 1], [43, 60, 0, 1]], 6: [[-9, 51, 150, 0], [24.5, 51, 165, 0], [58, 51, 150, 0], [-9, 52, 0, 1], [24, 52, 0, 1], [57, 52, 0, 1]] };
const _rowStage = drawStage;
drawStage = function(...a){ _rowStage(...a);
  const st = $id('stage'), ch = [...st.querySelectorAll('.ch')], r = ROWS[ch.length];
  if (!r || ch.some(c => c.classList.contains('talk')) || (document.querySelector('.game.is-live') && innerHeight < 800)){ delete st.dataset.rows; return; }
  st.dataset.rows = ch.length;
  ch.forEach((c, i) => { const [l, w, b, f] = r[i]; c.classList.add(f ? 'f' : 'b'); if (innerWidth <= 560) c.style.cssText = `left:${l}%;width:${w}%;bottom:${b}px`; });
};
applyPref();
window.RG_QUALITY = { ending, openShop, openSpots, startSpot, wayOf, lead, closest, pickEnd, setMode, LOG, PREF, SEEN, SPOTS, spotEvent };
E.whenReady(() => { if (!S || !S.started) title(); });
})();
