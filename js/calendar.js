/* =====================================================================
   RESCENE : SCENT OF MEMORIES · 달력 엔진 (v16)
   - 게임 날짜가 하루 4시간대(오전·오후·저녁·심야)로 흐름
   - 이벤트의 gameDate / slot 에 맞춰 역사 일정이 자동으로 등장
   - 일정이 없는 시간대는 자율 활동 (활동 → 멤버 → 장면), 본 장면은 다시 안 나옴
   - 다음 역사 일정까지 빨리 가기 (역사 일정은 절대 건너뛰지 않음)
   - 메뉴: 달력 · 다시보기 · 업데이트(불러오기·미리보기·중복 검사·이력·백업)
   ===================================================================== */
(function(){
'use strict';
const E = window.RG_ENGINE, META = RGX.META;
const SLOTS = ['am', 'pm', 'eve', 'night'], SLOT_NM = { am: '오전', pm: '오후', eve: '저녁', night: '심야' };
const SLOT_IC = { am: '🌤', pm: '☀️', eve: '🌇', night: '🌙' };
const START = '2022-09-01', VERSION = '17.13';
const CAT_NM = { story: '스토리', album: '앨범', live: '라이브', content: '콘텐츠', anwon: '안원잘부', driving: '운전연수', radio: '라디오',
  festival: '대학축제', concert: '공연', overseas: '해외', ad: '광고', ambassador: '홍보대사', variety: '예능', birthday: '생일' };
const ST_TXT = { verified: '✅ 공식·원본 확인', crossChecked: '✅ 여러 자료 교차 확인', secondarySource: '🔎 2차 자료', fan: '🔎 팬 자료',
  pending: '⏳ 검증 대기', fictional: '✏️ 게임 창작', fiction: '✏️ 게임 창작', announced: '📢 공식 발표 예정', future: '🔮 가상 미래' };

/* ---------- 데이터 등록 함수 (data/*.js 에서 호출) ---------- */
const ACTS = {}, LINES = [], PATCH = {};
window.RG_PATCH = map => Object.keys(map).forEach(id => { PATCH[id] = Object.assign(PATCH[id] || {}, map[id]); });
window.RG_ACTS = map => Object.assign(ACTS, map);
window.RG_LINES = list => list.forEach(l => { const i = LINES.findIndex(x => x.id === l.id); if (i >= 0) LINES[i] = l; else LINES.push(l); });
// manifest.js 가 먼저 받아 둔 데이터 옮기기
const BUF = window.RG_BUF || { patch: [], acts: [], lines: [] };
BUF.patch.forEach(RG_PATCH); BUF.acts.forEach(RG_ACTS); BUF.lines.forEach(RG_LINES);
window.RG_BUF = { patch: { push: RG_PATCH }, acts: { push: RG_ACTS }, lines: { push: RG_LINES } };

/* ---------- 날짜 도구 ---------- */
const D2 = s => new Date(s + 'T00:00:00Z');
const fmt = d => d.toISOString().slice(0, 10);
const addDays = (s, n) => { const d = D2(s); d.setUTCDate(d.getUTCDate() + n); return fmt(d); };
const diffDays = (a, b) => Math.round((D2(b) - D2(a)) / 864e5);
const WD = ['일', '월', '화', '수', '목', '금', '토'];
const pretty = s => { const d = D2(s); return `${d.getUTCFullYear()}년 ${d.getUTCMonth() + 1}월 ${d.getUTCDate()}일 (${WD[d.getUTCDay()]})`; };
const key = (date, slot) => date + ':' + SLOTS.indexOf(slot || 'pm');
const isDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s || '');

/* ---------- 타임라인 ---------- */
function applyPatches(){ Object.keys(PATCH).forEach(id => { if (E.EV[id]) Object.assign(E.EV[id], PATCH[id]); }); }
function timeline(){
  return Object.values(E.EV).filter(e => isDate(e.gameDate)).sort((a, b) => key(a.gameDate, a.slot).localeCompare(key(b.gameDate, b.slot)));
}
function chapterOf(id){ const C = E.allChapters(); const i = C.findIndex(c => (c.events || []).includes(id)); return i < 0 ? null : { i, ch: C[i] }; }
// 시기 목록의 날짜는 '2024.03.26 (…)' 형식이라 점을 줄표로 바꿔 비교 (v17.2 수정: 전에는 항상 '연습생'으로 나옴)
function eraAt(date){ let cur = 'trainee'; (RG.ERAS || []).map(e => [e.id, (e.date || '').slice(0, 10).replace(/\./g, '-')]).filter(e => isDate(e[1])).sort((a, b) => a[1].localeCompare(b[1])).forEach(e => { if (e[1] <= date) cur = e[0]; }); return cur; }
const DEBUT = '2024-03-26';
const JOIN = { minami: '2022-01-01', woni: '2022-12-01', zena: '2023-05-01', liv: '2023-06-26', may: '2023-07-01' };
const BDAY = { woni: '05-25', liv: '10-11', minami: '11-29', may: '08-19', zena: '11-27' };
const members = date => MEM.filter(m => JOIN[m] <= date);

/* ---------- 상태 ---------- */
const _fresh = fresh;
fresh = function(){ return Object.assign(_fresh(), { cal: null }); };
function newCal(mode){
  S = fresh(); S.started = true; S.mode = mode; S.v = 16;
  S.cal = { date: START, slot: 0, seen: [], visits: {}, chShown: [], skipped: [], bdDone: [], log: [], late: [] };
  S.era = 'trainee'; S.on = ['minami']; S.bg = 'office';
  $('choices').hidden = true; $('cg').hidden = true; liveOff(); // 앞 장면의 선택지·그림이 남지 않게
  $('panel').hidden = true; drawBg(); hud(); openDay();
}
function curSlot(){ return SLOTS[S.cal.slot]; }
function eventsAt(date, slot){ return timeline().filter(e => e.gameDate === date && (e.slot || 'pm') === slot); }
/* v17.5: 실제 날짜로 옮긴 이벤트의 예전 자리. 예전 저장은 새 날짜가 이미 지났을 수 있어서, 아직 못 본 것만 '밀린 일정'으로 이어서 보여 줌 */
const MOVED = { s3_radio: ['2025-03-12', 'eve'], s3_project326: ['2025-08-23', 'eve'], s4_driving1: ['2026-01-10', 'am'], s4_bear: ['2026-02-12', 'pm'], s5_redray: ['2026-03-07', 'am'],
  s5_longdrive: ['2026-03-21', 'am'], s5_gyaru: ['2026-04-03', 'pm'], x26_kcon: ['2026-05-09', 'pm'], s6_mazerunner: ['2026-06-07', 'am'], x26_cu_model: ['2026-07-20', 'pm'],
  s7_graduation: ['2026-08-22', 'am'], s8_announce: ['2026-12-01', 'pm'] };
function carryMoved(){
  if (S.cal.late) return;
  const now = key(S.cal.date, curSlot());
  S.cal.late = Object.keys(MOVED).filter(id => E.EV[id] && key(...MOVED[id]) >= now && key(E.EV[id].gameDate, E.EV[id].slot) < now && !S.evDone.includes(id) && !S.cal.skipped.includes(id));
}
/* 공식 라이브를 '다시보기로 모으기'로 고르면 본편에서 건너뜀(완료로 적지 않아 다시보기의 추가 체험에 남음) */
const aside = e => !!(e.sideLive && window.RG_PREF && RG_PREF.live === 'later');
function pendingAt(date, slot){
  const late = date === S.cal.date && slot === curSlot() ? timeline().filter(e => (S.cal.late || []).includes(e.id)) : [];
  return late.concat(eventsAt(date, slot)).filter(e => !aside(e) && !S.evDone.includes(e.id) && !S.cal.skipped.includes(e.id));
}
function nextEvent(){
  const now = key(S.cal.date, curSlot());
  return timeline().find(e => !aside(e) && key(e.gameDate, e.slot) >= now && !S.evDone.includes(e.id) && !S.cal.skipped.includes(e.id));
}

/* ---------- 하루 화면 (홈) ---------- */
function openDay(){
  if (!S.cal) return;
  carryMoved();
  const date = S.cal.date, slot = curSlot();
  S.era = eraAt(date); S.day = `${date.slice(0, 4)}.${date.slice(5, 7)}.${date.slice(8)} ${SLOT_NM[slot]}`;
  S.bg = slot === 'night' ? 'night' : date < DEBUT ? 'practice' : slot === 'am' ? 'practice' : 'dorm';
  S.on = members(date); S.outfit = date < DEBUT ? 'trainee' : null; liveOff(); $('cg').hidden = true; drawBg(); drawStage(); hud();
  try { localStorage.setItem('rescene-save-auto', JSON.stringify({ t: Date.now(), label: S.day, era: S.era, scene: 'calendar', S })); } catch(_){}
  const ev = pendingAt(date, slot);
  const nx = nextEvent();
  const today = SLOTS.map(sl => { const es = eventsAt(date, sl);
    const done = es.length && es.every(e => S.evDone.includes(e.id));
    return `<div class="calrow ${sl === slot ? 'now' : ''}"><span>${SLOT_IC[sl]} ${SLOT_NM[sl]}</span><b>${es.length ? es.map(e => esc(e.title)).join(' · ') : '<span class="fine">자유 시간</span>'}</b>${done ? '<span class="fine">완료</span>' : ''}</div>`; }).join('');
  const bd = birthdayToday();
  const news = nx && nx !== ev[0] ? `<p class="fine">📌 다음 역사 일정: <b>${pretty(nx.gameDate)} ${SLOT_NM[nx.slot || 'pm']}</b> · ${esc(nx.title)} (${diffDays(date, nx.gameDate)}일 뒤)</p>` : '';
  let main;
  if (ev.length){
    const e = ev[0], st = (e.source && e.source.status) || 'fictional';
    main = `<div class="mcard"><b>📅 ${e.gameDate === date ? '역사 일정' : `밀린 일정 (${pretty(e.gameDate)})`} · ${esc(e.title)}</b><span class="fine">${ST_TXT[st] || ''} · ${CAT_NM[e.category] || '스토리'}</span>
      ${e.source && e.source.summary ? `<p class="fine">${esc(e.source.summary).slice(0, 140)}${e.source.summary.length > 140 ? '…' : ''}</p>` : ''}</div>
      <button class="go" id="calGo">▶ 일정 시작</button>`;
  } else if (bd){
    main = `<div class="mcard"><b>🎂 오늘은 ${CH[bd].name}의 생일이에요</b><span class="fine">어떻게 축하할지 골라요.</span></div><button class="go" id="calBd">🎂 생일 축하하기</button>
      <button class="go ghost" id="calFree">다른 자율 활동 하기</button>`;
  } else {
    main = `<button class="go" id="calFree">🌿 자율 활동 고르기</button>
      <div class="row"><button class="go ghost" id="calRest" style="flex:1">💤 쉬기 (컨디션 +${S.flags.upSofa ? 8 : 4})</button><button class="go ghost" id="calFF" style="flex:1">⏩ 다음 역사 일정까지</button></div>`;
  }
  $('sheet').innerHTML = `<div class="eyebrow">${S.mode === 'free' ? '자유 육성 모드' : '역사 모드'} · ${eraName(S.era)}</div>
    <h2>${pretty(date)} · ${SLOT_IC[slot]} ${SLOT_NM[slot]}</h2>
    <div class="cal-today">${today}</div>${news}${main}
    <div class="statline fine">팬 ${S.fans.toLocaleString('ko-KR')} · 컨디션 ${S.cond} · 실력 ${S.skill} · 팀워크 ${S.team}</div>
    <div class="row"><button class="mini btn44" id="calShop">💼 매니저 지원</button><button class="mini btn44" id="calMonth">📅 달력</button><button class="mini btn44" id="calShows">📺 방송 골라 보기</button><button class="mini btn44" id="calReplay">🎞 다시보기</button><button class="mini btn44" id="calMenu">📖 메뉴</button></div>`;
  $('panel').hidden = false;
  const on = (id, f) => { const b = $(id); if (b) b.onclick = f; };
  on('calGo', () => runEvent(ev[0]));
  on('calFree', openFree);
  on('calBd', () => runBirthday(bd));
  on('calRest', () => { S.cond = Math.min(100, S.cond + (S.flags.upSofa ? 8 : 4)); log('쉬기'); advance(); });
  on('calFF', fastForward);
  on('calShop', () => window.RG_QUALITY && RG_QUALITY.openShop());
  on('calMonth', () => RGX.openMenu('calendar'));
  on('calShows', () => RGX.openMenu('shows'));
  on('calReplay', () => RGX.openMenu('replay'));
  on('calMenu', () => RGX.openMenu('member'));
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const eraName = id => { const e = (RG.ERAS || []).find(x => x.id === id); return e ? e.title : id; };
function log(t){ S.cal.log.push(`${S.cal.date} ${SLOT_NM[curSlot()]} · ${t}`); if (S.cal.log.length > 200) S.cal.log.shift(); }

function advance(n){
  S.cal.slot++;
  if (S.cal.slot >= SLOTS.length){ S.cal.slot = 0; S.cal.date = addDays(S.cal.date, 1); S.cond = Math.min(100, S.cond + 3); }
  $('panel').hidden = true; openDay();
}
function fastForward(){
  const nx = nextEvent();
  if (!nx){ E.showEnding(); return; }
  const days = diffDays(S.cal.date, nx.gameDate);
  // 건너뛰는 기간의 생일은 놓치지 않도록 먼저 멈춤
  for (let i = 0; i < days; i++){ const d = addDays(S.cal.date, i), b = bdayOn(d); if (b && !(i === 0 && S.cal.slot === 3)){ jump(d, 3, i); toast(`🎂 ${CH[b].name}의 생일이라 멈췄어요`); return; } }
  jump(nx.gameDate, SLOTS.indexOf(nx.slot || 'pm'), days);
}
function jump(date, slot, days){
  S.cal.date = date; S.cal.slot = slot; S.cond = Math.min(100, S.cond + Math.min(20, days * 2)); if (days >= 14) grow('skill', Math.floor(days / 14));
  if (days > 0) toast(`⏩ ${days}일이 지났어요`); log(`${days}일 건너뜀`);
  $('panel').hidden = true; openDay();
}

/* ---------- 역사 이벤트 실행 ---------- */
function runEvent(e){
  if (!E.reqOk(e)){ S.cal.skipped.push(e.id); toast('조건이 맞지 않아 나중에 다시보기로 남겨 둘게요'); openDay(); return; }
  const q = [];
  const c = chapterOf(e.id);
  if (c && !S.cal.chShown.includes(c.i)){ S.cal.chShown.push(c.i); q.push({ chapter: `시즌 ${c.ch.season} · ${c.ch.no}. ${c.ch.title}`, sub: c.ch.sub || '' }); S.chap = c.i; }
  q.push({ ext: 'ev', id: e.id });
  const last = c && c.ch.events[c.ch.events.length - 1] === e.id;
  if (last) q.push({ ext: 'chapEnd', i: c.i }); else q.push({ ext: 'evNext' });
  log(e.title);
  S.queue = q; $('panel').hidden = true; step();
}
E.H.calNext = () => advance();
/* 같은 시간대에 일정이 더 있거나 그날 밤이 생일이면 시간을 넘기지 않음(두 번째 일정과 생일이 빠지던 문제) */
function afterEvent(){ if (pendingAt(S.cal.date, curSlot()).length || birthdayToday()){ $('panel').hidden = true; openDay(); } else advance(); }
E.H.evNext = afterEvent;

/* ---------- 생일 ---------- */
function bdayOn(date){ const md = date.slice(5); const m = Object.keys(BDAY).find(k => BDAY[k] === md && JOIN[k] <= date); return m && !S.cal.bdDone.includes(date.slice(0, 4) + m) ? m : null; }
function birthdayToday(){ return S.cal.slot === 3 ? bdayOn(S.cal.date) : null; }
function runBirthday(m){
  const yr = S.cal.date.slice(0, 4), trainee = S.cal.date < DEBUT;
  S.cal.bdDone.push(yr + m);
  S.cal.bdType = S.cal.bdType || {}; const used = S.cal.bdType[m] = S.cal.bdType[m] || [];
  const B = window.RG_BDAY || {}; if (B.more) Object.keys(B.more).forEach(k => Object.assign(BDX[k], B.more[k]));
  /* v17.6.1: 아직 혼자이던 때(2022년 미나미)는 매니저와 대표가 축하하는 장면. 연습생 때는 해마다 파티를 볼 수 있게 함 */
  if (members(S.cal.date).length === 1 && B.solo && B.solo[m]){
    S.queue = [{ day: `연습생 · ${yr}년 · 🎂 ${CH[m].name} 생일` }, ...JSON.parse(JSON.stringify(B.solo[m])), { ext: 'calNext' }];
    $('panel').hidden = true; step(); return;
  }
  const left = trainee ? ['party'] : ['party', 'live', 'cafe'].filter(k => !used.includes(k));
  if (!left.length){
    // 세 가지 생일 장면을 다 봤으면, 그해에만 있는 짧은 생일 장면
    const line = B.years && B.years[m] && B.years[m][yr];
    S.queue = [{ bg: 'dorm', on: MEM.filter(x => JOIN[x] <= S.cal.date), day: `${yr} · 🎂 ${CH[m].name} 생일` },
      { t: line || `${yr}년, ${CH[m].name}의 생일. ${eraName(S.era)} 시기의 하루를 다섯 명이 조용히 함께 보냈다.` },
      { fx: { trust: { [m]: 4 }, trustAll: 1 }, t: `(🎂 ${CH[m].name} 신뢰 +4)` }, { ext: 'calNext' }];
    $('panel').hidden = true; step(); return;
  }
  S.queue = [];
  openBday(m, { label: (trainee ? '연습생 · ' : '') + yr + '년' });
  $('sheet').querySelectorAll('.card').forEach(b => {
    if (!left.includes(b.dataset.k)){ b.disabled = true; b.style.opacity = .45; b.querySelector('span').textContent = '지난 생일에 했어요'; return; }
    const h = b.onclick; b.onclick = () => { used.includes(b.dataset.k) || used.push(b.dataset.k); h(); const i = S.queue.findIndex(n => n.pick); if (i >= 0) S.queue.splice(i, 1, { ext: 'calNext' }); };
  });
}

/* ---------- 자율 활동 ---------- */
function actsNow(){
  const d = S.cal.date, sl = curSlot();
  return Object.keys(ACTS).filter(k => { const a = ACTS[k];
    if (a.from && d < a.from) return false; if (a.to && d > a.to) return false;
    if (a.slots && !a.slots.includes(sl)) return false; if (a.flags && !a.flags.every(f => S.flags[f])) return false; return true; });
}
function openFree(){
  const list = actsNow();
  $('sheet').innerHTML = `<div class="eyebrow">자율 활동 · ${SLOT_IC[curSlot()]} ${SLOT_NM[curSlot()]}</div><h2>무엇을 할까요?</h2>
    <p class="fine">지금 날짜까지 열린 활동만 보여요. 처음 보는 장면이 있는 활동엔 ✨ 표시가 붙어요.</p>
    <div class="cards">${list.map(k => { const a = ACTS[k], fresh = LINES.some(l => l.act === k && lineOk(l) && !S.cal.seen.includes(l.id));
      return `<button class="card" data-a="${k}"><b>${a.icon || ''} ${a.name}${fresh ? ' ✨' : ''}</b><span>${a.desc || ''}</span></button>`; }).join('')}
    <button class="card" data-a="_back"><b>← 돌아가기</b><span>하루 화면으로</span></button></div>`;
  $('panel').hidden = false;
  $('sheet').querySelectorAll('[data-a]').forEach(b => b.onclick = () => b.dataset.a === '_back' ? openDay() : chooseWho(b.dataset.a));
}
function lineOk(l){
  const d = S.cal.date;
  if (l.from && d < l.from) return false; if (l.to && d > l.to) return false;
  if (l.flags && !l.flags.every(f => S.flags[f])) return false;
  if (l.events && !l.events.every(id => S.evDone.includes(id))) return false;
  if (l.seen && !l.seen.every(id => S.cal.seen.includes(id))) return false;
  if (l.who && !l.who.every(m => JOIN[m] <= d)) return false;
  if (l.visit){ const v = S.cal.visits[l.act + ':' + l.who.join('+')] || 0; if (v < l.visit) return false; }
  if (l.slots && !l.slots.includes(curSlot())) return false;
  return true;
}
function chooseWho(act){
  const a = ACTS[act], ms = members(S.cal.date);
  const pairs = [];
  LINES.filter(l => l.act === act && l.who && l.who.length > 1 && lineOk(l)).forEach(l => { const k = l.who.join('+'); if (!pairs.includes(k)) pairs.push(k); });
  let opts = [...(a.group ? ['_all'] : []), ...ms, ...pairs];
  if (a.lead) opts = [a.lead, ...ms.filter(m => m !== a.lead).map(m => a.lead + '+' + m)];
  const badge = w => LINES.some(l => l.act === act && (l.who || []).join('+') === w && lineOk(l) && !S.cal.seen.includes(l.id)) ? ' ✨' : '';
  const label = w => w === '_all' ? '다 같이' : w.split('+').map(m => CH[m].name).join(' + ');
  $('sheet').innerHTML = `<div class="eyebrow">${a.icon || ''} ${a.name}</div><h2>누구와 함께할까요?</h2>
    <div class="cards">${opts.map(w => `<button class="card" data-w="${w}"><b>${label(w)}${badge(w === '_all' ? ms.join('+') : w)}</b><span>${w === '_all' ? '멤버 전원' : w.includes('+') ? '케미 장면' : '신뢰 ' + S.trust[w]}</span></button>`).join('')}
    <button class="card" data-w="_back"><b>← 다른 활동</b><span></span></button></div>`;
  $('sheet').querySelectorAll('[data-w]').forEach(b => b.onclick = () => { const w = b.dataset.w; if (w === '_back') return openFree(); doAct(act, w === '_all' ? ms : w.split('+')); });
}
function doAct(act, who){
  const a = ACTS[act], wk = who.join('+');
  S.cal.visits[act + ':' + wk] = (S.cal.visits[act + ':' + wk] || 0) + 1;
  const cand = LINES.filter(l => l.act === act && (l.who || []).join('+') === wk && lineOk(l) && !S.cal.seen.includes(l.id))
    .sort((x, y) => (y.visit || 0) - (x.visit || 0));
  const q = [{ bg: a.bg || 'dorm', on: who, outfit: S.cal.date < DEBUT ? 'trainee' : (a.outfit || 'casual'), day: S.day }];
  if (cand.length){
    const l = cand[0]; S.cal.seen.push(l.id);
    q.push(...JSON.parse(JSON.stringify(l.nodes)));
    if (l.memory) q.push({ ext: 'calMemo', id: l.id, t: l.memory });
  } else {
    // 준비된 장면을 다 봤으면 같은 대사를 되풀이하지 않고 짧은 서술로 마무리
    // v17: 계절·시간대·방문 횟수에 따라 서술을 바꿔 같은 문장 반복을 줄임
    const names = who.map(m => CH[m].name).join(', '), last = CH[who[who.length - 1]].name;
    const jo = (((last.charCodeAt(last.length - 1) - 0xAC00) % 28) > 0) ? '과' : '와';
    const mo = +S.cal.date.slice(5, 7), v = S.cal.visits[act + ':' + wk];
    const sea = mo >= 3 && mo <= 5 ? '봄' : mo >= 6 && mo <= 8 ? '여름' : mo >= 9 && mo <= 11 ? '가을' : '겨울';
    const tm = ['아침', '오후', '저녁', '밤'][S.cal.slot] || '';
    const GEN = ['특별한 일은 없었지만 다들 표정이 한결 가벼워졌다.', '돌아오는 길에 다음엔 뭘 할지 한참 이야기했다.', '휴대폰 사진첩에 오늘 날짜 사진이 몇 장 늘었다.', '별말 없이도 편안한 시간이었다.', '나중에 떠올리면 웃음이 날 것 같은 하루였다.'];
    const after = v <= 1 ? (a.after || GEN[0]) : GEN[(v + mo) % GEN.length];
    q.push({ t: `${sea} ${tm}, ${names}${jo} ${a.name}. ${after}` });
  }
  const f = Object.assign({}, a.fx || {}); f.trust = {}; who.forEach(m => f.trust[m] = (a.trust || 2));
  q.push({ ext: 'actGain', name: a.name, fx: f });
  q.push({ ext: 'calNext' });
  log(`${a.name} · ${who.map(m => CH[m].name).join(', ')}`);
  S.queue = q; $('panel').hidden = true; step();
}
const fxText = f => Object.entries(f).map(([k, v]) => `${{ cond: '컨디션', skill: '실력', team: '팀워크', fans: '팬' }[k] || k} ${v > 0 ? '+' : ''}${v}`).join(' · ') || '휴식';
E.H.calMemo = n => { META.memo = META.memo || []; if (!META.memo.includes(n.id)){ META.memo.push(n.id); E.saveMeta(); toast('📖 명장면 수집: ' + n.t); } step(); };

/* ---------- 다시보기 (날짜·능력치·재화 변화 없음) ---------- */
let replaySnap = null;
function replay(id, side){ // side: 달력 이벤트가 아닌 외전 { nodes, date }
  const e = side ? { gameDate: side.date } : E.EV[id]; if (!e) return;
  if (!(S.rp && replaySnap)) replaySnap = JSON.stringify(S); // 다시보기 도중에 다른 편을 골라도 원래 게임으로 돌아가게
  S.rp = 1; S.replay = true; S.wearDate = e.gameDate || ''; S.queue = [...(side ? side.nodes : E.evNodes(e)), { ext: 'replayEnd' }];
  document.getElementById('menu').hidden = true; $('panel').hidden = true; step();
}
function extra(id){
  const e = E.EV[id]; if (!e) return;
  S.cal && (S.cal.skipped = S.cal.skipped.filter(x => x !== id));
  S.queue = [...E.evNodes(e), { ext: 'evDone', id }, { ext: 'extraEnd' }];
  document.getElementById('menu').hidden = true; $('panel').hidden = true; step();
}
E.H.extraEnd = () => { toast('추가 체험 완료 · 날짜는 그대로예요'); if (S.cal) openDay(); else title(); };
E.H.replayEnd = () => { S = Object.assign(fresh(), JSON.parse(replaySnap)); replaySnap = null; toast('다시보기가 끝났어요 · 날짜와 수치는 그대로예요'); if (S.cal) openDay(); else title(); };
// 다시보기 중에는 보상 대신 아무것도 주지 않도록
const _evDone = E.H.evDone; E.H.evDone = n => { if (S.replay){ step(); return; } _evDone(n); };

/* ---------- 메뉴 탭: 달력 · 다시보기 · 업데이트 ---------- */
let monthView = null, catFilter = 'all', yearFilter = 'all', memFilter = 'all';
RGX.TABS.splice(0, 0, ['calendar', '달력']);
RGX.TABS.splice(RGX.TABS.length - 1, 0, ['replay', '다시보기'], ['update', '업데이트']);
RGX.TABFN.calendar = () => {
  const cur = S && S.cal ? S.cal.date : START;
  const ym = monthView || cur.slice(0, 7);
  const first = D2(ym + '-01'), dim = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  const evs = timeline().filter(e => e.gameDate.startsWith(ym));
  let cells = ''; for (let i = 0; i < first.getUTCDay(); i++) cells += '<div></div>';
  for (let d = 1; d <= dim; d++){
    const ds = `${ym}-${String(d).padStart(2, '0')}`, es = evs.filter(e => e.gameDate === ds);
    const bd = Object.keys(BDAY).find(k => BDAY[k] === ds.slice(5) && JOIN[k] <= ds);
    cells += `<div class="cday ${ds === cur ? 'today' : ''} ${ds < cur ? 'past' : ''}"><b>${d}</b>${es.map(e => `<i class="dot ${S && S.evDone && S.evDone.includes(e.id) ? 'done' : ''}" title="${esc(e.title)}"></i>`).join('')}${bd ? '🎂' : ''}</div>`;
  }
  const list = evs.map(e => { const seen = ds => S && S.evDone && S.evDone.includes(e.id); const fut = !S || !S.cal || e.gameDate > cur;
    return `<li><b>${e.gameDate.slice(5)} ${SLOT_NM[e.slot || 'pm']}</b> · ${fut && e.dateType !== 'real' ? '???' : esc(e.title)} <span class="fine">${CAT_NM[e.category] || ''} ${seen() ? '· 완료' : fut ? '· 예정' : ''}</span>${e.sideLive || e.category === 'anwon' || e.category === 'driving' || e.category === 'ad' ? `<button class="mini" data-show="${e.id}">▶ 보기</button>` : ''}</li>`; }).join('');
  return `<div class="row" style="align-items:center"><button class="mini btn44" data-mv="-1">◀</button><b style="flex:1;text-align:center">${ym.replace('-', '년 ')}월</b><button class="mini btn44" data-mv="1">▶</button></div>
    <div class="cgrid">${WD.map(w => `<div class="fine" style="text-align:center">${w}</div>`).join('')}${cells}</div>
    <ul class="clist">${list || '<li class="fine">이 달에는 역사 일정이 없어요. 자율 활동으로 자유롭게 보내요.</li>'}</ul>
    <p class="fine">● 역사 일정 · 🎂 생일. 아직 오지 않은 가상 일정은 ??? 로 가려 둬요.</p>`;
};
RGX.TABFN.replay = () => {
  const done = Object.values(E.EV).filter(e => META.ev.includes(e.id) && (e.replayable !== false));
  const years = [...new Set(done.map(e => (e.gameDate || e.date || '').slice(0, 4)).filter(y => /^\d{4}$/.test(y)))].sort();
  const cats = [...new Set(done.map(e => e.category || 'story'))];
  const f = done.filter(e => (catFilter === 'all' || (e.category || 'story') === catFilter) && (yearFilter === 'all' || (e.gameDate || e.date || '').startsWith(yearFilter))
    && (memFilter === 'all' || (e.cast || []).includes(memFilter))).sort((a, b) => (a.gameDate || '9').localeCompare(b.gameDate || '9'));
  const chip = (k, v, cur, lab) => `<button class="mini ${cur === v ? 'on' : ''}" data-f="${k}" data-v="${v}">${lab}</button>`;
  const cur = S && S.cal ? S.cal.date : null;
  const missed = cur ? timeline().filter(e => e.gameDate < cur && !S.evDone.includes(e.id)) : [];
  const ex = missed.length ? `<div class="mcard"><b>🕰 추가 체험 ${missed.length}개</b><p class="fine">지나간 날짜에 나중에 추가됐거나 조건이 안 맞았던 이벤트예요. 날짜를 되돌리지 않고 체험해요.</p>${missed.map(e => `<div class="row" style="align-items:center"><span style="flex:1">${e.gameDate} · ${esc(e.title)}</span>${E.reqOk(e) ? `<button class="mini" data-ex="${e.id}">▶ 체험</button>` : '<span class="fine">조건 미충족</span>'}</div>`).join('')}</div>` : '';
  return `${ex}<p class="fine">한 번 본 역사 이벤트를 다시 체험해요. 다시보기는 날짜·능력치·재화를 바꾸지 않아요.</p>
    <div class="row wrap">${chip('c', 'all', catFilter, '전체')}${cats.map(c => chip('c', c, catFilter, CAT_NM[c] || c)).join('')}</div>
    <div class="row wrap">${chip('y', 'all', yearFilter, '모든 해')}${years.map(y => chip('y', y, yearFilter, y)).join('')}</div>
    <div class="row wrap">${chip('m', 'all', memFilter, '모든 멤버')}${MEM.map(m => chip('m', m, memFilter, CH[m].name)).join('')}</div>
    ${f.length ? f.map(e => `<div class="mcard"><b>${esc(e.title)}</b><span class="fine">${e.gameDate || e.date || ''} · ${CAT_NM[e.category] || '스토리'} · ${ST_TXT[(e.source || {}).status] || ''}</span>
      ${(e.source && e.source.urls || []).map(u => `<a class="fine" href="${u.url}" target="_blank" rel="noopener">${esc(u.label)}</a>`).join(' ')}
      ${S && (S.queue && S.queue.length && !S.cal) ? '' : `<button class="go" data-rp="${e.id}">▶ 다시보기</button>`}</div>`).join('') : '<p class="fine">아직 다시 볼 이벤트가 없어요.</p>'}`;
};

/* ---------- 업데이트 관리 ---------- */
const UKEY = 'rescene-updates', HKEY = 'rescene-update-history';
const lsGet = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch(_){ return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch(_){ return false; } };
let preview = null;
function applyPackage(pk){
  if (pk.npcs) RG_NPCS(pk.npcs);
  if (pk.events) RG_ADD(pk.events.map(e => Object.assign({}, e, { _pkg: pk.manifest.id })));
  if (pk.patches) RG_PATCH(pk.patches), applyPatches();
  if (pk.acts) RG_ACTS(pk.acts);
  if (pk.lines) RG_LINES(pk.lines);
}
function analyze(pk){
  const m = pk.manifest || {};
  const errs = []; if (!m.id) errs.push('manifest.id 가 없어요'); if (!m.version) errs.push('manifest.version 이 없어요');
  const evs = pk.events || [], neu = [], mod = [], dup = [], bad = [];
  evs.forEach(e => {
    if (!e.id || !e.title){ bad.push(e.id || '(id 없음)'); return; }
    const st = (e.source || {}).status;
    if (!st) bad.push(e.id + ' (검증 상태 없음)');
    if (E.EV[e.id]) mod.push(e.id);
    else { const same = Object.values(E.EV).find(x => x.title === e.title && (x.gameDate || x.date) === (e.gameDate || e.date)); if (same) dup.push(`${e.id} ↔ ${same.id}`); else neu.push(e.id); }
  });
  const past = evs.filter(e => S && S.cal && isDate(e.gameDate) && e.gameDate < S.cal.date).map(e => e.id);
  const installed = (lsGet(UKEY) || []).find(p => p.manifest.id === m.id);
  return { m, errs, neu, mod, dup, bad, past, installed };
}
async function readFile(file){
  if (/\.zip$/i.test(file.name)){
    if (!window.JSZip) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
    const z = await JSZip.loadAsync(file), pk = { manifest: null, events: [], patches: {}, npcs: {}, acts: {}, lines: [], images: [] };
    for (const name of Object.keys(z.files)){
      const f = z.files[name]; if (f.dir) continue;
      if (/manifest\.json$/i.test(name)) pk.manifest = JSON.parse(await f.async('string'));
      else if (/\.json$/i.test(name)){ const j = JSON.parse(await f.async('string'));
        if (Array.isArray(j)) pk.events.push(...j); else { ['events', 'lines'].forEach(k => j[k] && pk[k].push(...j[k])); ['patches', 'npcs', 'acts'].forEach(k => j[k] && Object.assign(pk[k], j[k])); } }
      else if (/\.(png|webp|jpg)$/i.test(name)) pk.images.push(name);
    }
    return pk;
  }
  return JSON.parse(await file.text());
}
RGX.TABFN.update = () => {
  const ins = lsGet(UKEY) || [], hist = lsGet(HKEY) || [];
  let pv = '';
  if (preview){ const a = analyze(preview.pk);
    pv = `<div class="mcard"><b>미리보기 · ${esc(a.m.title || a.m.id || '이름 없음')} v${esc(a.m.version || '?')}</b>
      <p class="fine">새 이벤트 ${a.neu.length} · 수정 ${a.mod.length} · 중복 의심 ${a.dup.length} · 오류 ${a.bad.length + a.errs.length}${preview.pk.images && preview.pk.images.length ? ` · 그림 ${preview.pk.images.length}장(그림은 아직 art 폴더에 직접 넣어야 해요)` : ''}</p>
      ${a.errs.concat(a.bad).map(x => `<p class="fine">⚠️ ${esc(x)}</p>`).join('')}
      ${a.dup.map(x => `<p class="fine">🔁 중복 의심: ${esc(x)} (같은 제목·날짜) → 들여오지 않아요</p>`).join('')}
      ${a.mod.length ? `<p class="fine">✏️ 기존 이벤트 수정: ${a.mod.map(esc).join(', ')} (완료 기록은 그대로)</p>` : ''}
      ${a.past.length ? `<p class="fine">🕰 지금 날짜보다 과거 이벤트 ${a.past.length}개 → 날짜를 되돌리지 않고 다시보기·추가 체험에서 열려요</p>` : ''}
      ${a.installed ? `<p class="fine">이미 설치된 패키지(v${esc(a.installed.manifest.version)})를 새 버전으로 바꿔요.</p>` : ''}
      <div class="row"><button class="go" id="upOk" ${a.errs.length ? 'disabled' : ''} style="flex:1">승인하고 적용</button><button class="go ghost" id="upNo" style="flex:1">취소</button></div></div>`; }
  return `<div class="mcard"><b>게임 버전 v${VERSION}</b><span class="fine">마지막 업데이트: ${hist.length ? new Date(hist[hist.length - 1].t).toLocaleString('ko-KR') : '없음'} · 설치된 패키지 ${ins.length}개 · 이벤트 ${Object.keys(E.EV).length}개</span></div>
    <div class="mcard"><b>업데이트 파일 불러오기</b><p class="fine">.json 또는 .zip (manifest.json + 이벤트 JSON) 파일을 골라요. 확인되지 않은 자료는 검증 상태가 표시된 채로만 들어가요.</p>
      <input type="file" id="upFile" accept=".json,.zip,application/json,application/zip"></div>
    ${pv}
    <div class="mcard"><b>설치된 패키지</b>${ins.length ? ins.map(p => `<div class="row" style="align-items:center"><span style="flex:1">${esc(p.manifest.title || p.manifest.id)} v${esc(p.manifest.version)} <span class="fine">이벤트 ${(p.events || []).length}</span></span><button class="mini" data-rm="${esc(p.manifest.id)}">제거</button></div>`).join('') : '<p class="fine">없음</p>'}</div>
    <div class="mcard"><b>업데이트 이력</b>${hist.slice(-8).reverse().map(h => `<p class="fine">${new Date(h.t).toLocaleString('ko-KR')} · ${esc(h.what)}</p>`).join('') || '<p class="fine">없음</p>'}</div>
    <div class="mcard"><b>백업</b><p class="fine">저장 데이터·추억·업데이트를 파일 하나로 내려받고, 나중에 그대로 복원해요.</p>
      <div class="row"><button class="go ghost" id="bkSave" style="flex:1">💾 백업 내려받기</button><label class="go ghost" style="flex:1;text-align:center">📂 백업 복원<input type="file" id="bkLoad" accept=".json" hidden></label></div></div>`;
};
function addHist(what){ const h = lsGet(HKEY) || []; h.push({ t: Date.now(), what }); lsSet(HKEY, h.slice(-50)); }
document.addEventListener('click', e => {
  const t = e.target.closest('[data-ex],[data-mv],[data-rp],[data-f],[data-rm],#upOk,#upNo,#bkSave'); if (!t) return;
  if (t.dataset.mv){ const cur = monthView || (S && S.cal ? S.cal.date : START).slice(0, 7); const d = D2(cur + '-01'); d.setUTCMonth(d.getUTCMonth() + (+t.dataset.mv)); monthView = fmt(d).slice(0, 7); RGX.openMenu('calendar'); }
  else if (t.dataset.rp) replay(t.dataset.rp);
  else if (t.dataset.ex) extra(t.dataset.ex);
  else if (t.dataset.f){ const v = t.dataset.v; if (t.dataset.f === 'c') catFilter = v; else if (t.dataset.f === 'y') yearFilter = v; else memFilter = v; RGX.openMenu('replay'); }
  else if (t.dataset.rm){ const ins = (lsGet(UKEY) || []).filter(p => p.manifest.id !== t.dataset.rm); lsSet(UKEY, ins); addHist('제거: ' + t.dataset.rm); toast('제거했어요. 새로고침하면 반영돼요'); RGX.openMenu('update'); }
  else if (t.id === 'upNo'){ preview = null; RGX.openMenu('update'); }
  else if (t.id === 'upOk' && preview){
    const a = analyze(preview.pk), pk = preview.pk;
    pk.events = (pk.events || []).filter(ev => !a.dup.some(d => d.startsWith(ev.id + ' ')));
    const ins = (lsGet(UKEY) || []).filter(p => p.manifest.id !== pk.manifest.id);
    // 설치 전 자동 백업
    lsSet('rescene-backup-before-update', backupObj());
    ins.push({ manifest: pk.manifest, events: pk.events, patches: pk.patches, npcs: pk.npcs, acts: pk.acts, lines: pk.lines, t: Date.now() });
    if (!lsSet(UKEY, ins)){ toast('저장 공간이 부족해요'); return; }
    applyPackage(pk); addHist(`설치: ${pk.manifest.title || pk.manifest.id} v${pk.manifest.version} (새 ${a.neu.length}, 수정 ${a.mod.length})`);
    preview = null; toast('업데이트를 적용했어요'); RGX.openMenu('update');
  }
  else if (t.id === 'bkSave'){
    const blob = new Blob([JSON.stringify(backupObj(), null, 1)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `rescene-backup-${new Date().toISOString().slice(0, 10)}.json`; a.click();
  }
});
document.addEventListener('change', async e => {
  if (e.target.id === 'upFile' && e.target.files[0]){
    try { const pk = await readFile(e.target.files[0]); if (!pk.manifest) pk.manifest = { id: e.target.files[0].name.replace(/\.\w+$/, ''), version: '1' }; preview = { pk }; }
    catch(err){ toast('파일을 읽지 못했어요: ' + err.message); }
    RGX.openMenu('update');
  }
  if (e.target.id === 'bkLoad' && e.target.files[0]){
    try { const b = JSON.parse(await e.target.files[0].text()); Object.keys(b.data || {}).forEach(k => { if (/^rescene-/.test(k)) localStorage.setItem(k, b.data[k]); }); addHist('백업 복원'); toast('복원했어요. 새로고침할게요'); setTimeout(() => location.reload(), 800); }
    catch(err){ toast('백업 파일이 아니에요'); }
  }
});
function backupObj(){ const data = {}; for (let i = 0; i < localStorage.length; i++){ const k = localStorage.key(i); if (/^rescene-/.test(k) && k !== 'rescene-backup-before-update') data[k] = localStorage.getItem(k); } return { kind: 'rescene-backup', version: VERSION, t: Date.now(), data }; }

/* ---------- 타이틀·이어하기 연결 ---------- */
const _title = title;
title = function(){
  _title();
  const st = $('startBtn'), fr = $('freeBtn');
  if (st){ st.textContent = '처음부터 · 역사 모드 (달력)'; st.onclick = () => { SND.init(); E.whenReady(() => newCal('history')); }; }
  if (fr){ fr.textContent = '처음부터 · 자유 육성 모드 (달력)'; fr.onclick = () => { SND.init(); E.whenReady(() => newCal('free')); }; }
  const lab = [...$('sheet').querySelectorAll('.label')].find(x => /시즌 골라서/.test(x.textContent));
  if (lab) lab.textContent = '빠른 진행 · 시즌 골라서 하기 (챕터 순서대로)';
  const note = [...$('sheet').querySelectorAll('.fine')].find(x => /역사 모드는/.test(x.textContent));
  if (note) note.textContent = '달력 모드는 2022년 9월부터 하루를 오전·오후·저녁·심야로 나눠 진행해요. 실제 활동 날짜에는 역사 일정이 열리고, 빈 시간엔 자율 활동을 골라요. 자유 육성 모드는 결과가 선택에 따라 달라져요.';
};
// 달력 저장 데이터를 이어하면 하루 화면으로 복귀
const _step = step;
step = function(){
  if (S && S.cal && (!S.queue || !S.queue.length) && $('panel').hidden && !S.replay){ openDay(); return; }
  return _step();
};
window.RG_CAL = { eraAt, openDay, advance, afterChapter: afterEvent, newCal, replay, timeline, LINES, ACTS, VERSION, applyPackage, isDate, JOIN, DEBUT };

/* ---------- 시작: 패치·업데이트 적용 ---------- */
E.whenReady(() => {
  applyPatches();
  (lsGet(UKEY) || []).forEach(p => { try { applyPackage(p); } catch(_){ console.warn('업데이트 적용 실패', p.manifest && p.manifest.id); } });
  applyPatches();
  if (!S || !S.started) title();
});

/* ---------- 스타일 ---------- */
const css = document.createElement('style');
css.textContent = `.cal-today{display:grid;gap:4px}.calrow{display:grid;grid-template-columns:5.5em 1fr auto;gap:8px;align-items:center;padding:6px 10px;border-radius:10px;background:#fff;border:1px solid var(--line)}
.calrow.now{border:2px solid var(--accent);background:#f6f0ff}.calrow b{font-weight:600;font-size:14px}.go.ghost{background:#fff;color:var(--accent);border:2px solid var(--accent)}
.cgrid{display:grid;grid-template-columns:repeat(7,1fr);gap:3px}.cday{min-height:44px;border-radius:8px;background:#fff;border:1px solid var(--line);padding:3px;font-size:12px;line-height:1.1}
.cday.past{opacity:.6}.cday.today{border:2px solid var(--accent)}.dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--accent);margin:1px}.dot.done{background:#9ad0a8}
.clist{margin:0;padding-left:1.2em;display:grid;gap:4px}.row.wrap{flex-wrap:wrap;gap:4px}.mini.on{background:var(--accent);color:#fff}.statline{text-align:center}`;
document.head.appendChild(css);
})();
