/* v17.11 · 배경음악 8곡과 효과음
   - 음악과 효과음은 모두 계산으로 새로 만든 소리(실제 리센느 노래·방송 소리·목소리 없음). data/audio/*.js 에 들어 있고 필요할 때만 불러옴.
   - 이벤트 데이터의 bgm 을 먼저 따르고, 장소가 바뀌면 그 장소의 음악으로 바뀜. 파일을 못 불러오면 예전 합성 음악이 대신 나옴.
   - 소리 켜기/끄기, 음량, 말소리 설정을 기억함(localStorage 'rescene-sound'). 게임 저장과는 따로 보관. */
(function(){
'use strict';
const E = window.RG_ENGINE, KEY = 'rescene-sound', BGM_GAIN = .5, RAW = {}, BUF = {}, LOADING = {}, FAIL = {};

/* ---------- 설정 기억 ---------- */
SND.save = function(){ try { localStorage.setItem(KEY, JSON.stringify({ on: SND.on, vol: SND.vol, voice: SND.voice })); } catch(_){} };
const _setOn = SND.setOn, _setVol = SND.setVol;
SND.setOn = function(v){ _setOn.call(SND, v); SND.save(); sync(); };
SND.setVol = function(v){ _setVol.call(SND, v); SND.save(); };
try { const p = JSON.parse(localStorage.getItem(KEY) || 'null');
  if (p){ if (typeof p.vol === 'number' && p.vol >= 0 && p.vol <= 1) SND.vol = p.vol; SND.voice = p.voice !== false; if (p.on === false){ SND.on = false; document.getElementById('sndBtn').textContent = '🔇 소리'; } } } catch(_){}

/* ---------- 말소리: 주변 인물도 ---------- */
Object.assign(SND.voices, { seonmin: [330, 'triangle'], youngwoo: [294, 'sine'], dj: [349, 'triangle'], trainer: [554, 'triangle'], pd: [415, 'sine'], stylist: [831, 'sine'], fan: [932, 'triangle'], brand: [466, 'sine'] });

/* ---------- 파일 불러오기 ---------- */
window.RG_AUDIO = m => Object.assign(RAW, m);
function load(file){
  return LOADING[file] = LOADING[file] || new Promise(ok => { const s = document.createElement('script'); s.src = `data/audio/${file}.js`; s.onload = () => ok(true); s.onerror = () => { FAIL[file] = true; ok(false); }; document.head.appendChild(s); });
}
async function buffer(name, file){
  if (BUF[name]) return BUF[name];
  if (!await load(file) || !RAW[name] || !SND.ctx) return null;
  try { const b = atob(RAW[name]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    return BUF[name] = await new Promise((ok, no) => { const r = SND.ctx.decodeAudioData(u.buffer, ok, no); if (r && r.catch) r.catch(no); }); } catch(_){ FAIL[file] = true; return null; }
}

/* ---------- 어떤 음악을 틀까 ---------- */
const BY_BG = { office: 'warm', dorm: 'warm', cafe: 'warm', restaurant: 'warm', bakery_lab: 'warm', recording: 'warm', hotel_day: 'warm', practice: 'bright', practice_night: 'night', karaoke: 'fun', studio: 'bright', park: 'bright', meeting_room: 'bright', convenience_store: 'bright',
  ytstudio: 'fun', car: 'trip', car_rain: 'trip', osaka: 'trip', themepark: 'fun', workshop: 'bright', geoje: 'trip', geoje_town: 'trip', gyeongju: 'trip', overseas_city: 'trip', airport_departure: 'trip', airport_arrival: 'trip', night: 'night', hotel_night: 'night',
  backstage: 'tense', festival_backstage: 'tense', stage: 'stage', concert: 'stage', festival_stage: 'stage' };
const BY_EV = { s2_selfvariety: 'fun', s3_mafia: 'fun', s4_driving1: 'fun', s4_bear: 'fun', s5_gyaru: 'fun', s6_dialect: 'fun', s6_litmet: 'fun', x26_cu_meeting: 'fun', x26_cu_yearend: 'fun',
  s4_driving2: 'trip', s5_longdrive: 'trip', s5_geoje: 'trip', s6_mazerunner: 'trip', s6_silla: 'trip', x25_kcon_depart: 'trip', x25_tpe_arrive: 'trip',
  s7_graduation: 'memory', s8_epilogue: 'memory', x26_1000days: 'memory', x26_minami_farewell: 'memory', x25_kcon_return: 'memory' };
// 지금 진행 중인 이벤트는 남은 장면 끝의 표시로 알아냄(저장을 이어 해도 그대로 동작)
function nowEvent(){ const q = (typeof S !== 'undefined' && S && S.queue) || []; const n = q.find(x => x && (x.ext === 'evDone' || x.ext === 'evIntro')); if (n) return E.EV[n.id]; return q.some(x => x && (x.ext === 'replayEnd' || x.ext === 'extraEnd')) ? E.EV[lastEv] : null; }
let lastEv = null; const _intro = E.H.evIntro; E.H.evIntro = n => { lastEv = n.id; return _intro(n); };
function wantMood(){
  const bg = S.bg, ev = nowEvent();
  if (ev && ev.bg === bg && (BY_EV[ev.id] || ev.bgm)) return BY_EV[ev.id] || ev.bgm;
  if (bg === 'dorm' && (S.queue || []).some(x => x && x.ext === 'endSheet')) return 'memory';
  return BY_BG[bg] || 'warm';
}

/* ---------- 재생: 한 곡을 이어서 반복, 바뀔 때는 1초 남짓 겹쳐서 넘어감 ---------- */
let cur = null, asked = null, step0 = 0, nextBeat = 0;
function stopCur(sec){ if (!cur) return; const c = cur, t = SND.ctx.currentTime; cur = null; try { c.g.gain.cancelScheduledValues(t); c.g.gain.setValueAtTime(c.g.gain.value, t); c.g.gain.linearRampToValueAtTime(0, t + sec); c.src.stop(t + sec + .05); } catch(_){} }
async function sync(){
  if (!SND.ctx) return;
  const want = SND.on && !SND.custom && SND.mood && !document.hidden ? SND.mood : null;
  if (!want){ asked = null; if (cur) stopCur(.3); return; }
  if (asked === want) return;
  asked = want;
  const b = await buffer('bgm-' + want, 'bgm-' + want);
  if (asked !== want) return;
  if (!b){ stopCur(.5); return; }                       // 아래 합성 음악이 대신 나옴
  const keep = ['bgm-' + want, cur && 'bgm-' + cur.m]; Object.keys(BUF).forEach(k => { if (k.startsWith('bgm-') && !keep.includes(k)) delete BUF[k]; });
  stopCur(1.1);
  const c = SND.ctx, src = c.createBufferSource(), g = c.createGain(), t = c.currentTime;
  src.buffer = b; src.loop = true; src.loopStart = .1; src.loopEnd = b.__end || (.1 + LEN[want]); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(BGM_GAIN, t + 1.1);
  src.connect(g); g.connect(SND.master); src.start(t, .1); cur = { m: want, src, g };
}
const LEN = { warm: 45.714286, bright: 53.333333, night: 42.352941, stage: 60.952381, trip: 51.428571, memory: 40, fun: 48, tense: 41.73913 };
SND.loop = function(){
  if (SND.timer) return;
  SND.timer = setInterval(() => { sync();
    if (!SND.ctx || document.hidden || !FAIL['bgm-' + SND.mood]) return;
    const M = SND.moods[SND.mood] || SND.moods[{ trip: 'bright', fun: 'bright', tense: 'night', memory: 'night' }[SND.mood]] || SND.moods.warm, now = SND.ctx.currentTime;
    if (nextBeat < now) nextBeat = now + .05;             // 멈췄다 돌아와도 밀린 박자를 몰아서 내지 않음
    while (nextBeat < now + .3){ SND.beat(nextBeat, M); nextBeat += 60 / M.bpm / 2; } }, 120);
  load('sfx');
};
SND.setMood = function(m){ SND.mood = m; sync(); };
SND.playing = () => cur && cur.m;

/* ---------- 화면을 껐다 켜거나 다른 앱에 다녀왔을 때 ---------- */
function wake(){ const c = SND.ctx; if (c && !document.hidden && c.state !== 'running' && c.state !== 'closed') c.resume().catch(() => {}); }
document.addEventListener('visibilitychange', () => { const a = document.getElementById('bgmAudio');
  if (document.hidden){ sync(); if (SND.custom) a.pause(); const c = SND.ctx; if (c && c.state === 'running') setTimeout(() => { if (document.hidden) c.suspend().catch(() => {}); }, 400); }
  else { wake(); sync(); if (SND.custom && SND.on && SND.ctx) SND.playCustom(); } });
['pointerdown', 'keydown'].forEach(k => document.addEventListener(k, wake, true));

/* ---------- 효과음 ---------- */
const VOL = { applause: .34, crowd: .3, door: .5, shutter: .34, cloth: .3, sparkle: .22, popper: .4, beat: .7, cup: .4, swell: .3, cafe: .3, light: .4, spray: .32, whoosh: .28, clink: .22, surprise: .26, card: .5, page: .42, boing: .26, phone: .2, heart: .22, success: .24 };
const _sfx = SND.sfx, LAST = {}; SND.heard = [];
SND.sfx = function(name){
  if (!SND.on || !SND.ctx) return;
  if (name === 'cheer'){ _sfx.call(SND, 'ok'); cue('crowd'); cue('applause'); return; }
  if (VOL[name] && RAW[name]){ cue(name); return; }
  _sfx.call(SND, name);
};
async function cue(name){
  if (!SND.on || !SND.ctx || document.hidden) return; const now = Date.now();
  if (now - (LAST[name] || 0) < (name === 'crowd' || name === 'cafe' || name === 'swell' ? 5000 : 250)) return; LAST[name] = now;
  SND.heard.push(name); if (SND.heard.length > 200) SND.heard.shift();
  const b = await buffer(name, 'sfx'); if (!b || !SND.on || Date.now() - now > 1200) return;
  const s = SND.ctx.createBufferSource(), g = SND.ctx.createGain(); s.buffer = b; g.gain.value = VOL[name]; s.connect(g); g.connect(SND.master); s.start();
}
/* 설명 글에 나오는 행동에 맞춰 한 가지만 */
const CUES = [[/비어 있|텅 비|(소리|음악)[이가] (멎|끊)/, null], [/환호|함성|떼창|응원 소리|소리를 질렀|객석.*(가득|켜졌|노랫소리|웃음)|응원봉이/, 'crowd'], [/박수/, 'applause'], [/폭죽|꽃가루|1위!/, 'popper'],
  [/(^|[^창])문(이|을) (열|두드|벌컥)|문 여는|노크/, 'door'], [/📸 오늘의 한 장|셔터|찰칵|사진(을|도)? .*(찍었|찍는|남겼)|플래시/, 'shutter'], [/\(메시지\)|알림|전화가|메시지가|휴대폰.*(울|켜)|소식이 (왔|전해)/, 'phone'],
  [/ON AIR|조명이|불이 (꺼|켜|빨갛)|촛불/, 'light'], [/파도|바닷바람|바다에 첨벙|바다 앞/, 'swell'], [/향수|향기가/, 'spray'], [/지도|편지|봉투|대본|화이트보드/, 'page'], [/담요|옷을|갈아입|짐을/, 'cloth'], [/컵|음료|커피|건배/, 'cup'], [/심장|숨을 (참|고르)|두근/, 'beat'], [/차가 |시동|비행기|버스/, 'whoosh']];
const _say = say;
say = function(name, text, color, narr){ const r = _say(name, text, color, narr);
  if (SND.ctx && text && (narr || /^\(메시지\)/.test(text))){ const c = CUES.find(x => x[0].test(text)); if (c && c[1]) cue(c[1]); } return r; };
/* 장소에 들어설 때 */
let lastBg = null;
const _drawBg = drawBg;
drawBg = function(){ _drawBg(); SND.setMood(wantMood());
  if (S.bg !== lastBg){ lastBg = S.bg; const c = { geoje: 'swell', cafe: 'cafe', festival_stage: 'crowd' }[S.bg]; if (c) cue(c); } };
/* 이벤트가 같은 장소에서 시작되면 배경을 다시 그리지 않으므로 여기서 한 번 더 맞춤 */
const _step = step;
step = function(){ const n = S && S.queue && S.queue[0]; if (n && n.liveOn) cue('phone'); const r = _step(); if (S && S.started !== false && S.bg && $('panel').hidden) { const m = wantMood(); if (m !== SND.mood) SND.setMood(m); } return r; };
/* 포토카드 · 선물 */
const _toast = toast;
toast = function(m){ _toast(m); if (/^🎁|명장면 수집/.test(m)) cue('sparkle'); };
new MutationObserver(l => { if (l.some(x => x.target.classList && /포토카드 획득/.test(x.target.textContent) && !x.target.hidden)) cue('card'); }).observe(document.body, { attributes: true, attributeFilter: ['hidden'], subtree: true });
window.RG_SOUND = { wantMood, BY_BG, BY_EV, CUES, cue, sync, state: () => ({ cur: cur && cur.m, mood: SND.mood, ctx: SND.ctx && SND.ctx.state, fail: Object.keys(FAIL) }) };
})();
