/* RESCENE · 광고 컬렉션 + 촬영 미니게임 (v17.11)
   - 광고 이야기를 끝까지 보면(클리어) 기념품 1개. 본편이든 골라 보기든 똑같이 받음.
   - 이야기 속 촬영 미니게임 결과는 별 1~3개. 실패해도 클리어는 되고, 다시 하면 더 좋은 별로 바뀜.
   - 기념품은 게임 창작. 실제 상품, 로고, 광고 화면을 쓰지 않음. 뽑기와 결제 없음.
   - 새 저장 키 'rescene-ads' { got: { 이벤트id: 별 수(0 = 미니게임 없는 이야기) }, titles: [] } */
(function(){
'use strict';
const E = window.RG_ENGINE, X = window.RGX, C = window.RG_CAL;
if (!E || !X || !C) return;
const KEY = 'rescene-ads', $id = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const GROUPS = { food: ['🍕', '먹고 마시는 광고', '한 입 전문가'], beauty: ['🪞', '반짝이는 광고', '거울 앞의 단골'], fashion: ['🧢', '입고 쓰는 광고', '옷장 관리인'],
  digital: ['📱', '디지털과 게임', '신기능 발굴단'], cu: ['🏪', '편의점 이야기', '편의점 하루 전문가'], life: ['🎁', '생활과 협업', '기념품 사냥꾼'] };
/* 예전부터 있던 광고 이야기도 기념품을 받음 */
const OLD = {
  x26_cu_model: ['cu', '첫 전화의 만년필', '떨리는 손으로 이름을 쓰던 그 펜. 잉크가 조금 번져 있다.', 'CU'],
  x26_cu_meeting: ['cu', '빵 취향 회의록', '회의록인데 글자보다 빵 그림이 더 많다.', 'CU'],
  x26_cu_woni: ['cu', '노란 옥수수 크림빵', '원이의 옥수수 사랑이 빵 하나에 다 들어갔다.', 'CU'],
  x26_cu_liv: ['cu', '말이 많은 초코 호떡', '한 입 물면 초코가 쉬지 않고 나온다. 누구처럼.', 'CU'],
  x26_cu_minami: ['cu', '고향 맛 메론빵', '겉은 바삭, 속은 폭신. 미나미가 눈을 감고 먹었다.', 'CU'],
  x26_cu_may: ['cu', '커피를 기다리는 시나몬 롤', '메이의 계산에 따르면 커피와 함께일 때 가장 맛있다.', 'CU'],
  x26_cu_zena: ['cu', '무뚝뚝한 딸기 샌드', '말은 없지만 속은 제일 달콤하다.', 'CU'],
  x26_cu_photocard: ['cu', '투명한 액자', '비추면 뒤쪽 풍경이 배경이 된다.', 'CU'],
  x26_cu_release: ['cu', '출시날 아침 바구니', '아침 일찍 진열대로 떠난 빵 다섯 개.', 'CU'],
  x26_cu_100k: ['cu', '나흘 만의 축하 풍선', '불다가 어지러워서 다섯 명이 나눠 불었다.', 'CU'],
  x26_cu_yearend: ['cu', '김이 나는 호빵 찜기', '뚜껑을 열면 안경 쓴 사람부터 앞이 안 보인다.', 'CU'],
  x26_qlip: ['beauty', '겨울 입술 구조 통', '겨울 내내 주머니에서 주머니로 옮겨 다닌다.', '큐립'],
  s7_busy: ['life', '바쁜 여름의 부채', '그해 여름, 촬영장마다 따라다닌 부채. 바람보다 웃음이 많이 났다.', '여름 광고 여러 편'] };
const info = id => { const e = E.EV[id]; if (!e) return null; const a = e.ad || (OLD[id] && { group: OLD[id][0], item: OLD[id][1], desc: OLD[id][2], brand: OLD[id][3] }); return a ? Object.assign({ id, title: e.title, date: e.gameDate, game: !!e.ad }, a) : null; };
const all = () => Object.keys(E.EV).map(info).filter(Boolean).sort((a, b) => a.date.localeCompare(b.date));
const ST = Object.assign({ got: {}, titles: [] }, (() => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch(_){ return {}; } })());
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch(_){} };
const has = id => ST.got[id] != null;
const stars = n => n ? '★'.repeat(n) + '☆'.repeat(3 - n) : '';
const art = (a, cls) => `<img class="${cls || ''}" src="art/item_${a.id}.webp" alt="${esc(a.item)}" loading="lazy">`;
const sfx = (c, s) => { try { window.RG_SOUND && RG_SOUND.cue(c); if (s && window.SND) SND.sfx(s); } catch(_){} };

/* ---------- 창 하나를 같이 씀 ---------- */
const box = document.createElement('div'); box.id = 'adGame'; box.hidden = true; document.body.appendChild(box);
const show = html => { box.innerHTML = `<div class="adg" role="dialog" aria-modal="true">${html}</div>`; box.hidden = false; };
let raf = 0; const shut = () => { cancelAnimationFrame(raf); box.hidden = true; box.onclick = null; box.innerHTML = ''; };
const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);

/* ---------- 촬영 미니게임 ---------- */
const NAME = { shutter: ['📸', '찰칵! 타이밍 맞추기'], order: ['🎬', '콘티 순서 외우기'], pick: ['🧺', '소품 챙기기'] };
function playGame(n, done){
  const [ic, nm] = NAME[n.m];
  show(`<div class="adg-h"><span>${ic}</span><h3>${nm}</h3></div><p>${esc(n.t)}</p><p class="fine">잘하면 별 3개. 못해도 이야기는 이어지고, 나중에 다시 할 수 있어요.</p>
    <button class="go" data-ag="start">촬영 시작</button><button class="go ghost" data-ag="pass">미니게임 건너뛰기 (별 1개)</button>`);
  const end = s => { box.onclick = null; cancelAnimationFrame(raf); sfx(s === 3 ? 'sparkle' : 'camera', 'ok');
    show(`<div class="adg-star" aria-label="별 ${s}개">${stars(s)}</div><h3 style="text-align:center">${s === 3 ? '완벽한 컷!' : s === 2 ? '좋은 컷!' : '웃음이 나는 컷!'}</h3><button class="go" data-ag="ok">계속</button>`);
    box.onclick = e => { if (e.target.closest('[data-ag="ok"]')){ shut(); done(s); } }; };
  box.onclick = e => { const b = e.target.closest('[data-ag]'); if (!b) return; if (b.dataset.ag === 'pass') end(1); else ({ shutter, order, pick })[n.m](n, end); };
}
function shutter(n, end){
  let shot = 0, hit = 0, t0 = performance.now(), zone = 30 + Math.random() * 30, lock = false; const W = 24;
  show(`<div class="adg-h"><span>📸</span><h3>초록 칸에서 찰칵!</h3></div><div class="adg-film">${'<i></i>'.repeat(3)}</div><div class="adg-bar"><b></b><u></u></div><p class="adg-msg" aria-live="polite">세 번 찍어요.</p><button class="go adg-big" data-ag="shot">찰칵!</button>`);
  const z = box.querySelector('.adg-bar b'), m = box.querySelector('.adg-bar u'), msg = box.querySelector('.adg-msg');
  const pos = () => { const p = ((performance.now() - t0) / (1500 - shot * 200)) % 2; return 100 * (p < 1 ? p : 2 - p); };
  const put = () => { z.style.left = zone + '%'; z.style.width = W + '%'; }; put();
  const loop = () => { if (!lock) m.style.left = pos() + '%'; raf = requestAnimationFrame(loop); }; loop();
  box.onclick = e => { if (lock || !e.target.closest('[data-ag="shot"]')) return;
    const p = pos(), ok = p >= zone - 1 && p <= zone + W + 1; lock = true; m.style.left = p + '%'; if (ok) hit++; sfx('camera');
    const f = box.querySelectorAll('.adg-film i')[shot]; f.textContent = ok ? '😊' : '😵'; f.className = ok ? 'ok' : 'no'; msg.textContent = ok ? '딱 맞았다!' : '앗, 눈을 감았다.'; shot++;
    setTimeout(() => { if (box.hidden) return; if (shot === 3) return end(Math.max(1, hit)); zone = 5 + Math.random() * 68; t0 = performance.now(); put(); msg.textContent = `${3 - shot}번 남았어요.`; lock = false; }, 650); };
}
function order(n, end){
  const cut = n.cuts.map((c, i) => ({ i, e: c[0], t: c[1] })), pool = shuffle(cut); let at = -1, miss = 0, timer = 0;
  const line = (k, full) => `<div class="adg-cuts">${cut.map((c, i) => `<i class="${i === k ? 'now' : ''}">${full || i <= k ? `<span>${c.e}</span><small>${esc(c.t)}</small>` : `<span>${i + 1}</span>`}</i>`).join('')}</div>`;
  show(`<div class="adg-h"><span>🎬</span><h3>순서를 기억해요</h3></div><div id="adSeq">${line(-1)}</div><div id="adPool"><p class="fine">한 컷씩 보여 줄게요.</p></div>`);
  box.onclick = null; let k = 0;
  const reveal = () => { if (box.hidden) return; if (k < cut.length){ $id('adSeq').innerHTML = `<div class="adg-cuts">${cut.map((c, i) => `<i class="${i === k ? 'now' : ''}">${i === k ? `<span>${c.e}</span><small>${esc(c.t)}</small>` : `<span>${i + 1}</span>`}</i>`).join('')}</div>`; sfx('ui', 'page'); k++; timer = setTimeout(reveal, 950); } else ask(); };
  const ask = () => { at = -1; $id('adSeq').innerHTML = line(-1);
    $id('adPool').innerHTML = `<p class="fine">첫 번째 컷부터 차례로 눌러요.</p><div class="adg-pool">${pool.map(c => `<button data-cut="${c.i}"><span>${c.e}</span><small>${esc(c.t)}</small></button>`).join('')}</div>`;
    box.onclick = e => { const b = e.target.closest('[data-cut]'); if (!b || b.disabled) return;
      if (+b.dataset.cut === at + 1){ at++; b.disabled = true; $id('adSeq').innerHTML = line(at); sfx('ui', 'choice'); if (at === cut.length - 1){ box.onclick = null; setTimeout(() => !box.hidden && end(miss === 0 ? 3 : miss === 1 ? 2 : 1), 500); } }
      else { miss++; b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); box.querySelector('#adPool .fine').textContent = '앗, 다음 컷은 다른 거예요.'; } }; };
  reveal();
}
function pick(n, end){
  const list = shuffle(n.good.map(x => [...x, 1]).concat(n.bad.map(x => [...x, 0]))), sel = new Set();
  const draw = () => show(`<div class="adg-h"><span>🧺</span><h3>소품 세 가지</h3></div><p>${esc(n.t)}</p><div class="adg-pool three">${list.map((x, i) => `<button data-prop="${i}" aria-pressed="${sel.has(i)}" class="${sel.has(i) ? 'on' : ''}"><span>${x[0]}</span><small>${esc(x[1])}</small></button>`).join('')}</div><button class="go" data-ag="done" ${sel.size === 3 ? '' : 'disabled style="opacity:.45"'}>${sel.size === 3 ? '이걸로 찍자!' : `${sel.size} / 3`}</button>`);
  draw(); box.onclick = e => { const b = e.target.closest('[data-prop]'); if (b){ const i = +b.dataset.prop; if (sel.has(i)) sel.delete(i); else if (sel.size < 3) sel.add(i); draw(); return; }
    if (e.target.closest('[data-ag="done"]') && sel.size === 3) end(Math.max(1, [...sel].filter(i => list[i][2]).length)); };
}
let star = 0;
E.H.adshoot = n => { $id('panel').hidden = true; playGame(n, s => { star = s;
  const r = s === 3 ? '완벽한 컷이 나왔다. 촬영장 여기저기서 박수가 나왔다.' : s === 2 ? '좋은 컷이 나왔다. 한 번만 더 찍자는 말은 나오지 않았다.' : '예정에 없던 웃긴 컷이 나왔다. 감독이 그 컷을 제일 오래 보았다.';
  S.queue.unshift({ t: r }); step(); }); };

/* ---------- 클리어 → 기념품 ---------- */
function titles(){ const A = all(), out = []; Object.keys(GROUPS).forEach(g => { const l = A.filter(a => a.group === g); if (l.length && l.every(a => has(a.id)) && !ST.titles.includes(GROUPS[g][2])){ ST.titles.push(GROUPS[g][2]); out.push(GROUPS[g][2]); } });
  if (A.every(a => has(a.id)) && !ST.titles.includes('광고판의 주인')){ ST.titles.push('광고판의 주인'); out.push('광고판의 주인'); } if (out.length) keep(); return out; }
E.H.adStart = () => { star = 0; step(); };
E.H.adGet = n => {
  const a = info(n.id); if (!a) return step();
  const first = !has(a.id), before = ST.got[a.id] || 0, now = a.game ? Math.max(1, star) : 0; star = 0;
  ST.got[a.id] = Math.max(before, now); keep(); const t = titles(), l = all().filter(x => x.group === a.group), g = GROUPS[a.group];
  $id('panel').hidden = true; sfx('card', 'ok');
  show(`<div class="adg-clear">${first ? '촬영 클리어! 새 기념품' : now > before ? '별 기록 갱신!' : '촬영 클리어!'}</div>${art(a, 'adg-item')}<h3 style="text-align:center">${esc(a.item)}</h3>${a.game ? `<div class="adg-star">${stars(ST.got[a.id])}</div>` : ''}<p style="text-align:center">${esc(a.desc)}</p>
    <p class="fine" style="text-align:center">${g[0]} ${g[1]} ${l.filter(x => has(x.id)).length} / ${l.length}${t.length ? `<br><b>칭호 획득 · ${t.map(esc).join(', ')}</b>` : ''}</p><button class="go" data-ag="ok">컬렉션에 넣기</button>`);
  box.onclick = e => { if (e.target.closest('[data-ag="ok"]')){ shut(); step(); } };
};
/* 이미 지나온 광고 이야기의 기념품은 처음 실행할 때 한꺼번에 받음 */
E.whenReady(() => { const miss = all().filter(a => !has(a.id) && X.META.ev.includes(a.id)); if (!miss.length) return;
  miss.forEach(a => ST.got[a.id] = a.game ? 1 : 0); keep(); titles(); setTimeout(() => window.toast && toast(`🎁 지나온 광고 기념품 ${miss.length}개가 컬렉션에 들어왔어요`), 1500); });

/* ---------- 컬렉션 탭 ---------- */
let open = null;
X.TABS.splice(Math.max(0, X.TABS.length - 1), 0, ['adcol', '광고 컬렉션']);
X.TABFN.adcol = () => {
  const A = all(), n = A.filter(a => has(a.id)).length, G = A.filter(a => a.game), s3 = G.filter(a => ST.got[a.id] === 3).length, done = n === A.length;
  const o = open && A.find(a => a.id === open);
  const card = a => has(a.id) ? `<button class="adc ${ST.got[a.id] === 3 ? 'gold' : ''}" data-adc="${a.id}">${art(a)}<b>${esc(a.item)}</b><small>${a.game ? stars(ST.got[a.id]) : '기념품'}</small></button>`
    : `<button class="adc lock" data-adc="${a.id}" aria-label="아직 없는 기념품: ${esc(a.title)}">${art(a)}<b>???</b><small>${esc(a.title)}</small></button>`;
  return `<div class="mcard"><b>모은 기념품 ${n} / ${A.length}</b><div class="pc-bar"><i style="width:${Math.round(n / A.length * 100)}%"></i></div><span class="fine">별 3개 ${s3} / ${G.length} · 칭호 ${ST.titles.length} / ${Object.keys(GROUPS).length + 1}${ST.titles.length ? ' · ' + ST.titles.map(esc).join(', ') : ''}</span></div>
    <p class="fine">광고 이야기를 끝까지 보면 기념품을 하나 받아요. 칸을 누르면 이야기를 볼 수 있어요. 기념품은 게임 창작이고 실제 상품이 아니에요.</p>
    ${done ? `<div class="mcard adc-win"><img src="art/item_reward.webp" alt=""><b>광고판의 주인</b><span class="fine">모든 광고의 기념품을 모았어요. 도시에서 제일 큰 광고판에 다섯 명이 걸렸습니다.</span></div>` : ''}
    ${o ? `<div class="mcard adc-open" id="adcOpen"><div class="adc-top">${has(o.id) ? art(o) : `<span class="adc-q">?</span>`}<div><b>${esc(has(o.id) ? o.item : '아직 없는 기념품')}</b><span class="fine">${esc(o.title)} · ${o.date.replace(/-/g, '.')}<br>실제 활동: ${esc(o.brand)}</span></div></div>${has(o.id) ? `<p>${esc(o.desc)}</p>` : ''}<button class="go" data-show="${o.id}">▶ ${has(o.id) ? (o.game && ST.got[o.id] < 3 ? '다시 찍고 별 올리기' : '이야기 다시 보기') : '이야기 보고 받기'}</button></div>` : ''}
    ${Object.keys(GROUPS).map(g => { const l = A.filter(a => a.group === g), k = l.filter(a => has(a.id)).length, [i, nm, t] = GROUPS[g];
      return `<div class="pc-set"><b>${i} ${nm}</b><span class="fine">${k} / ${l.length}</span><span class="pc-title ${k === l.length ? 'on' : ''}">${k === l.length ? '🏷 칭호 획득 · ' : '다 모으면 칭호 · '}${t}</span></div><div class="adc-grid">${l.map(card).join('')}</div>`; }).join('')}`;
};
document.addEventListener('click', e => { const t = e.target.closest('[data-adc]'); if (!t) return; open = open === t.dataset.adc ? null : t.dataset.adc; X.openMenu('adcol'); const o = $id('adcOpen'); if (o) o.scrollIntoView({ block: 'center' }); });
window.RG_ADS = { info, all, has, ST, GROUPS, stars };
const css = document.createElement('style');
css.textContent = `#adGame{position:fixed;inset:0;z-index:125;background:rgba(30,22,48,.72);display:flex;align-items:center;justify-content:center;padding:14px}#adGame[hidden]{display:none}
.adg{background:var(--paper,#fffaf2);border-radius:20px;padding:18px;width:min(420px,100%);max-height:96vh;overflow:auto;display:grid;gap:12px}.adg p{margin:0;line-height:1.55;word-break:keep-all}
.adg h3{margin:0;font-family:var(--display);font-weight:400;font-size:21px;word-break:keep-all}.adg-h{display:flex;gap:10px;align-items:center}.adg-h span{font-size:28px}
.adg-big{min-height:72px;font-size:22px}.adg-msg{text-align:center;min-height:1.5em}
.adg-bar{position:relative;height:44px;border-radius:14px;background:#eee6f8;overflow:hidden}.adg-bar b{position:absolute;top:0;bottom:0;background:#8fd1a8}.adg-bar u{position:absolute;top:-2px;bottom:-2px;width:6px;margin-left:-3px;border-radius:3px;background:#3a2a5c}
.adg-film{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.adg-film i{font-style:normal;height:54px;border-radius:10px;background:#f1ecfa;display:grid;place-items:center;font-size:28px}.adg-film .ok{background:#dff3e6}.adg-film .no{background:#fde4e4}
.adg-cuts,.adg-pool{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.adg-pool.three{grid-template-columns:repeat(3,1fr)}
.adg-cuts i,.adg-pool button{font-style:normal;min-height:78px;border-radius:12px;display:grid;place-content:center;justify-items:center;gap:4px;background:#f1ecfa;border:2px solid transparent;color:inherit;padding:4px;font:inherit}
.adg-cuts i.now{border-color:var(--accent);background:#fff}.adg-pool button{background:#fff;border-color:#e5dcf3;cursor:pointer}.adg-pool button.on{border-color:var(--accent);background:#f1e8ff}.adg-pool button:disabled{opacity:.3}
.adg-cuts span,.adg-pool span{font-size:26px;line-height:1.1}.adg-cuts small,.adg-pool small{font-size:12px;word-break:keep-all;text-align:center}
.adg-pool .shake{animation:adsh .35s}@keyframes adsh{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.adg-star{text-align:center;font-size:32px;color:#e0a32e;letter-spacing:4px}.adg-clear{text-align:center;font-family:var(--display);font-size:20px;color:#c65b7c}
.adg-item{width:min(230px,64vw);aspect-ratio:1;object-fit:contain;margin:0 auto;border-radius:18px;animation:adpop .5s}@keyframes adpop{0%{transform:scale(.6);opacity:0}70%{transform:scale(1.06)}}
.adc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:10px}.adc{border:2px solid var(--line);border-radius:14px;background:#fff;padding:0 0 8px;overflow:hidden;display:grid;gap:3px;align-content:start;justify-items:center;font:inherit;color:inherit;cursor:pointer}
.adc img{width:100%;aspect-ratio:1;object-fit:cover}.adc b{font-size:12.5px;font-weight:600;line-height:1.3;padding:0 6px;word-break:keep-all;text-align:center}.adc small{font-size:11.5px;color:var(--muted);padding:0 6px;word-break:keep-all;text-align:center}
.adc.gold{border-color:#e0a32e}.adc.gold small,.adc small{letter-spacing:0}.adc.gold small{color:#b87d10}.adc.lock{border-style:dashed;background:#faf7ff}.adc.lock img{filter:grayscale(1) brightness(.35) contrast(.6) opacity(.28)}
.adc-open{border-color:var(--accent)}.adc-open p{margin:0}.adc-top{display:grid;grid-template-columns:84px 1fr;gap:12px;align-items:center}.adc-top img,.adc-q{width:84px;height:84px;border-radius:12px;object-fit:cover}.adc-top .fine{display:block}.adc-q{display:grid;place-items:center;background:#f1ecfa;font-size:32px;color:#b9aecf}
.adc-win{justify-items:center;text-align:center;border-color:#e0a32e}.adc-win img{width:160px;aspect-ratio:1;object-fit:cover;border-radius:16px}
@media (prefers-reduced-motion:reduce){.adg-item,.adg-pool .shake{animation:none}}`;
document.head.appendChild(css);
})();
