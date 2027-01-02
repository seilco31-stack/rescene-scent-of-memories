/* =====================================================================
   리센느 스토리 · 확장 모듈 (v13)
   - 그림 자동 인식(활동별·상황별 의상, think 표정, 새 배경·CG)
   - 자동 저장 / 수동 저장 3칸 / 이어하기
   - 메뉴: 멤버 도감 · 케미 · 안원잘부 외전 · 향기와 추억 · 업적 · 저장
   - 스토리 확장: 연습생 합류 순서, Glow Up~Runaway 활동, PULSE 에필로그,
                  2인 케미 이벤트 10종, 안원잘부 에피소드 9편
   기존 index.html 위에 덧씌우는 방식이라 기존 기능은 그대로 유지돼요.
   ===================================================================== */
(function(){
'use strict';
const D = window.RG || {};
const TAGTXT = { official: '✅ 공식', fan: '🔎 팬자료', game: '✏️ 창작', unverified: '❔ 미확인' };
const TAGLONG = { official: '공식 발매 정보·기사로 확인', fan: '팬덤 자료·나무위키 미러에서 확인, 추가 검증 필요', game: '게임을 위한 창작 설정', unverified: '조사 목록에만 있고 확인 안 됨' };
const tagChip = t => `<span class="tag tag-${t||'game'}" title="${TAGLONG[t]||TAGLONG.game}">${TAGTXT[t]||TAGTXT.game}</span>`;
const nmx = id => CH[id] ? CH[id].name : id;
const pairKey = (a, b) => { const o = ['woni','liv','minami','may','zena']; return o.indexOf(a) < o.indexOf(b) ? a+'+'+b : b+'+'+a; };

/* ---------------- 1. 그림 자동 인식 ---------------- */
const SHIPPED = new Set([
  ...['woni','liv','minami','may','zena'].flatMap(m => ['normal','smile','sad','surprise'].map(e => `art/${m}_${e}.webp`)),
  /* v17.4 포즈 (생각·인사·하트·응원, 평상복) */
  ...['woni','liv','minami','may','zena'].flatMap(m => ['think','wave','heart','cheer'].map(e => `art/${m}_${e}.webp`)),
  /* v17.3 의상 (연습복·무대 3종·잠옷·겨울옷 × 5명 × 표정 4) */
  ...['woni','liv','minami','may','zena'].flatMap(m => ['practice','stage','stage_dejavu','stage_pulse','pajama','winter'].flatMap(o => ['normal','smile','sad','surprise'].map(e => `art/${m}_${o}_${e}.webp`))),
  /* v17.10 무대 포즈 (노래·춤·감동·윙크 × 무대 의상 3종 × 5명, ChatGPT로 그림) */
  ...['woni','liv','minami','may','zena'].flatMap(m => ['stage','stage_dejavu','stage_pulse'].flatMap(o => ['sing','dance','moved','wink'].map(e => `art/${m}_${o}_${e}.webp`))),
  /* v17.9 이야기 전용 의상 (ChatGPT로 그림): 거제 나들이 · 갸루 · 리트와 메트 · 일본 · 신라공주와 하인 */
  ...['woni_geoje','liv_geoje','minami_geoje','may_geoje','zena_geoje','woni_gyaru','minami_gyaru','zena_gyaru','liv_lit','may_met','woni_japan','minami_japan','woni_silla','zena_silla']
    .flatMap(k => ['normal','smile','sad','surprise'].map(e => `art/${k}_${e}.webp`)),
  ...['normal','smile','sad','surprise','think'].map(e => `art/ceo_${e}.webp`),
  /* v17.8 주변 인물 8명 (ChatGPT로 그림, 실제 사람과 무관한 창작 얼굴) */
  ...['seonmin','youngwoo','dj','trainer','pd','stylist','fan','brand'].flatMap(m => ['normal','smile','surprise'].map(e => `art/npc_${m}_${e}.webp`)),
  ...['seonmin_sad','seonmin_think','seonmin_cheer','youngwoo_sad','youngwoo_think'].map(k => `art/npc_${k}.webp`),
  /* v17 배경 12장 (patch_P1_001~003, 1920×1080 → WebP) */
  ...['airport_departure','bakery_lab','car','convenience_store','festival_backstage','festival_stage','hotel_night','karaoke','meeting_room','overseas_city','park','restaurant',
  /* v17.2 배경 15곳 · 주요 장면 그림 22장 (자체 제작) */
  'dorm','office','practice','backstage','cafe','concert','stage','studio','recording','ytstudio','geoje','geoje_town','gyeongju','night','practice_night',
  /* v17.11 추가 배경 (ChatGPT로 그림) */
  'car_rain','osaka','themepark','workshop'].map(k => `art/bg_${k}.webp`),
  ...['first_meet','debut_team','debut','loveattack','firstwin','party','geoje','litmet','gyaru_live','gyaru_class','departure','overseas_stage','return_home','festival_singalong','cu_model','cu_release','concert','pulse',
  /* v17.7 장면 그림 8장 (ChatGPT로 그림) */
  'yoyo','dejavu','project326','anwon_start','runaway','reverse','prettygirl','epilogue',
  /* v17.11 새 이야기 장면 그림 (ChatGPT로 그림) */
  'withwin','mma','gayo','mama','lastnight','aaa','soldout','mbcent',
  /* v17.11 안원잘부·운전연수·라이브 장면 그림 (ChatGPT로 그림) */
  'osaka','trotbus','sleepover','themepark','carwash','dawn','livefirst','meradio',
  /* v17.11 광고 이야기 장면 그림 (ChatGPT로 그림) */
  'ad_pizza','ad_witch','ad_dragon','ad_rabbit','ad_cider','ad_folktale','ad_soccer','ad_yahotee',
  'birthday_woni','birthday_liv','birthday_minami','birthday_may','birthday_zena',
  /* v17.12 나머지 이야기 장면 그림: 목록은 data/scene-art.js */
  ...(window.RG_SCENE_ART || [])].map(k => `art/cg_${k}.webp`)]);
const OK = new Map(); SHIPPED.forEach(u => OK.set(u, true));
let redrawT = null;
/* v17.2: 목록(SHIPPED)에 없는 그림을 매번 찾느라 한 판에 700번 넘게 헛요청하던 것을 멈춤.
   새 그림을 넣어 시험할 때는 컴퓨터에서 파일로 열거나 '읽기 설정 > 새 그림 찾기'를 켜면 됨. 배포할 때는 SHIPPED 에 이름을 추가 */
const PROBE = location.protocol === 'file:' || lsGet('rescene-probe') === 1;
function probe(u, kind){
  if (OK.has(u)) return; if (!PROBE){ OK.set(u, false); return; } OK.set(u, 'p');
  const im = new Image();
  im.onload = () => { OK.set(u, true); clearTimeout(redrawT); redrawT = setTimeout(() => { if (kind === 'bg') drawBg(); else if (lastDS) _drawStage(...lastDS); }, 30); };
  im.onerror = () => OK.set(u, false);
  im.src = u;
}
function pick(list, kind){
  for (const u of list){ const s = OK.get(u); if (s === true) return u; if (s === undefined) probe(u, kind); }
  return null;
}
const EXF = { normal:['normal'], smile:['smile'], sad:['sad'], surprise:['surprise'], think:['think','normal'],
  wave:['wave','smile'], heart:['heart','smile'], cheer:['cheer','smile'],
  sing:['sing','smile'], dance:['dance','smile'], moved:['moved','smile'], wink:['wink','smile'] };
/* v17.4: 웃는 대사 중 인사·고마움·응원이 뚜렷한 것만 어울리는 포즈로 바꿔 보여 줌. 이야기 데이터의 표정 값은 그대로.
   포즈 그림은 평상복뿐이라, 연습복·무대 의상 등을 입은 장면에서는 그 옷의 웃는 얼굴이 나옴 (spriteList 순서) */
const POSES = [['wave', /안녕|곤방와|반가워|다녀올게|다녀왔|내일 봐|또 봐/], ['heart', /사랑|고마워|고맙|감사/], ['cheer', /가자!|할 수 있어|화이팅|파이팅|열심히 하|최고!|힘내|해낼/]];
/* v17.10: 무대 의상을 입은 멤버의 대사는 무대 포즈로. 앞에서부터 처음 맞는 것 하나. 이야기 데이터의 표정 값은 그대로 */
const STAGE_POSES = [
  ['moved', /고마|눈물|울어|울 것|진짜가 됐|안 무서워|기억할게|기억하자|기억날/],
  ['sing', /불러|노래/],
  ['dance', /가자|즐기자|놀자|다시 해 보자|끝까지 했|백 번|백한 번/],
  ['wink', /야호|안녕|리센느|반갑데이|타다이마|하지메|포즈|손 이렇게|최고|리더니까|기억해 줄/] ];
const onStage = () => !!S && wearFor(S.outfit) === 'stage';
function stagePose(e, t){
  if (!t || !(e === 'smile' || e === 'sad') || !(who === 'all' || MEM.includes(who)) || !onStage()) return null;
  const p = STAGE_POSES.find(x => x[1].test(t));
  return p && (e === 'smile' || p[0] === 'moved') ? p[0] : null;
}
window.RG_POSE = (e, t) => { const sp = stagePose(e, t); if (sp) return sp; if (e !== 'smile' || !t || /^["“]?…/.test(t)) return e; const p = POSES.find(x => x[1].test(t)); return p ? p[0] : e; };
function outfitKeys(){
  const o = S && S.outfit, e = S && S.era;
  const w = wearFor(o);
  if (w === 'stage') return [e, STAGE_ERA[stageEra()], 'stage'].filter(Boolean);
  if (!o || o === 'stage') return [e, w].filter(Boolean);
  return w && w !== o ? [o, w] : [o];
}
/* v17.3: 이야기에 의상이 따로 적혀 있지 않거나 전용 그림이 없는 의상일 때, 장소·시간·계절로 어울리는 옷을 고름.
   이야기 데이터와 저장 값(S.outfit)은 바꾸지 않고 보여 주는 그림만 정함 */
/* 무대 의상은 활동 시기에 맞춤: Deja Vu = 네이비 체크, PULSE 이후 = 순백 깃털, 나머지 = 프릴 */
const STAGE_ERA = { dejavu: 'stage_dejavu', pulse: 'stage_pulse' };
function stageEra(){ const d = S.wearDate || (S.cal && S.cal.date); return d && window.RG_CAL ? RG_CAL.eraAt(d) : S.era; }
const OUTDOOR = ['park','car_rain','themepark','night','geoje','geoje_town','gyeongju','car','airport_departure','convenience_store'];   // 해외 도시(대만)는 겨울에도 따뜻해서 뺌(v17.11)
function wearFor(o){
  if (!S) return null;
  if (o === 'stage' && ['office','dorm','night','meeting_room'].includes(S.bg)) return null;   // 앞 장면의 무대 의상이 회의실·숙소까지 이어지지 않게
  if (o === 'practice' || o === 'pajama' || o === 'stage' || o === 'winter') return o;
  if (o === 'festival') return 'stage';
  if (o && !['casual','trainee','airport'].includes(o)) return null;   // 거제·갸루 같은 전용 의상은 그 그림을 그대로(v17.9), 그림이 없는 멤버는 평상복으로
  const bg = S.bg, c = S.cal, date = S.wearDate || (c && c.date) || '', mon = date.slice(5, 7);
  if ((bg === 'practice' || bg === 'practice_night') && o !== 'casual') return 'practice';
  if (!o && ['stage','concert','festival_stage','backstage','festival_backstage'].includes(bg)) return 'stage';
  if (!o && bg === 'dorm' && c && c.slot === 3 && !S.replay) return 'pajama';
  if (['12','01','02'].includes(mon) && OUTDOOR.includes(bg)) return 'winter';
  return null;
}
/* 표정이 바뀔 때 깜빡이지 않게, 지금 입은 옷의 표정 그림을 미리 받아 둠 */
const WARM = new Set();
function warm(){
  if (!S || !S.on) return;
  S.on.forEach(id => { SHIPPED.forEach(u => { if (u.startsWith(`art/npc_${id}_`) && !WARM.has(u)){ WARM.add(u); new Image().src = u; } });
    if (!PORTRAIT.has(id)) return; ['normal','smile','sad','surprise','think','wave','heart','cheer',...(onStage() ? ['sing','dance','moved','wink'] : [])].forEach(x => { const u = pick(spriteList(id, x), 'ch'); if (u && !WARM.has(u)){ WARM.add(u); new Image().src = u; } }); });
}
function spriteList(id, ex){
  const exs = EXF[ex] || ['normal'], L = [];
  const AL = { may: { lit: 'met' }, liv: { met: 'lit' } };
  outfitKeys().map(k => (AL[id] && AL[id][k]) || k).forEach(k => exs.forEach(x => L.push(`art/${id}_${k}_${x}.png`, `art/${id}_${k}_${x}.webp`)));
  exs.forEach(x => L.push(`art/${id}_${x}.png`, `art/${id}_${x}.webp`));
  return L;
}
const _sd = sd;
sd = function(id, e){
  if (ART[id]) return _sd(id, e);
  if (PORTRAIT.has(id)){
    const u = pick(spriteList(id, e || 'normal'), 'ch') || `art/${id}_${(EXF[e]||['normal']).slice(-1)[0]}.webp`;
    // 의상·포즈 그림은 600px 이라 1.5배 밀도로 알려 평상복(400px)과 같은 크기로 보이게 함
    return `<img src="${u}"${/_(practice|stage|pajama|winter|geoje|gyaru|lit|met|japan|silla)_\w+\.webp$|_(think|wave|heart|cheer)\.webp$/.test(u) ? ` srcset="${u} 1.5x"` : ''} alt="${CH[id].name}">`;
  }
  if (id === 'ceo'){
    const ex = ['normal','smile','sad','surprise','think'].includes(e) ? e : e && EXF[e] ? 'smile' : 'normal';
    const u = pick([`art/ceo_${ex}.png`, `art/ceo_${ex}.webp`], 'ch') || `art/ceo_${ex}.webp`;
    return `<img src="${u}" alt="꾸대표">`;
  }
  return _sd(id, e);
};
/* v17.10: 전주가 흐르는 무대 장면에서는 다섯 명이 노래하고 춤추는 모습으로 */
const _sayStage = say;
say = function(name, text, color, narr){
  if (!name && /전주가 흐|처음보다 더 크게 울렸다/.test(text || '') && ['stage','concert','festival_stage'].includes(S.bg) && onStage()){
    const keep = S.exprs; S.exprs = { woni:'sing', liv:'dance', minami:'sing', may:'dance', zena:'sing' }; drawStage(); S.exprs = keep; }
  return _sayStage(name, text, color, narr);
};
let lastDS = null;
const _drawStage = drawStage;
drawStage = function(...a){ lastDS = a; _drawStage(...a); warm(); };

const FALL = (D.IMAGE && D.IMAGE.bgFallback) || {};
drawBg = function(){
  const k = S.bg, svgKey = BG[k] ? k : (FALL[k] && BG[FALL[k]] ? FALL[k] : 'office');
  const u = pick([`art/bg_${k}.png`, `art/bg_${k}.webp`], 'bg');
  $('bg').innerHTML = BG[svgKey] + (u ? `<img src="${u}" alt="">` : '');
  $('bg').style.background = BGCOL[svgKey] || '#ddd';
  SND.setMood({geoje:'warm',office:'warm',dorm:'warm',practice:'bright',studio:'bright',backstage:'bright',night:'night',stage:'stage'}[svgKey] || 'warm');
};
showCg = function(names){
  const list = []; String(names).split('|').forEach(n => list.push(`art/cg_${n}.png`, `art/cg_${n}.webp`));
  const u = list.find(x => OK.get(x) === true);
  if (u){ $('cg').innerHTML = `<img class="cgb" src="${u}" alt="" aria-hidden="true"><img src="${u}" alt="이벤트 그림">`; $('cg').hidden = false; unlockCg(names); return; }
  if (!PROBE){ list.forEach(x => OK.set(x, false)); $('cg').hidden = true; $('cg').innerHTML = ''; return; }
  $('cg').innerHTML = imgTag(list, '이벤트 그림', 'data-cg="1"'); $('cg').hidden = false;
  const img = $('cg').querySelector('img'); if (img) img.addEventListener('load', () => { OK.set(img.src.split('/').slice(-2).join('/'), true); unlockCg(names); }, { once: true });
};

/* ---------------- 2. 상태 · 메타 · 저장 ---------------- */
const _fresh = fresh;
fresh = function(){ return Object.assign(_fresh(), { era:'trainee', chem:{}, pairDone:[], epDone:[], replay:false, v:13 }); };
const META_KEY = 'rescene-meta', AUTO_KEY = 'rescene-save-auto', SLOT = i => 'rescene-save-' + i;
function lsGet(k){ try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch(_){ return null; } }
function lsSet(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch(_){ return false; } }
const META = Object.assign({ mem:[], cg:[], ach:[], mascot:[], ep:[], pair:[] }, lsGet(META_KEY) || {});
function saveMeta(){ lsSet(META_KEY, META); }
function addMeta(list, id){ if (!META[list].includes(id)){ META[list].push(id); saveMeta(); return true; } return false; }
function unlockCg(names){ addMeta('cg', String(names).split('|')[0]); }

function snapshot(){ return { t: Date.now(), label: S.day, era: S.era, scene: S.scene, S: JSON.parse(JSON.stringify(S)) }; }
let lastSnap = null;
function autosave(){ if (!S || !S.started || S.replay) return; lastSnap = snapshot(); lsSet(AUTO_KEY, lastSnap); }
function restore(snap){
  if (!snap || !snap.S) return toast('불러올 저장 데이터가 없어요');
  S = Object.assign(fresh(), snap.S); S.started = true;
  $('panel').hidden = true; closeMenu(); liveOff(); $('cg').hidden = true; $('choices').hidden = true;
  drawBg(); hud(); if (S.live && S.liveCfg) liveOn(S.liveCfg);
  step();
}
const _liveOn = liveOn;
liveOn = function(o){ S.liveCfg = o; _liveOn(o); };

/* 장(scene)별 활동 시기 */
const SCENE_ERA = { prologue:'trainee', trainee:'trainee', evaluation:'trainee', debut:'uhuh', debut_week:'uhuh', loveattack:'loveattack',
  glowup:'glowup', dejavu:'dejavu', lipbomb:'lipbomb', runaway:'runaway', anwon:'runaway', pretty:'prettygirl', firstwin:'prettygirl', pulse:'pulse' };
const _load = load;
load = function(scene){
  const ne = SCENE_ERA[scene];
  if (ne && S.era && ne !== S.era && S.queue && !S.replay) finishEra(S.era);
  if (ne) S.era = ne;
  if (scene === 'anwon') S.flags.anwonOpen = true;
  _load(scene);
};
function finishEra(id){
  if (addMeta('mem', id)){ const e = (D.ERAS||[]).find(x => x.id === id); if (e) toast(`🫧 추억 해금: ${e.title}`); }
  checkAch();
}

/* step 확장: 사용자 정의 노드(ext) + 자동 저장 */
const EXT = {};
const _step = step;
step = function(){
  if (S && S.queue && S.queue[0] && S.queue[0].ext){ const n = S.queue.shift(); (EXT[n.ext] || (() => step()))(n); return; }
  autosave();
  return _step();
};
EXT.epdir = n => { S.epDir = n.v; step(); };
EXT.chem = n => { const k = n.k; S.chem[k] = Math.min(100, (S.chem[k] || 0) + (n.v || 10)); if (!S.pairDone.includes(k)) S.pairDone.push(k); if (addMeta('pair', k)) toast(`💞 케미 이벤트 해금: ${D.PAIRS[k].name}`); checkAch(); step(); };
EXT.mascot = n => { if (addMeta('mascot', n.m)){ const M = D.MASCOTS[n.m]; toast(`${M.emoji} 레미니 수집: ${M.name}`); } checkAch(); step(); };
EXT.toTitle = () => { liveOff(); $('cg').hidden = true; S = fresh(); title(); };
EXT.finishEra = n => { finishEra(n.id); step(); };
EXT.epResult = n => showEpResult(n);
EXT.pulseEnd = () => showPulseEnd();

/* ---------------- 3. 업적 ---------------- */
const ACH = [
  ['debut', '데뷔조 완성', '다섯 명이 모두 모여 데뷔했어요', () => META.mem.includes('trainee')],
  ['uhuh', '첫 무대', 'UhUh 활동을 마쳤어요', () => META.mem.includes('uhuh')],
  ['albums', '활동 연대기', '앨범 활동 6개를 마쳤어요', () => META.mem.length >= 6],
  ['win', '첫 1위', 'Pretty Girl로 첫 1위의 순간을 함께했어요', () => META.mem.includes('prettygirl')],
  ['pulse', '지금의 리센느', 'PULSE 에필로그까지 봤어요', () => META.mem.includes('pulse')],
  ['pair3', '케미 탐험가', '케미 이벤트 3개를 봤어요', () => META.pair.length >= 3],
  ['pair10', '모든 조합', '10개 조합의 케미 이벤트를 모두 봤어요', () => META.pair.length >= 10],
  ['ep3', '안원잘부 구독자', '안원잘부 에피소드 3편을 찍었어요', () => META.ep.length >= 3],
  ['ep9', '안원잘부 정주행', '안원잘부 에피소드 9편을 모두 찍었어요', () => META.ep.length >= 9],
  ['mascot', '레미니 도감 완성', '레미니 5종을 모두 모았어요', () => META.mascot.length >= 5],
];
function checkAch(){
  ACH.forEach(([id, n, , ok]) => { if (ok() && addMeta('ach', id)) setTimeout(() => toast(`🏅 업적 달성: ${n}`), 900); });
}

/* ---------------- 4. 메뉴 ---------------- */
const css = document.createElement('style');
css.textContent = `
.menu{position:absolute;inset:0;z-index:12;background:rgba(32,24,42,.72);display:grid;place-items:center;padding:12px}
.menu[hidden]{display:none}
.msheet{background:var(--paper);border-radius:18px;width:min(720px,100%);max-height:100%;display:flex;flex-direction:column;overflow:hidden}
.mtabs{flex:none;display:flex;gap:4px;overflow-x:auto;padding:10px 10px 0;border-bottom:1px solid var(--line);scrollbar-width:none}
.mtabs button{border:0;background:none;padding:10px 12px;min-height:44px;border-radius:10px 10px 0 0;white-space:nowrap;font-family:var(--display);font-size:16px;color:var(--muted)}
.mtabs button.on{background:#f3ebff;color:var(--accent)}
.msub{flex:none;display:flex;flex-wrap:wrap;gap:6px;padding:10px 16px 0}.msub[hidden]{display:none}
.mbody{padding:14px 16px 18px;overflow:auto;display:grid;gap:12px}
.mbody h3{font-family:var(--display);font-weight:400;font-size:20px;margin:0}
.mclose{flex:none;margin:0 16px 14px;}
.mcard{border:1.5px solid var(--line);border-radius:14px;padding:12px;background:#fff;display:grid;gap:6px}
.mcard .head{display:flex;gap:10px;align-items:center}
.mcard .head img{width:56px;height:56px;object-fit:cover;object-position:top;border-radius:50%;background:#f3ebff;flex:none}
.mcard .head b{font-family:var(--display);font-weight:400;font-size:19px}
.kv{display:grid;grid-template-columns:72px 1fr;gap:4px 8px;font-size:14px;align-items:start}
.kv dt{color:var(--muted)} .kv dd{margin:0}
.tag{display:inline-block;font-size:11px;border-radius:999px;padding:1px 7px;margin-left:4px;vertical-align:1px;white-space:nowrap}
.tag-official{background:#e3f6ef;color:#1f7a63}.tag-fan{background:#fff3d6;color:#8a5a00}.tag-game{background:#efe8fb;color:#6a44b0}.tag-unverified{background:#f1f1f1;color:#777}
.grid2{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px}
.lock{opacity:.45}
.bar{height:8px;border-radius:4px;background:var(--line);overflow:hidden}.bar i{display:block;height:100%;background:var(--accent2)}
.slot{display:flex;gap:8px;align-items:center;justify-content:space-between;border:1.5px solid var(--line);border-radius:12px;padding:10px 12px;background:#fff;flex-wrap:wrap}
.slot .act{display:flex;gap:6px}
.mini,.pill{min-height:36px}
.btn44{min-height:44px}
.thumb{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:10px;background:#efe8fb;display:grid;place-items:center;color:var(--muted);font-size:13px}
@media (min-width:700px) and (min-height:700px){ .game{max-width:1180px;height:min(900px,100%)} .text{font-size:18px} }
@media (max-width:560px){ .hud .pill{font-size:12px;padding:4px 8px} .mbody{padding:12px} .kv{grid-template-columns:64px 1fr} }
`;
document.head.appendChild(css);

const menuEl = document.createElement('div');
menuEl.className = 'menu'; menuEl.id = 'menu'; menuEl.hidden = true;
menuEl.innerHTML = `<div class="msheet" role="dialog" aria-label="메뉴"><div class="mtabs" id="mtabs"></div><div class="msub" id="msub"></div><div class="mbody" id="mbody"></div><button class="go mclose" id="mclose">닫기</button></div>`;
$('game').appendChild(menuEl);
const TABS = [['member','멤버 도감'],['chem','케미'],['shows','골라 보기'],['memory','향기·추억'],['ach','업적'],['ends','결말'],['settings','읽기 설정'],['save','저장']];
const GROUPS = [['달력', ['calendar']], ['멤버', ['member','chem']], ['추억', ['cards','adcol','memory','ends','ach','replay']], ['이야기', ['shows','story']], ['저장·설정', ['save','settings','update']]];
let curTab = 'member';
const TABFN = {};
function openMenu(tab){ curTab = tab || curTab; renderMenu(); menuEl.hidden = false; SND.sfx && SND.sfx('page'); }
function closeMenu(){ menuEl.hidden = true; }
$('mclose').onclick = closeMenu;
menuEl.addEventListener('click', e => { if (e.target === menuEl) closeMenu(); });
function renderMenu(){
  // v17.2: 탭을 5묶음으로 정리. 묶음에 없는 새 탭은 마지막 묶음에 붙음
  const known = GROUPS.flatMap(g => g[1]);
  const G = GROUPS.map(([n, ks], i) => [n, ks.concat(i === GROUPS.length - 1 ? TABS.map(t => t[0]).filter(k => !known.includes(k)) : []).filter(k => TABS.some(t => t[0] === k))]).filter(g => g[1].length);
  const cur = G.find(g => g[1].includes(curTab)) || G[0]; if (!cur[1].includes(curTab)) curTab = cur[1][0];
  $('mtabs').innerHTML = G.map(([n, ks]) => `<button data-t="${ks[0]}" class="${ks===cur[1]?'on':''}">${n}</button>`).join('');
  $('msub').innerHTML = cur[1].map(k => `<button data-t="${k}" class="mini btn44 ${k===curTab?'on':''}">${TABS.find(t => t[0] === k)[1]}</button>`).join('');
  $('msub').hidden = cur[1].length < 2;
  menuEl.querySelectorAll('.mtabs button, .msub button').forEach(b => b.onclick = () => { curTab = b.dataset.t; renderMenu(); $('mbody').scrollTop = 0; });
  $('mbody').innerHTML = Object.assign({ member: tabMember, chem: tabChem, anwon: tabAnwon, memory: tabMemory, ach: tabAch, save: tabSave }, TABFN)[curTab]();
  bindMenu();
}
const fld = (label, f) => f ? `<dt>${label}</dt><dd>${Array.isArray(f[0]) ? f.map(x => `${x[0]}${tagChip(x[1])}`).join(' ') : `${f[0]}${tagChip(f[1])}`}</dd>` : '';
function tabMember(){
  return `<p class="fine">${['official','fan','game','unverified'].map(t => tagChip(t) + ' ' + TAGLONG[t]).join('<br>')}</p>
  <div class="grid2">${MEM.map(m => { const I = (D.MEMBERS||{})[m] || {}, M = (D.MASCOTS||{})[m];
    const got = META.mascot.includes(m);
    return `<div class="mcard"><div class="head">${sd(m,'smile')}<div><b style="color:${CH[m].color}">${CH[m].name}</b> <span class="fine">${I.en||''}</span><div class="fine">신뢰 ${S ? S.trust[m] : 0}</div></div></div>
      <dl class="kv">${fld('생일', I.birth)}${fld('출신', I.home)}${fld('MBTI', I.mbti)}${fld('합류', I.join)}${fld('역할', I.role)}${fld('자주 쓰는 말', I.words)}${fld('별명', I.nick)}
      <dt>성격</dt><dd>${I.persona||''}${tagChip('game')}</dd>
      ${M ? `<dt>레미니</dt><dd class="${got?'':'lock'}">${M.emoji} ${got ? `${M.name} (${M.animal})` : '??? · 생일 이벤트에서 수집'}${tagChip(M.tag)}</dd>` : ''}</dl></div>`; }).join('')}</div>
  <p class="fine">팬덤 이름: ${D.FANDOM ? D.FANDOM[0] + tagChip(D.FANDOM[1]) : ''}. 본명 같은 개인 정보는 게임에 쓰지 않아요.</p>`;
}
function tabChem(){
  const P = D.PAIRS || {};
  return `<p>스케줄을 고를 때 <b>듀오 스케줄</b>을 선택하면 두 멤버의 전용 이벤트가 열려요. 케미 수치는 게임 진행용 가상 수치예요. 실제 멤버 사이를 평가하는 값이 아니에요.</p>
  <div class="grid2">${Object.keys(P).map(k => { const [a,b] = k.split('+'), v = (S && S.chem[k]) || 0, got = META.pair.includes(k);
    return `<div class="mcard ${got?'':'lock'}"><b style="font-family:var(--display);font-weight:400;font-size:18px">${P[k].name}</b>${tagChip(P[k].tag)}
      <span class="fine">${nmx(a)} × ${nmx(b)}${P[k].also ? ` · 다른 이름: ${P[k].also}` : ''}</span><div class="bar"><i style="width:${v}%"></i></div>
      <span class="fine">${got ? '이벤트 봤어요' : '아직 못 본 이벤트'}</span></div>`; }).join('')}</div>`;
}
const epDay = d => d.replace(/-/g, '.');
function tabAnwon(){
  const C = D.CHANNEL || {}, onTitle = !S || !S.started || S.replay;
  return `<p><b>안원잘부</b>는 원이의 개인 유튜브 채널이에요. 아래 목록은 실제 영상이 공개된 순서이고${tagChip('fan')}, 게임 속 장면은 제목을 바탕으로 한 게임용 재구성이에요${tagChip('game')}.</p>
  <p><a href="${C.url}" target="_blank" rel="noopener">▶ 실제 안원잘부 채널에서 보기</a> · <a href="${D.OFFICIAL_CHANNEL}" target="_blank" rel="noopener">리센느 공식 채널</a></p>
  ${onTitle ? '' : '<p class="fine">게임 중에는 4장 이후 스케줄의 <b>안원잘부 촬영</b> 카드로 찍을 수 있어요. 타이틀 화면의 외전 메뉴에서는 언제든 바로 볼 수 있어요.</p>'}
  <div class="grid2">${(D.EPISODES||[]).map(ep => { const got = META.ep.includes(ep.id);
    return `<div class="mcard"><b style="font-family:var(--display);font-weight:400;font-size:17px">${ep.title}</b>
      <span class="fine">${epDay(ep.date)} 공개 · 출연 ${ep.cast.map(nmx).join(' · ')} ${got ? '· ✔ 촬영 완료' : ''}</span>
      ${onTitle ? `<button class="mini btn44" data-ep="${ep.id}">외전으로 보기</button>` : ''}</div>`; }).join('')}</div>
  <details><summary class="fine">달력 이야기로 나오는 다른 회차 (공개 순서)</summary><p class="fine">${(D.EPISODES_OTHER||[]).map(([d, t]) => `${epDay(d)} ${t}`).join('<br>')}</p></details>`;
}
function tabMemory(){
  return `<p>앨범 활동을 마치면 그 시기의 향기와 추억이 열려요. 향기 콘셉트는 조사 자료 기준이에요${tagChip('fan')}.</p>
  <div class="grid2">${(D.ERAS||[]).map(e => { const got = META.mem.includes(e.id), cgName = ERA_CG[e.id], cgOk = cgName && META.cg.includes(cgName);
    const pc = pick([`art/pc_${e.id}.png`, `art/pc_${e.id}.webp`, ...(cgName ? [`art/cg_${cgName}.png`, `art/cg_${cgName}.webp`] : [])]);
    return `<div class="mcard ${got?'':'lock'}">${got && pc ? `<img class="thumb" src="${pc}" alt="${e.title} 추억 그림">` : `<div class="thumb">${got ? '추억 그림 준비 중' : '🔒 활동을 마치면 열려요'}</div>`}
      <b style="font-family:var(--display);font-weight:400;font-size:18px">${e.title}</b><span class="fine">${e.date}${tagChip(e.tag)}</span>
      ${e.scent ? `<span>🫧 향기: ${got ? e.scent[0] : '???'}${tagChip(e.scent[1])}</span>` : ''}
      ${got && REPLAY[e.id] ? `<button class="mini btn44" data-replay="${e.id}">이 활동 다시 보기</button>` : ''}</div>`; }).join('')}</div>
  <p class="fine">다시 보기는 저장 데이터를 건드리지 않아요.</p>`;
}
function tabAch(){
  return `<div class="grid2">${ACH.map(([id, n, d]) => { const got = META.ach.includes(id);
    return `<div class="mcard ${got?'':'lock'}"><b style="font-family:var(--display);font-weight:400;font-size:17px">${got ? '🏅' : '🔒'} ${n}</b><span class="fine">${d}</span></div>`; }).join('')}</div>
  <p class="fine">레미니 ${META.mascot.length}/5 · 케미 ${META.pair.length}/10 · 안원잘부 ${META.ep.length}/${(D.EPISODES||[]).length} · 추억 ${META.mem.length}/${(D.ERAS||[]).length}</p>`;
}
const fmt = t => { const d = new Date(t); return `${d.getMonth()+1}/${d.getDate()} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`; };
function tabSave(){
  const auto = lsGet(AUTO_KEY), inGame = S && S.started && !S.replay;
  const row = (label, s, i) => `<div class="slot"><div><b>${label}</b><div class="fine">${s ? `${s.label || ''} · ${fmt(s.t)}` : '비어 있음'}</div></div>
    <div class="act">${i && inGame ? `<button class="mini btn44" data-save="${i}">여기에 저장</button>` : ''}${s ? `<button class="mini btn44" data-load="${i||'auto'}">불러오기</button>` : ''}${i && s ? `<button class="mini btn44" data-del="${i}">지우기</button>` : ''}</div></div>`;
  return `<p>대사를 넘길 때마다 <b>자동 저장</b>돼요. 중요한 순간은 수동 저장 칸에 따로 남겨 두세요. 저장은 이 브라우저에만 남아요.</p>
    ${row('자동 저장', auto, 0)}${lsGet('rescene-save-before') ? row('새로 시작하기 전', lsGet('rescene-save-before'), 0).replace('data-load="auto"', 'data-load="before"') : ''}${[1,2,3].map(i => row(`저장 칸 ${i}`, lsGet(SLOT(i)), i)).join('')}`;
}
function bindMenu(){
  const B = $('mbody');
  B.querySelectorAll('[data-save]').forEach(b => b.onclick = () => { const s = lastSnap || snapshot(); if (lsSet(SLOT(b.dataset.save), s)) toast('💾 저장했어요'); else toast('저장 공간이 부족해요'); renderMenu(); });
  B.querySelectorAll('[data-load]').forEach(b => b.onclick = () => { const k = b.dataset.load; restore(lsGet(k === 'auto' ? AUTO_KEY : k === 'before' ? 'rescene-save-before' : SLOT(k))); });
  B.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { try { localStorage.removeItem(SLOT(b.dataset.del)); } catch(_){} renderMenu(); });
  B.querySelectorAll('[data-ep]').forEach(b => b.onclick = () => { closeMenu(); playSide(epNodes(D.EPISODES.find(e => e.id === b.dataset.ep), true)); });
  B.querySelectorAll('[data-replay]').forEach(b => b.onclick = () => { closeMenu(); const r = REPLAY[b.dataset.replay]; S = fresh(); S.started = true; S.replay = true; S.trust = { woni:60, liv:60, minami:60, may:60, zena:60 }; S.skill = 70; S.fans = r[1]; $('panel').hidden = true; load(r[0]); });
}
const REPLAY = { trainee:['prologue',300], uhuh:['debut',3000], loveattack:['loveattack',8000], glowup:['glowup',9000], dejavu:['dejavu',10000], lipbomb:['lipbomb',11000], runaway:['runaway',12000], prettygirl:['pretty',60000], pulse:['pulse',90000] };
const ERA_CG = { trainee:'debut_team', uhuh:'debut', loveattack:'loveattack', dejavu:'dejavu', runaway:'runaway', prettygirl:'firstwin', pulse:'pulse' };
function playSide(nodes){
  S = fresh(); S.started = true; S.replay = true; S.era = 'runaway'; S.fans = 60000; S.trust = { woni:60, liv:60, minami:60, may:60, zena:60 };
  $('panel').hidden = true; S.queue = [...nodes, { ext:'toTitle' }]; step();
}

/* HUD 메뉴 버튼 */
const mb = document.createElement('button');
mb.className = 'pill'; mb.id = 'menuBtn'; mb.setAttribute('aria-label', '메뉴 열기'); mb.textContent = '📖 메뉴';
$('trustBtn').parentNode.insertBefore(mb, $('trustBtn'));
mb.onclick = () => openMenu();

/* ---------------- 5. 타이틀 확장 ---------------- */
const _title = title;
title = function(){
  _title();
  const auto = lsGet(AUTO_KEY);
  const start = $('startBtn');
  if (auto && auto.S){
    const c = document.createElement('button'); c.className = 'go'; c.id = 'contBtn';
    c.textContent = `이어하기 · ${auto.label || ''}`; start.parentNode.insertBefore(c, start);
    start.style.background = '#fff'; start.style.color = 'var(--accent)'; start.style.border = '2px solid var(--accent)';
    c.onclick = () => { SND.init(); restore(auto); };
  }
  const row = $('artBtn').parentNode;
  const side = document.createElement('button'); side.className = 'mini btn44'; side.textContent = '🎬 안원잘부 외전'; side.onclick = () => openMenu('shows');
  const book = document.createElement('button'); book.className = 'mini btn44'; book.textContent = '📖 도감·추억·업적'; book.onclick = () => openMenu('member');
  row.prepend(book); row.prepend(side);
  $('startBtn').onclick = () => { SND.init(); S = fresh(); S.started = true; $('panel').hidden = true; load('prologue'); };
};
/* 장 고르기 목록 확장 */
CHAPTERS.splice(0, CHAPTERS.length,
  ['prologue','1장 · 연습생'], ['debut','2장 · 데뷔 UhUh'], ['loveattack','3장 · LOVE ATTACK'],
  ['glowup','3-2 · Glow Up'], ['dejavu','3-3 · Deja Vu'], ['lipbomb','3-4 · lip bomb'], ['runaway','3-5 · Runaway'],
  ['anwon','4장 · 안원잘부'], ['pretty','5장 · Pretty Girl'], ['pulse','6장 · PULSE']);
const LV = { prologue:0, debut:1, loveattack:2, glowup:2, dejavu:2, lipbomb:3, runaway:3, anwon:3, pretty:4, pulse:4 };
const _startAt = startAt;
startAt = function(sc){ _startAt(sc, LV[sc] != null ? LV[sc] : 1); S.era = SCENE_ERA[sc] || S.era; if (['glowup','dejavu','lipbomb','runaway','anwon','pretty','pulse'].includes(sc)) S.flags.anwonOpen = ['anwon','pretty','pulse'].includes(sc); };

/* ---------------- 6. 스케줄 카드 확장 (듀오 · 안원잘부) ---------------- */
ACTS.duo = { n: '듀오 스케줄', d: '두 멤버 케미 이벤트 · 신뢰↑', f(){ S.cond = clamp(S.cond - 4); } };
ACTS.anwon = { n: '안원잘부 촬영', d: '원이 채널 에피소드 · 팬↑↑', f(){ S.cond = clamp(S.cond - 5); } };
const _openPick = openPick;
openPick = function(p){
  _openPick(p);
  const sheet = $('sheet'); const cards = sheet.querySelector('.cards');
  if (!cards || !sheet.querySelector('.card[data-k]') || sheet.innerHTML.includes('생일 이벤트')) return;
  const extra = ['duo']; if (S.flags.anwonOpen && !p.options.includes('vlog')) extra.push('anwon');
  extra.forEach(k => { const b = document.createElement('button'); b.className = 'card'; b.dataset.x = k;
    b.innerHTML = `<b>${ACTS[k].n}</b><span>${ACTS[k].d}</span>`; cards.appendChild(b);
    b.onclick = () => { ACTS[k].f(); SND.sfx('choice'); hud(); k === 'duo' ? openDuo(p) : openEpPick(p); }; });
};
function queueSide(p, label, nodes){
  const back = { day: S.day };
  S.queue.unshift({ day: `${p.label} · ${label}` }, ...nodes, { liveOff: true }, back);
  $('panel').hidden = true; step();
}
function openDuo(p){
  const P = D.PAIRS || {};
  $('sheet').innerHTML = `<div class="eyebrow">듀오 스케줄 · ${p.label}</div><h2>어떤 두 사람을 함께 보낼까요?</h2>
    <p class="fine">조합마다 전용 이벤트가 있어요. 케미는 게임 속 가상 수치예요.</p>
    <div class="cards">${Object.keys(P).map(k => { const [a,b] = k.split('+'); return `<button class="card" data-pk="${k}"><b>${P[k].name}${META.pair.includes(k)?' ✔':''}</b><span>${nmx(a)} × ${nmx(b)} · 케미 ${S.chem[k]||0}</span></button>`; }).join('')}</div>`;
  $('sheet').querySelectorAll('[data-pk]').forEach(b => b.onclick = () => { const k = b.dataset.pk; queueSide(p, `듀오 · ${P[k].name}`, duoNodes(k)); });
}
function openEpPick(p){
  const eps = D.EPISODES || [];
  $('sheet').innerHTML = `<div class="eyebrow">안원잘부 촬영 · ${p.label}</div><h2>이번 주 촬영 아이템은?</h2>
    <p class="fine">실제 영상 제목을 바탕으로 한 게임용 재구성이에요.</p>
    <div class="cards">${eps.map(e => `<button class="card" data-ep="${e.id}"><b>${e.title}${S.epDone.includes(e.id)?' ✔':''}</b><span>${epDay(e.date)} 공개 · 출연 ${e.cast.map(nmx).join(' · ')}</span></button>`).join('')}</div>`;
  $('sheet').querySelectorAll('[data-ep]').forEach(b => b.onclick = () => { const ep = eps.find(e => e.id === b.dataset.ep); openGuest(p, ep); });
}
function openGuest(p, ep){
  const rest = MEM.filter(m => !ep.cast.includes(m));
  $('sheet').innerHTML = `<div class="eyebrow">안원잘부 · 출연 멤버 정하기</div><h2>${ep.title}</h2>
    <p>고정 출연: ${ep.cast.map(nmx).join(' · ')}. 게스트로 한 명 더 부를까요?</p>
    <div class="cards">${rest.map(m => `<button class="card" data-g="${m}"><b>${nmx(m)} 게스트</b><span>${GUEST[m][0]}</span></button>`).join('')}<button class="card" data-g=""><b>게스트 없이</b><span>고정 멤버끼리 오붓하게</span></button></div>`;
  $('sheet').querySelectorAll('[data-g]').forEach(b => b.onclick = () => queueSide(p, `안원잘부 · ${ep.title}`, epNodes(ep, false, b.dataset.g || null)));
}

/* ---------------- 7. 에피소드 · 결과 화면 ---------------- */
const GUEST = {
  woni:   ['진행 담당 맏이', '자, 게스트로 왔지만 진행은 제가 합니다! 오이쉬에~'],
  liv:    ['리액션 장인', '너도? 나도! 저도 껴 주세요~ 저 리액션은 자신 있어요!'],
  minami: ['당당한 갸루 마인드', '게스트 미나미 등장! 당당하게, 야호~'],
  may:    ['한마디 정리 담당', '조용히 있다가 결정적인 한마디만 하고 갈게요.'],
  zena:   ['사투리 폭탄 막내', '아니이~ 저 진짜 조용히 있으려 했는데요.'],
};
const EPI = {
  bear: { lines: [
      { s:'woni', e:'smile', t:'오늘은 원이의 팁! 주제는… 곰을 만났을 때 대처법입니다!' },
      { s:'woni', e:'think', t:'산을 걷다 보면 곰을 만날 수 있습니다. …저는 만난 적 없습니다. 그래도 알려 드리겠습니다.' } ],
    c: [ { t:'"자료 화면처럼 진지하게 가자"', v:1.1, then:[{ s:'woni', e:'normal', t:'당황하지 말고, 뛰지 말고, 조용히 뒤로. …저 지금 안내 방송 같죠? 한 번도 안 웃었어요.' }] },
         { t:'"대표님한테 곰 탈 씌워서 실습하자"', v:1.4, then:[{ s:'ceo', e:'surprise', on:['woni','ceo'], t:'…저요? 이거 진짜 써야 돼요?' }, { s:'woni', e:'smile', t:'대표님 곰이다! 여러분, 천천히 뒷걸음질~' }] } ],
    cm: ['곰 대처법을 이렇게 즐겁게 배울 줄은', '대표님 곰 탈 레전드ㅋㅋㅋ', '원이 진행 실력 무엇'] },
  yankee: { lines: [
      { s:'minami', e:'smile', t:'언니, 오늘은 옛날 일본 양키의 하루! 언니는 남자 양키, 저는 여자 양키 할게요.' },
      { s:'woni', e:'think', t:'어깨를 이래 숙이고, 턱은 들고… 허리가 먼저 양키가 됐다. 아야야.' },
      { s:'minami', e:'smile', t:'양키는 돈이 없어요. 그래서 싼 식당에서 제일 싼 거 하나 시키고 하루 종일 앉아 있어요!' } ],
    c: [ { t:'"원이가 혀 굴리는 말투 도전"', v:1.35, then:[{ s:'woni', e:'smile', t:'어르르… 어이, 거기! …됐나? 이거 거제에서 친구 부를 때랑 똑같은데?' }, { s:'minami', e:'surprise', t:'언니, 재능 있어요! 근데 방금 순찰차 지나갔어요. 숨어요!' }] },
         { t:'"양키의 의리를 보여 주기"', v:1.15, then:[{ s:'minami', e:'normal', t:'약한 사람은 절대 안 건드려요. 친구가 제일 중요하고요. 노래방에서도 친구 노래는 끝까지 들어요.' }, { s:'woni', e:'smile', t:'뭐고, 착한 사람들이네. 옷만 무서웠네.' }] } ],
    cm: ['원이 자세 왜 저렇게 잘 어울려ㅋㅋ', '순찰차 보고 숨는 양키라니', '의리 하나는 인정'] },
  yaho: { lines: [
      { t:'도쿄 시부야. 사람이 물결처럼 오가는 거리에 갸루 차림의 두 사람이 섰다.' },
      { s:'minami', e:'smile', t:'언니, 갸루의 하루는 여기서 시작이에요! 스티커 사진 찍고, 감자튀김 하나로 몇 시간 떠들고!' },
      { s:'woni', e:'surprise', t:'근데 요즘 사람들도 진짜 "야호"라고 하나? 나 거제에서만 하는 줄 알았다.' } ],
    c: [ { t:'"진짜 갸루를 찾아 직접 물어보자"', v:1.35, then:[{ t:'(게임 속 장면) 반짝이는 손톱을 한 사람이 웃으며 손을 흔들었다. 돌아온 인사는 "야호~"였다.' }, { s:'woni', e:'smile', t:'한다! 진짜로 한다! 미나미야, 니 말이 맞았다!' }, { s:'minami', e:'smile', t:'그동안 안 믿었어요, 언니?' }] },
         { t:'"해 지기 전까지 쇼핑 타임"', v:1.2, then:[{ s:'woni', e:'surprise', t:'잠깐, 이거 다 내가 산 거가? 봉투가 와 여섯 개고?' }, { s:'minami', e:'normal', t:'갸루도 해 지면 집에 가요. 언니 지갑도 이제 집에 보내 줘요.' }] } ],
    cm: ['시부야 한복판에서 거제 야호', '원이 봉투 여섯 개ㅋㅋㅋ', '갸루도 귀가 시간은 지킨다'] },
  comment: { lines: [
      { s:'liv', e:'smile', t:'여러분, 저희 둘한테도 스케줄이 생겼어요! 이게 무슨 일이야! 너도 놀랐지? 나도 놀랐어!' },
      { s:'may', e:'normal', t:'댓글을 읽는 날이에요. 언니, 숨은 쉬고 말해 주세요.' },
      { s:'liv', e:'smile', t:'오늘 제 개그가 트럭처럼 들어갈 거예요. 빵빵!' },
      { s:'may', e:'normal', t:'…차선 지켜 주세요.' } ],
    c: [ { t:'"메이가 리브 개그를 한 번만 받아 주기"', v:1.35, then:[{ s:'may', e:'think', t:'하… 하하. 재밌다. …했어요. 이제 다음 댓글 읽을게요.' }, { s:'liv', e:'surprise', t:'방금 웃었어! 다들 봤죠? 이거 캡처해 주세요!' }] },
         { t:'"둘이 묶어서 부르는 댓글 읽기"', v:1.2, then:[{ s:'liv', e:'normal', t:'"둘은 붙어 있어야 재밌어요." …메이야, 우리 떨어지면 안 되겠다.' }, { s:'may', e:'smile', t:'조금 부담스러운데요. 틀린 말은 아니라서 반박은 안 할게요.' }] } ],
    cm: ['둘이 온도 차이 최고', '메이가 웃어 준 날 기념일', '벌써 끝이에요? 더 해 줘요'] },
  wearere: { lines: [
      { t:'동네 카페. 리브와 메이가 처음으로 이 채널의 카메라 앞에 앉았다.' },
      { s:'liv', e:'smile', t:'안녕하세요! 저희도… 리센느입니다! 메이야, 우리 연습생 때처럼 하루 보내 보자!' },
      { s:'may', e:'normal', t:'연습생 때는 언니가 더 조용했던 것 같은데요. 기억이 잘못됐나 봐요.' } ],
    c: [ { t:'"맛집 투어 브이로그로 가자"', v:1.3, then:[{ s:'liv', e:'smile', t:'한 입 먹고 리액션! 우와아! 메이야, 너도!' }, { s:'may', e:'normal', t:'맛있어요. …끝이에요. 진짜 맛있으면 말이 짧아져요.' }] },
         { t:'"채널 주인에게 허락받으러 가자"', v:1.4, then:[{ s:'woni', e:'normal', on:['liv','may','woni'], t:'두 분, 제 채널에 어떤 도움을 줄 수 있죠? 간단하게 말씀해 주세요.' }, { s:'liv', e:'surprise', t:'가, 간단하게요? 저 그건 제일 못하는데!' }, { s:'may', e:'smile', t:'그건 제가 할게요. 합격시켜 주세요.' }] } ],
    cm: ['리브 메이 조합 더 보여 주세요', '"저희도 리센느입니다" 서러움ㅋㅋㅋ', '리트와 메트 최고'] },
  minami1: { lines: [
      { t:'일본 치바, 미나미네 집. 화려한 갸루 옷을 갈아입은 미나미가 현관에 무릎을 꿇었다.' },
      { s:'minami', e:'normal', t:'신발은 이렇게 앞코를 맞춰 두는 거예요. 언니 것도 해 뒀어요.' },
      { s:'woni', e:'surprise', t:'누구세요…? 아까 야호 하던 그 갸루 어디 갔노?' } ],
    c: [ { t:'"미나미의 서예 실력 보기"', v:1.35, then:[{ t:'붓을 든 순간 방이 조용해졌다. 팔 년을 배운 글씨였다.' }, { s:'minami', e:'normal', t:'언니도 써 볼래요? 좋아하는 말로.' }, { s:'woni', e:'smile', t:'그럼 나는 이거다. 거, 제. …획이 바다처럼 출렁거리네.' }, { s:'minami', e:'smile', t:'마음은 만점이에요. 글씨는… 음, 마음은 만점이에요!' }] },
         { t:'"밥상 예절 배워 보기"', v:1.2, then:[{ s:'minami', e:'normal', t:'젓가락은 옆으로 눕혀 놓아요. 그리고 두 손 모으고.' }, { s:'woni', e:'think', t:'니 숙소에서는 안 그랬다이가. 그동안 와 숨겼노.' }, { s:'minami', e:'smile', t:'안 숨겼어요. 아무도 안 물어봤어요!' }] } ],
    cm: ['갸루 옷 벗으니 다른 사람', '글씨 진짜 예쁘다', '아무도 안 물어봤어요ㅋㅋㅋ'] },
  minami2: { lines: [
      { t:'미나미가 다녔던 학교 앞. 오늘은 원이도 세일러복 차림이다.' },
      { s:'minami', e:'smile', t:'저 여기서 매일 이 길로 다녔어요. 언니랑 같이 걸으니까 이상해요.' },
      { s:'woni', e:'smile', t:'니 학교 다닐 때 친구 많았나? 조용했다 캤잖아.' } ],
    c: [ { t:'"관악부에서 지휘해 보기"', v:1.3, then:[{ t:'원이가 지휘봉을 들자 악기 소리가 한꺼번에 쏟아졌다.' }, { s:'woni', e:'surprise', t:'우와, 내 손 따라온다! 근데 이거 어떻게 끝내노? 미나미야, 어떻게 끝내노!' }] },
         { t:'"선생님과 친구들 만나기"', v:1.25, then:[{ t:'복도에서 미나미를 부르는 목소리가 끊이지 않았다. 원이는 몇 걸음 뒤에서 가만히 보고 있었다.' }, { s:'woni', e:'sad', t:'이렇게 좋은 사람들 두고 혼자 왔구나. …니 진짜 대단하다.' }, { s:'minami', e:'normal', t:'혼자 아니었어요. 한국 가니까 언니가 있었잖아요.' }] } ],
    cm: ['지휘 끝내는 법 모르는 원이', '미나미 친구 많았네!', '마지막에 같이 울었어요'] },
  gyeongju: { lines: [
      { t:'이른 아침 기차를 타고 경주로. 역에 내리자 제나의 걸음이 조금 빨라졌다.' },
      { s:'zena', e:'smile', t:'언니야, 여기서부터는 내가 공주고 언니가 하인이다. 짐 들어라.' },
      { s:'woni', e:'smile', t:'예, 마마. 근데 연습생 때는 낯 가려서 말도 못 하던 분이 많이 크셨네?' },
      { s:'zena', e:'surprise', t:'그 얘기는 카메라 끄고 해라!' } ],
    c: [ { t:'"공주님 밥상 체험"', v:1.4, then:[{ t:'놋그릇이 끝없이 나왔다. 하인 자리에는 물 한 잔이 놓였다.' }, { s:'woni', e:'sad', t:'마마… 소인도 배가 고픕니다…' }, { s:'zena', e:'smile', t:'한 입만 준다. 대신 "마마" 열 번 해라.' }] },
         { t:'"무덤 발굴 현장 구경"', v:1.2, then:[{ t:'천 년 전 흙을 붓으로 살살 털어 내는 사람들. 두 사람도 목소리를 낮췄다.' }, { s:'zena', e:'normal', t:'진짜 공주도 내 나이였을까? …갑자기 별명이 무겁다.' }, { s:'woni', e:'normal', t:'무거우면 같이 들면 되지. 내가 하인이라매.' }] } ],
    cm: ['하인 원이 연기 대상', '공주님 한 입만 주세요', '마지막 대화에서 찡했어요'] },
  unaired: { lines: [
      { s:'woni', e:'smile', t:'오늘은 그동안 못 보여 드린 미방분 대방출!' },
      { s:'minami', e:'surprise', t:'언니, 자전거 못 타는 것도 나가요?!' },
      { s:'woni', e:'surprise', t:'잠깐. 그거는 빼자. 차는 되는데 자전거는 와 안 되는지 나도 모른다.' },
      { s:'zena', e:'smile', t:'아니이~ 그게 제일 재밌는데! 무조건 넣어야 된다.' } ],
    c: [ { t:'"자전거 장면은 꼭 넣자"', v:1.35, then:[{ t:'두 바퀴가 세 번 구르고 멈췄다. 화면 가득 원이의 비명과 미나미의 웃음소리가 담겼다.' }, { s:'woni', e:'sad', t:'매니저님… 저랑 오래 보실 거잖아요…' }] },
         { t:'"거제 엄마께 갸루 인사한 장면을 넣자"', v:1.2, then:[{ s:'minami', e:'smile', t:'어머님이 저한테 똑같이 "야호" 해 주셨어요! 제일 잘하셨어요!' }, { s:'woni', e:'smile', t:'우리 엄마 나보다 낫더라.' }] } ],
    cm: ['미방분이 본편보다 웃김', '운전은 되는데 자전거는 안 되는 사람', '이런 거 매주 올려 줘요'] },
};
function epNodes(ep, side, guest){
  const E = EPI[ep.id]; const on = [...ep.cast, ...(guest ? [guest] : [])];
  const prev = S ? S.outfit : null;
  return [
    { day: `안원잘부 · ${ep.title}`, bg: ep.bg, on, outfit: ep.outfit },
    { t: `[안원잘부] "${ep.title}" 촬영 시작. 카메라 불이 빨갛게 켜졌다.` },
    ...E.lines,
    ...(guest ? [{ s: guest, e: 'smile', t: GUEST[guest][1] }] : []),
    { c: E.c.map(o => ({ t: o.t, fx: { trust: Object.fromEntries(on.map(m => [m, 2])) }, then: [{ ext: 'epdir', v: o.v }, ...o.then] })) },
    { ext: 'epResult', id: ep.id, guest },
    { outfit: prev },
  ];
}
function showEpResult(n){
  const ep = D.EPISODES.find(e => e.id === n.id), E = EPI[n.id];
  const views = Math.round((60000 + S.fans * 1.2) * (S.epDir || 1) * (0.8 + Math.random() * 0.5) / 100) * 100;
  const fans = Math.round(views / 60);
  S.fans += fans; S.epDone.includes(n.id) || S.epDone.push(n.id); addMeta('ep', n.id); checkAch(); hud();
  const nick = () => NICKS[Math.floor(Math.random() * NICKS.length)];
  const cm = [...E.cm, ...(n.guest ? [`${nmx(n.guest)} 게스트 대박`] : [])];
  $('sheet').innerHTML = `<div class="eyebrow">안원잘부 · 촬영 결과 <span class="tag tag-game">게임 수치</span></div><h2>${ep.title}</h2>
    <div class="res"><div><span class="label">조회수</span><b>${views.toLocaleString('ko-KR')}</b></div><div><span class="label">새 팬</span><b>+${fans.toLocaleString('ko-KR')}</b></div></div>
    <div class="clues">${cm.map(c => `<div class="bottle"><i>💬</i><div><b>${nick()}</b><small>${c}</small></div></div>`).join('')}</div>
    <p class="fine">조회수와 댓글은 게임 속 가상 수치예요. <a href="${D.CHANNEL.url}" target="_blank" rel="noopener">실제 안원잘부 채널에서 영상 찾아보기 ▶</a></p>
    <button class="go" id="epNext">계속</button>`;
  $('panel').hidden = false; SND.sfx('ok');
  $('epNext').onclick = () => { $('panel').hidden = true; S.epDir = 1; step(); };
}

/* ---------------- 8. 2인 케미 이벤트 (게임 창작) ---------------- */
const DUO = {
  'woni+liv': { bg:'practice', lines:[
      { s:'liv', e:'smile', t:'원이 언니, 오늘 둘이 우아하게 연습하래요. 우아즈니까!' },
      { s:'woni', e:'smile', t:'우아하게? 좋아, 오늘은 발레 하듯이 턴 연습이다.' },
      { s:'liv', e:'surprise', t:'언니… 그거 우아한 게 아니라 팽이 같아요.' } ],
    c:[ { t:'"둘이 거울 앞에서 표정 연습"', then:[{ s:'woni', e:'smile', t:'리브 표정 진짜 풍부하다. 나도 배워야겠어.' }] },
        { t:'"리브가 원이에게 고민 털어놓기"', then:[{ s:'liv', e:'sad', t:'저 가끔 분위기 띄우느라 지칠 때 있어요.' }, { s:'woni', e:'smile', t:'그럴 땐 나한테 넘겨. 맏이가 괜히 있냐.' }] } ] },
  'woni+minami': { bg:'geoje', outfit:'geoje', cg:'geoje', lines:[
      { t:'원이의 고향, 거제 방파제. 바닷바람이 분다.' },
      { s:'minami', e:'smile', t:'언니, 여기 진짜 예쁘다! 야호~ 해도 돼요?' },
      { s:'woni', e:'smile', t:'당연하지. 여기선 다 같이 외치는 거야. 거제!' } ],
    c:[ { t:'"신발을 바꿔 신고 걸어 보기"', then:[{ t:'두 사람은 신발을 한 짝씩 바꿔 신고 방파제를 걸었다.' }, { s:'minami', e:'smile', t:'발은 다른데 걸음은 똑같네!' }] },
        { t:'"컵라면 먹으며 연습생 시절 이야기"', then:[{ s:'woni', e:'normal', t:'우리 둘이 제일 먼저 연습생이었잖아. 그때 기억나?' }, { s:'minami', e:'smile', t:'네. 언니가 처음 왔을 때 저 진짜 기뻤어요.' }] } ] },
  'woni+may': { bg:'dorm', lines:[
      { s:'woni', e:'smile', t:'메이야, 이리 와 봐. 볼 좀 만지자.' },
      { s:'may', e:'normal', t:'언니, 쪼물딱즈라는 이름은 이렇게 생긴 거군요.' },
      { s:'woni', e:'smile', t:'너무 말랑해서 그래! 내 탓 아님!' } ],
    c:[ { t:'"메이가 원이에게 진지하게 반격"', then:[{ s:'may', e:'smile', t:'그럼 저도. (원이 볼을 꾹) …언니도 말랑하네요. 인정.' }] },
        { t:'"둘이 같이 야식 만들기"', then:[{ s:'may', e:'normal', t:'라면 물은 550ml. 정확해야 맛있어요.' }, { s:'woni', e:'surprise', t:'눈대중 아니었어?' }] } ] },
  'woni+zena': { bg:'office', lines:[
      { s:'zena', e:'normal', t:'원이 언니… 내 오늘 인터뷰 무섭다.' },
      { s:'woni', e:'smile', t:'맏이랑 막내가 같이 가는데 뭐가 무서워. 맏막즈 출동이다.' } ],
    c:[ { t:'"원이가 대답을 먼저 해 주기"', then:[{ s:'woni', e:'smile', t:'제나는요, 말은 적어도 생각이 깊어요. 그쵸?' }, { s:'zena', e:'smile', t:'…네. 언니가 그렇다면 그런 거예요.' }] },
        { t:'"제나가 사투리로 대답해 보기"', then:[{ s:'zena', e:'smile', t:'저는요, 리센느가 억수로 좋습니다!' }, { s:'woni', e:'smile', t:'오~ 거제랑 경주, 경상도 연합이다!' }] } ] },
  'liv+minami': { bg:'dorm', lines:[
      { s:'minami', e:'smile', t:'리브야, 우리 06즈 회의하자!' },
      { s:'liv', e:'smile', t:'안건은? 너도? 나도! 둘 다 배고프다?' },
      { s:'minami', e:'smile', t:'정답! 동갑끼리는 말 안 해도 통해.' } ],
    c:[ { t:'"서로 화장해 주기"', then:[{ s:'liv', e:'surprise', t:'미나미, 이거 갸루 메이크업 아니야? 눈이 두 배가 됐어!' }, { s:'minami', e:'smile', t:'당당하게! 지금 제일 예뻐!' }] },
        { t:'"서로에게 고마운 점 말하기"', then:[{ s:'minami', e:'normal', t:'리브는 내가 한국어 틀려도 절대 안 놀려. 그게 고마워.' }, { s:'liv', e:'sad', t:'…갑자기 감동 주지 마.' }] } ] },
  'liv+may': { bg:'ytstudio', outfit:'lit', cg:'litmet', lines:[
      { s:'liv', e:'smile', t:'오늘은 리트와 메트! 둘이 예능 미니게임 붙어 보자!' },
      { s:'may', e:'normal', t:'좋아요. 저는 질 생각이 없어요.' } ],
    c:[ { t:'"리브가 후반에 몰아서 역전하기"', then:[{ t:'초반엔 메이가 앞서갔다. 그런데 마지막 판, 리브가 내리 이겼다.' }, { s:'may', e:'surprise', t:'…후반에 갑자기 강해지는 거 반칙 아니에요?' }] },
        { t:'"메이가 차분하게 전략으로 이기기"', then:[{ s:'may', e:'smile', t:'규칙을 끝까지 읽은 사람이 이깁니다.' }, { s:'liv', e:'surprise', t:'규칙이 뒷장에 더 있었어?!' }] } ] },
  'liv+zena': { bg:'dorm', lines:[
      { s:'liv', e:'smile', t:'제나야, 젤리 먹을래? 젤리즈니까!' },
      { s:'zena', e:'smile', t:'아니이~ 이름 때문에 먹는 거예요? 근데 주세요.' } ],
    c:[ { t:'"숙소에서 같이 베이킹"', then:[{ s:'liv', e:'smile', t:'(게임 설정) 쿠키 반죽은 내가, 모양은 제나가!' }, { s:'zena', e:'smile', t:'경주 첨성대 모양으로 만들어 볼게요.' }] },
        { t:'"제나가 리브에게 고민 상담"', then:[{ s:'zena', e:'normal', t:'언니는 낯 안 가려서 부러워요.' }, { s:'liv', e:'smile', t:'나도 처음엔 떨었어. 너도 곧 그렇게 돼.' }] } ] },
  'minami+may': { bg:'practice', lines:[
      { s:'minami', e:'smile', t:'메이, 오늘은 내가 일본어 특강 해 줄게!' },
      { s:'may', e:'normal', t:'메미즈 특강이요? 필기할게요.' } ],
    c:[ { t:'"일본어 미니 퀴즈"', then:[{ s:'minami', e:'smile', t:'"맛있다"는 일본어로?' }, { s:'may', e:'smile', t:'오이시. …원이 언니 버전은 오이쉬에.' }, { s:'minami', e:'smile', t:'정답! 둘 다 정답!' }] },
        { t:'"메이가 미나미에게 한국어 사자성어 알려 주기"', then:[{ s:'may', e:'normal', t:'유비무환. 준비하면 걱정이 없다.' }, { s:'minami', e:'surprise', t:'멋있다! 갸루 마인드랑 반대야!' }] } ] },
  'minami+zena': { bg:'dorm', outfit:'gyaru', lines:[
      { s:'minami', e:'smile', t:'제나, 오늘은 갸루 변신이다!' },
      { s:'zena', e:'surprise', t:'제가요? 신라공주가 갸루가 되면… 그건 뭐예요?' },
      { s:'minami', e:'smile', t:'신라갸루! 제나미 합체!' } ],
    c:[ { t:'"갸루 포즈 따라 하기"', then:[{ s:'zena', e:'smile', t:'(브이 포즈) …아니이, 생각보다 재밌는데?' }] },
        { t:'"제나가 사투리 갸루 대사 만들기"', then:[{ s:'zena', e:'smile', t:'당당하게 살아야 된데이!' }, { s:'minami', e:'smile', t:'최고! 그게 갸루야!' }] } ] },
  'may+zena': { bg:'practice_night', lines:[
      { t:'연습이 끝난 밤. 08년생 둘만 연습실에 남았다.' },
      { s:'zena', e:'normal', t:'메이야, 우리 막내즈잖아. 언니들 깜짝 선물 준비할래?' },
      { s:'may', e:'smile', t:'좋아. 예산은 얼마야? 계획부터 짜자.' } ],
    c:[ { t:'"편지 쓰기"', then:[{ s:'may', e:'normal', t:'한 사람당 세 줄. 짧아야 진심이 보여.' }, { s:'zena', e:'smile', t:'세 줄이면 나 사투리로 쓸래.' }] },
        { t:'"둘이 안무 영상 찍어서 선물"', then:[{ s:'zena', e:'smile', t:'언니들 안무를 우리가 바꿔서 춰 보자!' }, { s:'may', e:'surprise', t:'원이 언니 파트는 네가 해. 난 자신 없어.' }] } ] },
};
function duoNodes(k){
  const E = DUO[k], [a, b] = k.split('+'), prev = S.outfit;
  return [
    { bg: E.bg, on: [a, b], ...(E.outfit ? { outfit: E.outfit } : {}), ...(E.cg ? {} : {}) },
    { t: `듀오 스케줄 · ${D.PAIRS[k].name}. (게임용 창작 에피소드)` },
    ...E.lines.map((l, i) => i === E.lines.length - 1 && E.cg ? { ...l, cg: E.cg } : l),
    { c: E.c.map(o => ({ t: o.t, fx: { trust: { [a]: 3, [b]: 3 }, team: 2 }, then: o.then })) },
    { cg: false, ext: undefined },
    { ext: 'chem', k, v: 15 },
    { outfit: prev },
  ];
}

/* ---------------- 9. 생일 이벤트에 레미니 수집 연결 ---------------- */
if (typeof openBday === 'function'){
  const _ob = openBday;
  openBday = function(m, p){
    _ob(m, p);
    $('sheet').querySelectorAll('.card').forEach(b => { const h = b.onclick; b.onclick = () => { h(); const i = S.queue.findIndex(n => n.pick); if (i >= 0) S.queue.splice(i, 0, { ext: 'mascot', m }); }; });
  };
}

/* ---------------- 10. 스토리 확장 ---------------- */
/* 1장: 연습생이 한 명씩 합류 (합류 시기는 조사 자료 기준, 장면과 대사는 게임 창작) */
SCRIPT.prologue = [
  { chapter: '1장 · 연습생 시절', sub: '2022년, 작은 연습실에서 한 명씩' },
  { day: '2022년', bg: 'office', on: ['ceo'], outfit: 'trainee' },
  { t: '작은 기획사의 신입 매니저. 오늘 처음으로 연습생을 맡게 됐다.' },
  { s: 'ceo', e: 'smile', t: '어서 와요. 지금은 연습생이 딱 한 명이에요. 일본에서 온 친구죠.' },
  { s: 'ceo', e: 'think', t: '앞으로 한 명씩 늘어날 거예요. 이 팀이 어떻게 완성되는지, 처음부터 곁에서 봐 줘요.' },
  { c: [ { t: '"열심히 하겠습니다!"', then: [{ s: 'ceo', e: 'smile', t: '좋아요. 그런데 기억해요. 성과보다 사람이 먼저예요.' }] },
         { t: '"아이들이 편하게 기댈 수 있는 매니저가 될게요."', fx: { trustAll: 3 }, then: [{ s: 'ceo', e: 'smile', t: '바로 그 마음이에요.' }] } ] },
  { bg: 'practice', on: ['minami'], cg: 'first_meet', t: '넓은 연습실에 한 사람. 거울 앞에서 같은 동작을 몇 번이고 반복하고 있다.' },
  { s: 'minami', e: 'surprise', t: '아! 안녕하세요! 미나미예요. 일본 치바에서 왔어요!' },
  { s: 'minami', e: 'smile', t: '한국어는 아직 조금 서툴러요. 그래도 춤은 당당하게 할 수 있어요!' },
  { c: [ { t: '"혼자 연습하면 외롭지 않아?"', fx: { trust: { minami: 4 } }, then: [{ s: 'minami', e: 'sad', t: '…조금요. 그래서 거울 보고 말 걸어요. 거울 속 미나미랑 친해졌어요.' }] },
         { t: '"한국어 연습 상대 해 줄게."', fx: { trust: { minami: 5 } }, then: [{ s: 'minami', e: 'smile', t: '진짜요? 그럼 오늘 단어는… "매니저님"! 외웠어요!' }] } ] },
  { cg: false, day: '2022년 12월', bg: 'practice', on: ['minami', 'woni'], t: '겨울. 두 번째 연습생이 문을 열고 들어왔다.' },
  { s: 'woni', e: 'smile', t: '안녕하세요! 원이입니다, 잘 부탁드립니다! 거제에서 왔어요!' },
  { s: 'minami', e: 'smile', t: '거제? 바다 있는 곳? 나도 바다 좋아해요!' },
  { s: 'woni', e: 'smile', t: '바다라면 자신 있지! 언젠가 거제 꼭 데려갈게.' },
  { c: [ { t: '"원이가 언니니까 미나미 잘 챙겨 줘."', fx: { trust: { woni: 3, minami: 2 } }, then: [{ s: 'woni', e: 'smile', t: '맡겨 주세요. 맏이 체질이에요, 제가.' }] },
         { t: '"둘이 오늘부터 연습 짝꿍이야."', fx: { team: 4 }, then: [{ s: 'minami', e: 'smile', t: '짝꿍! 원이 언니, 이 동작 같이 해요!' }] } ] },
  { day: '2023년 5월', bg: 'practice', on: ['minami', 'woni', 'zena'], t: '봄. 세 번째 연습생은 문 앞에서 한참을 망설였다.' },
  { s: 'zena', e: 'normal', t: '…안녕하세요. 제나입니다. 경주에서 왔어요.' },
  { s: 'woni', e: 'smile', t: '경주! 나 거제야. 우리 경상도 동지네?' },
  { s: 'zena', e: 'surprise', t: '아니이, 언니도 그랬나? …앗, 사투리 안 쓰려고 했는데.' },
  { c: [ { t: '"사투리 써도 돼. 그게 제나잖아."', fx: { trust: { zena: 6 } }, then: [{ s: 'zena', e: 'smile', t: '…진짜로? 그럼 조금만 쓴다?' }] },
         { t: '"오늘은 연습실 구경부터 하자."', fx: { trust: { zena: 3 }, cond: 3 }, then: [{ s: 'minami', e: 'smile', t: '제나, 여기 거울이 제일 잘 보이는 자리야. 내 비밀 자리!' }] } ] },
  { day: '2023년 6월 말', bg: 'practice', on: ['minami', 'woni', 'zena', 'liv'], t: '여름의 시작. 네 번째 연습생이 밝은 목소리로 인사했다.' },
  { s: 'liv', e: 'smile', t: '안녕하세요! 리브예요! 수원에서 왔고요, 분위기는 제가 띄울게요!' },
  { s: 'minami', e: 'smile', t: '리브, 몇 년생이에요? …06? 나도 06! 동갑이다!' },
  { s: 'liv', e: 'surprise', t: '진짜? 너도? 나도! 우리 오늘부터 친구야!' },
  { c: [ { t: '"동갑 친구 생겨서 다행이다."', fx: { trust: { liv: 3, minami: 3 } }, then: [{ s: 'liv', e: 'smile', t: '그쵸! 근데 원이 언니는 언니라고 불러야죠?' }, { s: 'woni', e: 'smile', t: '당연하지. 원이 언니. 따라 해 봐.' }] },
         { t: '"리브, 연습 따라오기 힘들면 말해."', fx: { trust: { liv: 5 } }, then: [{ s: 'liv', e: 'normal', t: '솔직히 늦게 들어와서 조급해요. 그래도 따라잡을게요.' }] } ] },
  { day: '2023년 7월', bg: 'practice', on: MEM, cg: 'debut_team', t: '한여름. 마지막 연습생이 들어오며 거울 속에 다섯 명이 섰다.' },
  { s: 'may', e: 'normal', t: '메이입니다. 고양에서 왔어요. 제일 늦게 왔으니까 제일 열심히 할게요.' },
  { s: 'zena', e: 'smile', t: '메이야, 너도 08이지? 나도 08이야. 동갑 친구!' },
  { s: 'may', e: 'smile', t: '다행이다. 그럼 우리 둘이 막내 라인이네. 기회는 그립감이 좋다. 꽉 잡자.' },
  { s: 'woni', e: 'smile', t: '자, 이제 다섯 명이다. 우리 진짜 팀 같다!' },
  { cg: false, clue: 'photo' },
  { go: 'trainee' } ];

/* 3-2 ~ 3-5장: 누락된 앨범 활동 (발매 정보는 공식, 장면과 대사는 게임 창작) */
function albumChapter(o){
  return [
    { chapter: o.chapter, sub: o.sub },
    { day: `${o.title} · 준비`, bg: 'office', on: ['ceo'], outfit: null },
    ...o.intro,
    { day: `${o.title} · 녹음`, bg: 'recording', on: o.recOn, outfit: 'casual', t: '녹음실. 헤드폰 너머로 가이드 녹음이 흐른다.' },
    ...o.rec,
    { day: `${o.title} · 안무 연습`, bg: 'practice', on: MEM, outfit: 'practice' },
    ...o.dance,
    { day: `${o.title} · 콘셉트·뮤직비디오 촬영`, bg: 'studio', on: o.shootOn, outfit: 'stage', t: '콘셉트 사진과 뮤직비디오 촬영 날. 조명이 켜진다.' },
    ...o.shoot,
    { pick: { label: `${o.title} 활동`, options: o.options } },
    { day: `${o.title} · 활동 마지막 날`, bg: 'dorm', on: MEM, outfit: 'pajama', t: '활동 마지막 날 밤, 숙소 거실. 각자 소감을 한마디씩 꺼냈다.' },
    ...o.outro,
    { ext: 'finishEra', id: o.era },
    { go: o.next } ];
}
SCRIPT.loveattack[SCRIPT.loveattack.length - 1] = { go: 'glowup' };
SCRIPT.glowup = albumChapter({ era: 'glowup', title: 'Glow Up', chapter: '3-2 · Glow Up', sub: '2025년 2월, 새로운 콘셉트', next: 'dejavu',
  intro: [ { s: 'ceo', e: 'smile', t: '다음 앨범 이름은 Glow Up. 2025년 2월에 나와요. 새로운 콘셉트에 도전해 봐요.' },
           { s: 'ceo', e: 'think', t: '향기 콘셉트도 바꿔 보려고요. 깨끗한 비누 향 같은 느낌으로.' } ],
  recOn: ['liv', 'woni'],
  rec: [ { s: 'liv', e: 'surprise', t: '고음 파트 제가요? 저 진짜 열심히 해 볼게요.' },
         { c: [ { t: '"한 번에 하려고 하지 말고 나눠서 가자."', fx: { trust: { liv: 5 }, skill: 3 }, then: [{ s: 'liv', e: 'smile', t: '조각조각… 좋아요. 그럼 덜 무서워요.' }] },
                { t: '"원이가 옆에서 같이 들어 줘."', fx: { trust: { liv: 3, woni: 3 } }, then: [{ s: 'woni', e: 'smile', t: '리브야, 방금 거 좋았어. 진짜로.' }] } ] } ],
  dance: [ { s: 'may', e: 'think', t: '이번 안무는 동선이 복잡해요. 제가 표로 정리해 왔어요.' },
           { s: 'zena', e: 'surprise', t: '메이야, 이걸 언제 다 그렸어?' } ],
  shootOn: ['minami', 'zena'],
  shoot: [ { s: 'minami', e: 'smile', t: 'Glow Up은 반짝반짝! 오늘은 당당하게 빛나 볼게요!' },
           { s: 'zena', e: 'normal', t: '저는 카메라 앞에서 아직 좀 굳어요… 그래도 해 볼게요.' } ],
  options: ['show', 'sign', 'live', 'rest'],
  outro: [ { s: 'woni', e: 'smile', t: '이번엔 우리 색이 조금 더 넓어진 것 같아.' },
           { s: 'zena', e: 'smile', t: '저 이번 활동에서 카메라랑 조금 친해졌어요.' },
           { c: [ { t: '"다음엔 어떤 노래 하고 싶어?"', fx: { trustAll: 2 }, then: [{ s: 'may', e: 'normal', t: '조금 더 감성적인 노래요. 비 오는 날 같은.' }] },
                  { t: '"오늘은 그냥 다 같이 푹 자자."', fx: { cond: 10 }, then: [{ all: true, e: 'smile', t: '"좋아요~!"' }] } ] } ] });
SCRIPT.dejavu = albumChapter({ era: 'dejavu', title: 'Deja Vu', chapter: '3-3 · Dearest', sub: '2025년 7월, Deja Vu', next: 'lipbomb',
  intro: [ { s: 'ceo', e: 'smile', t: '여름 싱글 앨범 Dearest. 타이틀은 Deja Vu예요. 2025년 7월이에요.' },
           { s: 'ceo', e: 'normal', t: '이번 향기 콘셉트는 비에 젖은 풀잎. 감성적으로 가 봐요.' } ],
  recOn: ['may', 'minami'],
  rec: [ { s: 'may', e: 'normal', t: '이 가사, 처음 와 본 곳인데 와 본 것 같은 느낌이래요. 저 그런 적 많아요.' },
         { s: 'minami', e: 'think', t: '일본어로는 기시감… 한국어 발음이 더 어려워요!' },
         { c: [ { t: '"미나미 발음 연습 같이 해 주기"', fx: { trust: { minami: 5 }, skill: 2 }, then: [{ s: 'minami', e: 'smile', t: '데자뷔! …오, 방금 완벽했죠?' }] },
                { t: '"메이 감정선 칭찬하기"', fx: { trust: { may: 5 } }, then: [{ s: 'may', e: 'smile', t: '…칭찬은 그립감이 좋네요. 꽉 잡을게요.' }] } ] } ],
  dance: [ { s: 'liv', e: 'sad', t: '여름 연습실은 진짜 덥다… 너도? 나도!' },
           { s: 'woni', e: 'smile', t: '끝나면 내가 아이스크림 쏜다. 버티자!' } ],
  shootOn: ['woni', 'may'],
  shoot: [ { t: '뮤직비디오 촬영장. 인공 비가 내리는 세트.' },
           { s: 'woni', e: 'surprise', t: '비 맞는 장면 열 번째… 감기 걸려도 예쁘게 나오면 괜찮아!' } ],
  options: ['show', 'sign', 'cf', 'rest'],
  outro: [ { s: 'may', e: 'smile', t: '이번 노래는 나중에 들어도 이 여름이 떠오를 것 같아요.' },
           { s: 'liv', e: 'smile', t: '향기로 기억하는 그룹이잖아. 우리 진짜 그렇게 되고 있는 것 같아.' },
           { c: [ { t: '"활동 사진 같이 보기"', fx: { trustAll: 2, team: 3 }, then: [{ s: 'minami', e: 'smile', t: '이 사진 제나 눈 감았어! 레전드!' }, { s: 'zena', e: 'surprise', t: '아니이, 그거 지워 주세요!' }] },
                  { t: '"푹 쉬기"', fx: { cond: 10 }, then: [{ t: '다섯 명은 거실에서 그대로 잠들었다.' }] } ] } ] });
SCRIPT.lipbomb = albumChapter({ era: 'lipbomb', title: 'lip bomb', chapter: '3-4 · lip bomb', sub: '2025년 11월, 선공개 Heart Drop', next: 'runaway',
  intro: [ { s: 'ceo', e: 'smile', t: '세 번째 미니 앨범 lip bomb. 11월 초에 Heart Drop을 먼저 공개해요.' },
           { s: 'ceo', e: 'think', t: '향기 콘셉트는 베리. 상큼하고 톡 쏘는 느낌으로.' } ],
  recOn: ['zena', 'woni'],
  rec: [ { s: 'zena', e: 'normal', t: '이번에 저 파트가 늘었어요. 근데 녹음할 때 사투리 억양이 자꾸 나와요.' },
         { s: 'woni', e: 'smile', t: '나도 그래. 경상도 동지끼리 서로 잡아 주자.' },
         { c: [ { t: '"억양도 매력이야. 살릴 곳은 살리자."', fx: { trust: { zena: 6 } }, then: [{ s: 'zena', e: 'smile', t: '그럼 애드리브 하나는 제 식대로 해 볼게요.' }] },
                { t: '"한 소절씩 꼼꼼히 다시 가자."', fx: { skill: 4, cond: -4 }, then: [{ s: 'zena', e: 'normal', t: '…네. 끝까지 해 볼게요.' }] } ] } ],
  dance: [ { s: 'minami', e: 'smile', t: '이번 안무 포인트는 손 키스! 당당하게, 츄~' },
           { s: 'liv', e: 'surprise', t: '미나미, 그거 할 때 너무 진지해서 웃겨!' } ],
  shootOn: ['liv', 'zena'],
  shoot: [ { s: 'liv', e: 'smile', t: '베리 콘셉트니까 소품이 다 딸기랑 블루베리예요. 먹어도 돼요?' },
           { s: 'zena', e: 'smile', t: '언니, 그거 촬영 끝나고 먹어라.' } ],
  options: ['show', 'sign', 'live', 'meal'],
  outro: [ { s: 'zena', e: 'smile', t: '이번 활동에서 저 조금은 덜 떨었어요.' },
           { s: 'woni', e: 'smile', t: '우리 막내 컸네. 내년엔 더 많은 사람이 우리 노래를 알아줬으면 좋겠다.' },
           { c: [ { t: '"한 해 동안 고생 많았어."', fx: { trustAll: 3 }, then: [{ all: true, e: 'smile', t: '"매니저님도요!"' }] },
                  { t: '"내년 목표 하나씩 말하기"', fx: { team: 4 }, then: [{ s: 'may', e: 'normal', t: '저는 체력이요. 끝까지 지치지 않는 거.' }, { s: 'liv', e: 'smile', t: '난 첫 1위! 크게 말해야 이루어진대.' }] } ] } ] });
SCRIPT.runaway = albumChapter({ era: 'runaway', title: 'Runaway', chapter: '3-5 · Runaway', sub: '2026년 4월, 다시 달리기', next: 'anwon',
  intro: [ { s: 'ceo', e: 'smile', t: '2026년 4월, 디지털 싱글 Runaway를 내요.' },
           { s: 'ceo', e: 'normal', t: '향기 콘셉트는 인센스. 조금 깊고 신비로운 느낌이에요.' } ],
  recOn: ['minami', 'liv'],
  rec: [ { s: 'minami', e: 'smile', t: '리브, 우리 06즈 화음 맞춰 보자!' },
         { s: 'liv', e: 'smile', t: '좋아! 너도? 나도! 한 번에 가자!' },
         { c: [ { t: '"둘이 화음 칭찬하기"', fx: { trust: { liv: 3, minami: 3 } }, then: [{ s: 'minami', e: 'smile', t: '동갑이라 숨 쉬는 타이밍도 같아요!' }] },
                { t: '"한 번 더, 더 완벽하게"', fx: { skill: 4, cond: -3 }, then: [{ s: 'liv', e: 'normal', t: '…좋아요. 이번엔 진짜 완벽하게.' }] } ] } ],
  dance: [ { s: 'woni', e: 'smile', t: '얘들아, 나 요즘 카메라만 켜지면 말이 술술 나온다.' },
           { s: 'may', e: 'think', t: '알고 있어요. 언니 진행은 이미 예능이에요.' } ],
  shootOn: ['woni', 'zena'],
  shoot: [ { s: 'zena', e: 'normal', t: '이번엔 달리는 장면이 많아요. 저 달리기는 자신 있어요.' },
           { s: 'woni', e: 'smile', t: '제나 진짜 빠르다! 카메라가 못 따라가!' } ],
  options: ['show', 'sign', 'live', 'rest'],
  outro: [ { s: 'woni', e: 'think', t: '우리 노래 진짜 좋은데, 더 많은 사람한테 닿을 방법이 없을까?' },
           { s: 'liv', e: 'smile', t: '언니 채널! 그거 하자. 우리도 다 나갈게.' },
           { c: [ { t: '"원이 채널, 대표님께 제안해 보자."', fx: { trust: { woni: 5 }, flag: 'reach' }, then: [{ s: 'woni', e: 'smile', t: '좋아요. 내일 바로 말씀드려 볼게요!' }] },
                  { t: '"일단 오늘은 쉬고 내일 생각하자."', fx: { cond: 10 }, then: [{ s: 'woni', e: 'smile', t: '그래요. 근데 저 벌써 채널 이름 생각났어요.' }] } ] } ] });

/* 6장: PULSE 에필로그 (발매 정보와 콘셉트 사진 속 헤어는 기사 기준, 나머지는 게임 창작) */
SCRIPT.pulse = [
  { chapter: '6장 · PULSE', sub: '2026년 11월, 지금의 리센느' },
  { day: 'PULSE · 콘셉트 촬영', bg: 'studio', on: ['woni', 'may'], outfit: 'stage', cg: 'pulse' },
  { t: '네 번째 미니 앨범 PULSE. 타이틀곡은 With. 콘셉트 사진 촬영 날이다.' },
  { s: 'may', e: 'smile', t: '언니, 앞머리 내린 거 진짜 잘 어울려요.' },
  { s: 'woni', e: 'smile', t: '메이 너도 긴 머리 오랜만이다. 우리 둘 다 변신했네.' },
  { cg: false, bg: 'practice', on: MEM, outfit: 'practice', day: 'PULSE · 안무 연습' },
  { s: 'liv', e: 'smile', t: '연습생 때 이 연습실에서 미나미랑 처음 만났잖아.' },
  { s: 'minami', e: 'smile', t: '처음엔 나 혼자였어. 지금은 다섯 명. 그리고 리마인도 있어!' },
  { s: 'zena', e: 'smile', t: '그때 문 앞에서 떨던 저도 이제 무대에서 덜 떨어요.' },
  { c: [ { t: '"With라는 제목처럼, 앞으로도 함께하자."', fx: { trustAll: 4 }, then: [{ all: true, e: 'smile', t: '"리센느, 함께!"' }] },
         { t: '"지금까지 중에 제일 기억나는 장면은?"', fx: { team: 5 }, then: [{ s: 'woni', e: 'smile', t: '저는 거제 방파제요.' }, { s: 'may', e: 'smile', t: '저는 첫 1위. 그립감이 제일 좋았어요.' }] } ] },
  { day: 'PULSE · 컴백 무대', bg: 'stage', outfit: 'stage', on: MEM, t: '조명이 켜지고, With의 전주가 흐른다.' },
  { all: true, e: 'smile', t: '"안녕하세요, 리센느입니다!"' },
  { s: 'woni', e: 'smile', t: '리마인, 오늘도 우리 향기 기억해 줄 거죠?' },
  { ext: 'finishEra', id: 'pulse' },
  { ext: 'pulseEnd' } ];
function showPulseEnd(){
  liveOff();
  $('sheet').innerHTML = `<div class="eyebrow">에필로그 · PULSE</div><h2>그리고 이야기는 계속돼요</h2>
    <p>연습실에 혼자 있던 한 명에서, 다섯 명의 리센느가 되기까지. 다음 장면은 리마인과 함께 만들어 갈 거예요.</p>
    ${trustRows()}
    <p class="fine">발매일과 콘셉트 사진 속 헤어(원이 앞머리, 메이 긴 머리)는 기사 기준이고, 장면과 대사는 게임용 창작이에요.</p>
    <div class="row"><button class="go" id="pBook" style="flex:1">📖 추억 갤러리</button><button class="go" id="pTitle" style="flex:1">타이틀로</button></div>`;
  $('panel').hidden = false;
  $('pBook').onclick = () => openMenu('memory');
  $('pTitle').onclick = () => { S = fresh(); title(); };
}
/* 5장 엔딩 뒤에 6장 이어가기 버튼 */
const _showFinal = showFinal;
showFinal = function(){
  if (!S.replay) finishEra('prettygirl');
  _showFinal();
  const again = $('again'); if (!again) return;
  const nx = document.createElement('button'); nx.className = 'go'; nx.textContent = '6장 · PULSE 에필로그로';
  again.parentNode.insertBefore(nx, again);
  again.style.background = '#fff'; again.style.color = 'var(--accent)'; again.style.border = '2px solid var(--accent)';
  nx.onclick = () => { $('panel').hidden = true; load('pulse'); };
};
/* 기존 장면에 새 CG 연결 */
(function(){
  const gy = POOLS.live && POOLS.live.find(sc => JSON.stringify(sc).includes('갸루 라이브'));
  if (gy && gy[0]) { gy[0].cg = gy[0].cg || 'gyaru_live'; gy[0].outfit = 'gyaru'; gy.push({ outfit: null }); }
  const la = SCRIPT.loveattack.find(n => n.t && n.t.includes('LOVE ATTACK 안무 연습')); if (la) la.cg = 'loveattack';
  const la2 = SCRIPT.loveattack.find(n => n.bg === 'night'); if (la2) la2.cg = false;
})();

/* 시작: 타이틀 다시 그리기 */
checkAch();
if (!S || !S.started) title();
window.RGX = { PROBE, wearFor, META, openMenu, spriteList, OK, TABS, TABFN, episodes: () => D.EPISODES || [], epNodes: id => epNodes(D.EPISODES.find(e => e.id === id), true) };
})();

/* v17: 3-2~3-5장 앨범 장면의 공통 서술(녹음·촬영·마지막 날)이 네 앨범에서 똑같이 반복되지 않도록 앨범마다 다른 문장 (게임 창작) */
(function(){
  const T = {
    glowup:  { rec: '녹음실. 새 앨범 첫 녹음 날이라 다들 목을 풀며 조용히 차례를 기다린다.', shoot: '촬영장. 밝은 조명 아래, 이번엔 깨끗하고 산뜻한 분위기를 잡아 본다.', end: '활동 마지막 날 밤. 겨울 끝자락, 숙소 거실에 다섯 명이 둘러앉았다.' },
    dejavu:  { rec: '여름 녹음실. 에어컨 소리를 끄자 헤드폰 속 가이드만 또렷하게 남았다.', shoot: '촬영 날. 젖은 풀잎 같은 색감을 맞추느라 조명 감독이 몇 번이고 각도를 바꿨다.', end: '활동이 끝난 여름밤. 창문을 열어 두니 매미 소리 사이로 이야기가 이어졌다.' },
    lipbomb: { rec: '늦가을 녹음실. 선공개곡 녹음을 먼저 마치고, 남은 곡을 하나씩 채운다.', shoot: '촬영장. 베리색 소품이 가득한 세트에서 표정 연습부터 시작했다.', end: '활동 마지막 날 밤. 첫눈 예보를 보며 다섯 명이 담요를 나눠 덮었다.' },
    runaway: { rec: '봄 녹음실. 이번엔 숨이 차도록 달리는 노래라 호흡 연습부터 했다.', shoot: '촬영 날. 향 연기 같은 은은한 조명 속에서 한 컷씩 천천히 찍었다.', end: '활동 마지막 날 밤. 숙소 거실 불을 반만 켜고, 각자 이번 활동에서 남은 장면을 꺼냈다.' }
  };
  Object.keys(T).forEach(k => (SCRIPT[k] || []).forEach(n => {
    if (!n || !n.day || !n.t) return;
    if (/· 녹음$/.test(n.day)) n.t = T[k].rec;
    else if (/· 콘셉트·뮤직비디오 촬영$/.test(n.day)) n.t = T[k].shoot;
    else if (/· 활동 마지막 날$/.test(n.day)) n.t = T[k].end;
  }));
})();
