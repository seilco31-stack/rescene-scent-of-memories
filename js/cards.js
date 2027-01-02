/* RESCENE · 포토카드 수집첩 + 호빵 진열 미니게임 (v17.1)
   - 이벤트를 끝내면 그 이벤트의 "추억 포토카드" 1장을 얻음. 카드는 게임용 창작이며 실제 포토카드·띠부씰과 다름.
   - 가진 이벤트 카드 = 지금까지 끝낸 이벤트 기록(rescene-meta 의 ev). 기존 저장 형식은 건드리지 않음.
   - 이 파일이 새로 쓰는 저장 키는 'rescene-cards' 하나 (새 카드 표시, 미니게임 카드, 칭호).
   - 돈을 내는 뽑기는 없음. 플레이로만 얻음. */
(function(){
'use strict';
const E = window.RG_ENGINE, X = window.RGX, C = window.RG_CAL;
if (!E || !X) return;
const KEY = 'rescene-cards';
const $id = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const MEMS = ['woni', 'liv', 'minami', 'may', 'zena'];
const EXPR = ['smile', 'normal', 'surprise', 'sad'];
const BG_ART = ['airport_departure', 'bakery_lab', 'car', 'convenience_store', 'festival_backstage', 'festival_stage', 'hotel_night', 'karaoke', 'meeting_room', 'overseas_city', 'park', 'restaurant',
  'dorm', 'office', 'practice', 'backstage', 'cafe', 'concert', 'stage', 'studio', 'recording', 'ytstudio', 'geoje', 'geoje_town', 'gyeongju', 'night', 'practice_night', 'car_rain', 'osaka', 'themepark', 'workshop'];

/* ---------- 저장 ---------- */
let first = false;
const ST = (() => { let v = null; try { v = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch(_){} if (!v || typeof v !== 'object'){ v = {}; first = true; }
  return Object.assign({ v: 1, seen: [], sp: {}, titles: [], end: [], rp: [] }, v); })();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch(_){} };

/* ---------- 카드 목록 ---------- */
const hash = s => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
const SETS_X = { ads: ['ads', '광고 촬영장', '#d9735b', '촬영장 터줏대감'], live: ['live', '라이브 노트', '#c65b7c', '라이브 개근상'], anwon: ['anwon2', '안원잘부 모음', '#e08a5b', '안원잘부 단골'], driving: ['drive', '운전연수 일지', '#d9634f', '조수석 단골'], cu: ['cu', '편의점 이야기', '#5a9e8f', '진열대의 단골'], fest2025: ['road', '축제와 해외', '#4f86c6', '어디서든 리센느'], kcon2025: ['road', '축제와 해외', '#4f86c6', '어디서든 리센느'],
  taipei2025: ['road', '축제와 해외', '#4f86c6', '어디서든 리센느'], us2025: ['road', '축제와 해외', '#4f86c6', '어디서든 리센느'], kcon2026: ['road', '축제와 해외', '#4f86c6', '어디서든 리센느'],
  winter2026: ['winter', '2026 겨울', '#7d6bd6', '천 번째 겨울'], awards2026: ['awards', '2026 무대와 상', '#c2873f', '트로피 장식장 지기'] };
const SEASON_COL = ['#c98aa8', '#e08a6b', '#d9a441', '#6bb58a', '#4fa3b8', '#6b86d6', '#9b6bd6', '#d66b9b'];
const SEASON_TITLE = ['연습실의 증인', '데뷔의 목격자', '향기 수집가', '운전연수 동승자', '갸루 동아리', '역주행 응원단', '첫 1위의 순간', '콘서트 첫 줄'];
const SP = [
  { id: 'sp_hoppang_gold', title: '황금 진열', sub: '호빵 세 칸을 모두 맞혔다', star: 3, emoji: '🏅', col: '#d9a441' },
  { id: 'sp_hoppang_warm', title: '따끈따끈', sub: '호빵 한두 칸을 맞혔다', star: 2, emoji: '♨️', col: '#e08a6b' },
  { id: 'sp_hoppang_steam', title: '김만 모락모락', sub: '한 칸도 못 맞혔지만 즐거웠다', star: 1, emoji: '🌫️', col: '#8fa3b8' }
];
let CAT = null;
function catalogue(){
  if (CAT) return CAT;
  const sets = [], byId = {}, where = {};
  const chapters = E.allChapters();
  /* 카드 묶음은 처음 만든 구성(key 5개씩) 그대로: 챕터 순서가 바뀌어도 이미 완성한 묶음과 칭호가 사라지지 않게 함 (v17.11) */
  const home = ch => { const n = Math.ceil(ch.key / 5), s = E.SEASONS.find(x => x.no === n); return { season: n, seasonTitle: s ? s.title : '' }; };
  chapters.forEach(ch => (ch.events || []).forEach((id, i, arr) => { if (!where[id]) where[id] = { ...home(ch), last: i === arr.length - 1 }; }));
  const getSet = (key, name, col, title) => { let s = sets.find(x => x.key === key); if (!s){ s = { key, name, col, title, cards: [] }; sets.push(s); } return s; };
  const evs = Object.values(E.EV).slice().sort((a, b) => String(a.gameDate || '9999').localeCompare(String(b.gameDate || '9999')));
  const seasonSets = {};
  evs.forEach(ev => {
    const w = where[ev.id]; let set;
    if (w){ const n = w.season; set = seasonSets[n] = seasonSets[n] || { key: 'S' + n, order: n, name: `시즌 ${n} · ${w.seasonTitle || ''}`, col: SEASON_COL[(n - 1) % 8], title: SEASON_TITLE[(n - 1) % 8], cards: [] }; }
    else { const d = SETS_X[ev.series] || ['etc', '그 밖의 추억', '#8a8fa3', '추억 수집가']; set = getSet(d[0], d[1], d[2], d[3]); }
    const cast = (ev.cast || []).filter(m => MEMS.includes(m)); const h = hash(ev.id);
    const card = { id: ev.id, ev: true, title: ev.title, date: ev.gameDate || ev.date || '', set: set.key, col: set.col,
      member: cast.length ? cast[h % cast.length] : MEMS[h % 5], expr: EXPR[(h >>> 3) % EXPR.length],
      bg: BG_ART.includes(ev.bg) ? ev.bg : null, outfit: ev.outfit || null, star: ev.id === 'x26_1000days' ? 3 : (w && w.last) ? 2 : 1,
      status: (ev.source && ev.source.status) || 'fictional' };
    set.cards.push(card); byId[card.id] = card;
  });
  const ordered = Object.values(seasonSets).sort((a, b) => a.order - b.order).concat(sets);
  const sp = { key: 'sp', name: '미니게임 카드', col: '#d9a441', title: '진열의 달인', cards: SP.map(c => Object.assign({ set: 'sp', sp: true }, c)) };
  sp.cards.forEach(c => byId[c.id] = c);
  ordered.push(sp);
  CAT = { sets: ordered, byId, total: Object.keys(byId).length };
  return CAT;
}
const has = id => { const c = catalogue().byId[id]; if (!c) return false; return c.sp ? !!ST.sp[id] : (X.META.ev && X.META.ev.includes(id)) || ST.end.includes(id) || ST.rp.includes(id); };
const owned = () => Object.keys(catalogue().byId).filter(has);
const isNew = id => has(id) && !ST.seen.includes(id);
const setDone = s => s.cards.length > 0 && s.cards.every(c => has(c.id));

/* ---------- 카드 그림 (기존 그림 재사용) ---------- */
/* v17.3: 카드 속 옷도 그날 장소·계절에 맞춤 (카드 번호·보유 기록은 그대로) */
function wear(c){
  const o = c.outfit, mon = String(c.date).slice(5, 7);
  const era = window.RG_CAL && /^\d{4}-\d\d-\d\d$/.test(c.date) ? RG_CAL.eraAt(c.date) : '', st = { dejavu: 'stage_dejavu_', pulse: 'stage_pulse_' }[era] || 'stage_';
  if (o === 'stage') return st;
  if (['practice','pajama','winter'].includes(o)) return o + '_';
  const k = o === 'lit' && c.member === 'may' ? 'met' : o;   // v17.9 이야기 전용 의상
  if (k && window.RGX && RGX.OK.get(`art/${c.member}_${k}_${c.expr}.webp`) === true) return k + '_';
  if (o === 'festival' || ['stage','concert','festival_stage'].includes(c.bg)) return st;
  if (['practice','practice_night'].includes(c.bg) && o !== 'casual') return 'practice_';
  if (['12','01','02'].includes(mon) && (!c.bg || ['park','car_rain','themepark','night','geoje','geoje_town','gyeongju','car','airport_departure','overseas_city','convenience_store'].includes(c.bg)) && (!o || o === 'casual' || o === 'airport')) return 'winter_';
  return '';
}
function face(c, big){
  if (c.sp) return `<div class="pc-art" style="background:linear-gradient(160deg,#fff7e6,${c.col}55)"><span class="pc-emo">${c.emoji}</span></div>`;
  const bg = c.bg ? `<img class="pc-bg" src="art/bg_${c.bg}.webp" alt="" loading="lazy">` : '';
  return `<div class="pc-art" style="background:linear-gradient(170deg,#fff,${c.col}44)">${bg}<img class="pc-ch" src="art/${c.member}_${wear(c)}${c.expr}.webp" alt="" loading="lazy"></div>`;
}
function cardHtml(c){
  if (!has(c.id)) return `<button class="pc lock" data-pc="${c.id}" aria-label="아직 없는 카드"><div class="pc-art"><span class="pc-q">?</span></div><div class="pc-cap"><b>???</b><span>${c.sp ? '미니게임' : '아직 만나지 못한 추억'}</span></div></button>`;
  return `<button class="pc" data-pc="${c.id}" style="--pcc:${c.col}">${isNew(c.id) ? '<i class="pc-new">NEW</i>' : ''}${face(c)}<div class="pc-cap"><b>${esc(c.title)}</b><span>${'★'.repeat(c.star)} ${c.sp ? esc(c.sub) : esc(String(c.date).replace(/-/g, '.'))}</span></div></button>`;
}

/* ---------- 수집첩 탭 ---------- */
const css = document.createElement('style');
css.textContent = `
.pc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:10px}
.pc{position:relative;border:2px solid var(--pcc,#cdbfe6);border-radius:12px;background:#fff;padding:0;overflow:hidden;display:flex;flex-direction:column;text-align:left;min-height:44px;cursor:pointer;font:inherit;color:inherit}
.pc-art{position:relative;aspect-ratio:5/6;overflow:hidden;display:flex;align-items:center;justify-content:center}
.pc-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.9}
.pc-ch{position:absolute;left:50%;bottom:0;height:96%;transform:translateX(-50%);object-fit:contain;object-position:bottom}
.pc-emo{font-size:44px}.pc-q{font-size:34px;color:#b9aecf;font-family:var(--display)}
.pc-cap{padding:6px 7px 7px;display:grid;gap:2px;border-top:2px solid var(--pcc,#e5dcf3);background:#fff}
.pc-cap b{font-size:12px;line-height:1.25;font-weight:600;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.5em}
.pc-cap span{font-size:10.5px;color:var(--muted)}
.pc.lock{border-style:dashed;border-color:#d8cfe8;background:#faf7ff}.pc.lock .pc-art{background:#f1ecfa}
.pc-new{position:absolute;z-index:2;top:5px;left:5px;background:#e0527a;color:#fff;font-style:normal;font-size:10px;padding:2px 6px;border-radius:8px}
.pc-set{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:baseline;margin:14px 0 8px}
.pc-set b{font-family:var(--display);font-weight:400;font-size:17px}
.pc-title{font-size:11px;border-radius:10px;padding:2px 8px;background:#f1ecfa;color:#6b5a8e}.pc-title.on{background:#ffe9a8;color:#7a5a00}
.pc-bar{height:8px;border-radius:6px;background:#eee6f8;overflow:hidden;margin:6px 0 2px}.pc-bar i{display:block;height:100%;background:var(--accent)}
#pcView,#hbGame{position:fixed;inset:0;z-index:120;background:rgba(30,22,48,.72);display:flex;align-items:center;justify-content:center;padding:14px}
#pcView[hidden],#hbGame[hidden],#pcPop[hidden]{display:none}
.pcv{background:var(--paper,#fffaf2);border-radius:18px;padding:14px;width:min(340px,100%);max-height:94vh;overflow:auto;display:grid;gap:10px}
.pcv .pc{pointer-events:none;width:min(230px,70%);margin:0 auto}.pcv .pc-cap b{font-size:14px}.pcv .pc-cap span{font-size:12px}
.pcv p{margin:0;font-size:13px;line-height:1.5}
#pcPop{position:fixed;z-index:110;right:10px;top:64px;display:flex;gap:8px;align-items:center;background:#fff;border:2px solid var(--accent);border-radius:14px;padding:6px 10px 6px 6px;box-shadow:0 6px 18px rgba(40,20,80,.25);max-width:min(280px,86vw);cursor:pointer}
#pcPop .pc-art{width:44px;aspect-ratio:5/6;border-radius:8px;flex:none}#pcPop .pc-emo{font-size:24px}
#pcPop b{display:block;font-size:13px}#pcPop span{font-size:11px;color:var(--muted)}
.hb{background:var(--paper,#fffaf2);border-radius:18px;padding:14px;width:min(440px,100%);max-height:96vh;overflow:auto;display:grid;gap:10px}
.hb h3{margin:0;font-family:var(--display);font-weight:400;font-size:20px}
.hb-hint{margin:0;padding:8px 10px;border-radius:10px;background:#f4eefc;font-size:13px;line-height:1.5}
.hb-shelf{display:grid;gap:8px}
.hb-slot{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center;min-height:56px;border:2px dashed #cdbfe6;border-radius:12px;padding:8px 10px;background:#fff;text-align:left;font:inherit;color:inherit;cursor:pointer}
.hb-slot.full{border-style:solid;border-color:var(--accent)}.hb-slot small{color:var(--muted);font-size:11px;display:block}
.hb-slot .hb-in{font-size:15px;white-space:nowrap}
.hb-tray{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.hb-item{min-height:56px;border:2px solid #e5dcf3;border-radius:12px;background:#fff;font:inherit;color:inherit;font-size:13px;padding:6px 4px;cursor:pointer}
.hb-item.sel{border-color:var(--accent);background:#f1e8ff}.hb-item:disabled{opacity:.35}
.hb-item i{display:block;font-style:normal;font-size:24px}`;
document.head.appendChild(css);

X.TABS.splice(Math.max(0, X.TABS.length - 1), 0, ['cards', '포토카드']);
X.TABFN.cards = () => {
  CAT = null; const K = catalogue(), n = owned().length;
  const html = K.sets.map(s => { const got = s.cards.filter(c => has(c.id)).length, done = setDone(s);
    return `<div class="pc-set"><b>${esc(s.name)}</b><span class="fine">${got} / ${s.cards.length}</span><span class="pc-title ${done ? 'on' : ''}">${done ? '🏷 칭호 획득 · ' : '다 모으면 칭호 · '}${esc(s.title)}</span></div><div class="pc-grid">${s.cards.map(cardHtml).join('')}</div>`; }).join('');
  return `<p class="fine">이벤트를 끝내면 그 날의 추억 포토카드를 한 장 받아요. 카드와 칭호는 게임용 창작이며 실제 포토카드·띠부씰과 달라요. 뽑기는 없고 플레이로만 모아요.</p>
    <div class="mcard"><b>모은 카드 ${n} / ${K.total}</b><div class="pc-bar"><i style="width:${Math.round(n / K.total * 100)}%"></i></div>
    <span class="fine">칭호 ${K.sets.filter(setDone).length} / ${K.sets.length}${ST.titles.length ? ' · ' + ST.titles.map(esc).join(', ') : ''}</span></div>${html}`;
};
/* NEW 표시는 수집첩을 한 번 열어 보면 다음부터 사라짐 */
function markSeen(){ const o = owned().filter(id => !ST.seen.includes(id)); if (o.length){ ST.seen.push(...o); save(); } }
const _cardsTab = X.TABFN.cards; X.TABFN.cards = () => { const h = _cardsTab(); markSeen(); return h; };

/* ---------- 카드 크게 보기 ---------- */
const view = document.createElement('div'); view.id = 'pcView'; view.hidden = true; document.body.appendChild(view);
function openCard(id){
  const c = catalogue().byId[id]; if (!c) return;
  if (!has(id)){ view.innerHTML = `<div class="pcv">${cardHtml(c)}<p>${c.sp ? '편의점 호빵 진열 미니게임의 결과에 따라 받는 카드예요. 2026년 12월 20일 일정에서 처음 열려요.' : '아직 만나지 못한 추억이에요. 달력을 진행하다 보면 만나게 돼요.'}</p><button class="go" data-pcx="1">닫기</button></div>`; view.hidden = false; return; }
  if (!ST.seen.includes(id)){ ST.seen.push(id); save(); }
  const ev = c.ev && E.EV[id]; const TXT = { verified: '공식·원본 확인', crossChecked: '여러 자료 교차 확인', secondarySource: '2차 자료', fan: '팬 자료', pending: '검증 대기', fictional: '게임 창작', fiction: '게임 창작', announced: '발표된 예정', future: '가상 미래' };
  const info = c.sp ? `<p>${esc(c.sub)}. 호빵 이름과 진열 규칙은 게임 창작이에요.</p>`
    : `<p><b>${esc(String(c.date).replace(/-/g, '.'))}</b> · ${esc(TXT[c.status] || '')}<br>${esc(((ev.source && ev.source.summary) || '').slice(0, 150))}${ev.source && ev.source.summary && ev.source.summary.length > 150 ? '…' : ''}</p>`;
  const act = c.sp ? (ST.hbOpen ? `<button class="go" data-pcplay="1">🎮 호빵 진열 다시 하기</button>` : '') : (C && C.replay && !(ev.script || []).some(q => q && q.ext === 'ending') ? `<button class="go" data-pcrep="${id}">🎞 이 추억 다시보기</button>` : '');
  view.innerHTML = `<div class="pcv">${cardHtml(c)}${info}${act}<button class="go ghost" data-pcx="1">닫기</button></div>`; view.hidden = false;
}
document.addEventListener('click', e => {
  const t = e.target.closest && e.target.closest('[data-pc],[data-pcx],[data-pcrep],[data-pcplay]'); if (!t) { if (e.target === view) closeView(); return; }
  if (t.dataset.pcx){ closeView(); return; }
  if (t.dataset.pcrep){ view.hidden = true; C.replay(t.dataset.pcrep); return; }
  if (t.dataset.pcplay){ view.hidden = true; openHoppang(r => { grantSp(r.card); if ($id('menu') && !$id('menu').hidden) X.openMenu('cards'); }); return; }
  if (t.dataset.pc && !t.closest('.pcv') && !t.closest('#pcPop')) openCard(t.dataset.pc);
});
function closeView(){ view.hidden = true; if ($id('menu') && !$id('menu').hidden) X.openMenu('cards'); }

/* ---------- 획득 알림 · 칭호 ---------- */
const pop = document.createElement('div'); pop.id = 'pcPop'; pop.hidden = true; document.body.appendChild(pop); let popT = null;
pop.onclick = () => { pop.hidden = true; X.openMenu('cards'); };
function announce(c, extra){
  pop.innerHTML = `${face(c)}<div><b>📸 포토카드 획득</b><span>${esc(c.title)}${extra ? ' · ' + esc(extra) : ''}</span></div>`;
  pop.hidden = false; clearTimeout(popT); popT = setTimeout(() => pop.hidden = true, 3200);
}
function checkTitles(){
  const got = []; catalogue().sets.forEach(s => { if (setDone(s) && !ST.titles.includes(s.title)){ ST.titles.push(s.title); got.push(s.title); } });
  if (got.length) save(); return got;
}
function grantSp(id){
  const c = catalogue().byId[id]; if (!c) return false;
  const fresh = !ST.sp[id]; if (fresh){ ST.sp[id] = Date.now(); save(); }
  const t = checkTitles(); if (fresh) announce(c, t.length ? '칭호 「' + t[0] + '」' : ''); return fresh;
}
/* 골라 보기로 끝까지 본 이야기도 카드를 받음 (v17.11) */
function watched(id){ if (!catalogue().byId[id] || has(id)) return; ST.rp.push(id); save(); const t = checkTitles(); announce(catalogue().byId[id], t.length ? '칭호 「' + t[0] + '」' : ''); }
/* 이벤트 완료 → 카드 */
const _evDone = E.H.evDone;
E.H.evDone = n => {
  const had = has(n.id), replay = (typeof S !== 'undefined' && !!S && !!S.replay);
  _evDone(n);
  if (!replay && !had && has(n.id)){ const t = checkTitles(); announce(catalogue().byId[n.id], t.length ? '칭호 「' + t[0] + '」' : ''); }
};
/* 마지막 이벤트(엔딩)는 완료 기록 전에 엔딩 화면으로 넘어가므로, 엔딩에 도착하면 그 카드도 기록 */
const _ending = E.H.ending;
E.H.ending = n => {
  const replay = (typeof S !== 'undefined' && !!S && !!S.replay);
  const nx = !replay && S.queue && S.queue.find(q => q && q.ext === 'evDone');
  if (nx && E.EV[nx.id] && !has(nx.id)){ ST.end.push(nx.id); save(); const t = checkTitles(); announce(catalogue().byId[nx.id], t.length ? '칭호 「' + t[0] + '」' : ''); }
  return _ending(n);
};
/* 이미 진행한 저장: 지나온 이벤트의 카드를 한꺼번에 받음 */
E.whenReady(() => {
  CAT = null; const n = owned().length;
  if (first){ ST.seen = owned(); checkTitles(); save(); if (n) setTimeout(() => window.toast && toast(`📸 지나온 추억의 포토카드 ${n}장이 수집첩에 들어왔어요`), 900); }
});

/* ---------- 호빵 진열 미니게임 (게임 창작) ---------- */
const HB = [{ k: 'bean', n: '달빛 단팥', i: '🫘' }, { k: 'veg', n: '초록 야채', i: '🥬' }, { k: 'pizza', n: '노을 피자', i: '🍕' }];
const SLOTS = [{ k: 'top', n: '윗칸', d: '어른 눈높이' }, { k: 'mid', n: '가운데 칸', d: '계산대 옆, 제일 잘 보이는 자리' }, { k: 'low', n: '아랫칸', d: '아이 눈높이' }];
const CASES = [
  { ans: { bean: 'low', veg: 'top', pizza: 'mid' }, hints: ['원이: 아이들은 달콤한 걸 제일 먼저 찾더라. 손 닿는 데 있으면 좋겠어.', '메이: 퇴근길 어른들은 든든한 야채를 고르세요. 눈높이가 맞아야 해요.', '제나: 처음 보는 맛은 제일 잘 보이는 데 둬야죠.'] },
  { ans: { bean: 'mid', veg: 'low', pizza: 'top' }, hints: ['리브: 호빵 하면 단팥이지! 제일 잘 보이는 자리는 단팥. 너도 그렇게 생각하지? 나도!', '미나미: 야채는 아이들이 고르기 쉽게 낮은 데 두면 좋겠어요. 편식 탈출!', '원이: 피자 맛은 어른들이 야식으로 찾을 것 같아. 눈높이에.'] },
  { ans: { bean: 'top', veg: 'mid', pizza: 'low' }, hints: ['메이: 통계상 단팥은 어른 손님이 많이 사세요. 윗칸이 맞아요.', '제나: 피자 맛은 아이들이 제일 좋아한다 아입니까. 손 닿는 아랫칸이요.', '리브: 그럼 계산대 옆엔 야채! 줄 서 있다가 하나 더 집게.'] }
];
const game = document.createElement('div'); game.id = 'hbGame'; game.hidden = true; document.body.appendChild(game);
function openHoppang(done){
  const cs = CASES[Math.floor(Math.random() * CASES.length)], put = {}; let sel = null;
  const draw = () => {
    const used = Object.values(put);
    game.innerHTML = `<div class="hb"><h3>🏪 호빵 진열 연습</h3>
      <p class="fine">멤버들의 말을 듣고 호빵 세 가지를 알맞은 칸에 놓아요. 호빵을 누르고, 놓을 칸을 누르면 돼요. (호빵 이름과 규칙은 게임 창작)</p>
      ${cs.hints.map(h => `<p class="hb-hint">${esc(h)}</p>`).join('')}
      <div class="hb-shelf">${SLOTS.map(s => { const it = HB.find(x => x.k === put[s.k]); return `<button class="hb-slot ${it ? 'full' : ''}" data-hbs="${s.k}"><span><b>${s.n}</b><small>${s.d}</small></span><span class="hb-in">${it ? it.i + ' ' + it.n : '비어 있음'}</span></button>`; }).join('')}</div>
      <div class="hb-tray">${HB.map(x => `<button class="hb-item ${sel === x.k ? 'sel' : ''}" data-hbi="${x.k}" ${used.includes(x.k) ? 'disabled' : ''}><i>${x.i}</i>${x.n}</button>`).join('')}</div>
      <button class="go" id="hbGo" ${used.length < 3 ? 'disabled style="opacity:.45"' : ''}>진열 끝!</button></div>`;
  };
  game.onclick = e => {
    const it = e.target.closest('[data-hbi]'), sl = e.target.closest('[data-hbs]');
    if (it && !it.disabled){ sel = sel === it.dataset.hbi ? null : it.dataset.hbi; draw(); return; }
    if (sl){ const k = sl.dataset.hbs; if (put[k] && !sel){ delete put[k]; } else if (sel){ put[k] = sel; sel = null; } draw(); return; }
    if (e.target.id === 'hbGo' && Object.keys(put).length === 3){
      const score = SLOTS.filter(s => cs.ans[put[s.k]] === s.k).length;
      const card = score === 3 ? 'sp_hoppang_gold' : score > 0 ? 'sp_hoppang_warm' : 'sp_hoppang_steam';
      game.hidden = true; game.onclick = null; ST.hbOpen = true; save(); done({ score, card });
    }
  };
  draw(); game.hidden = false;
}
E.H.hoppang = () => {
  $id('panel').hidden = true;
  openHoppang(r => {
    const replay = (typeof S !== 'undefined' && !!S && !!S.replay);
    if (!replay){ S.fans += 300 * r.score; grantSp(r.card); if (typeof hud === 'function') hud(); }
    const line = r.score === 3 ? { s: 'zena', e: 'smile', t: '와, 세 칸 다 맞았다! 매니저님, 진열에 소질 있으시네요.' }
      : r.score > 0 ? { s: 'woni', e: 'smile', t: `${r.score}칸 맞았어요. 따끈할 때 놓은 게 제일 중요하죠!` }
      : { s: 'liv', e: 'surprise', t: '하나도 안 맞았어?! 괜찮아, 김은 제일 예쁘게 났어. 너도 봤지? 나도!' };
    S.queue.unshift({ t: `진열 결과: 세 칸 중 ${r.score}칸.${replay ? ' (다시보기라 보상은 그대로예요)' : ''}` }, line);
    step();
  });
};

window.RG_CARDS = { catalogue, has, owned, openHoppang, watched, ST };
})();
