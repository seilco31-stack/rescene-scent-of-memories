/* RESCENE · 방송 이야기 골라 보기 (v17.11)
   - 안원잘부, 운전연수, 공식 라이브, 광고를 날짜순 목록에서 바로 골라 봄. 달력 날짜까지 진행하지 않아도 됨.
   - 재생은 다시보기와 같은 방식이라 날짜, 수치, 저장이 바뀌지 않음.
   - 새 저장 키 'rescene-shows' (고른 탭, 연도, 본 편 표시). 게임 저장과 별개. */
(function(){
'use strict';
const E = window.RG_ENGINE, X = window.RGX, C = window.RG_CAL;
if (!E || !X || !C) return;
const KEY = 'rescene-shows', $id = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let ST = { kind: 'anwon', year: {}, seen: [] };
try { ST = Object.assign(ST, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch(_){}
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch(_){} };
const KIND = { anwon: ['🎬', '안원잘부'], driving: ['🚗', '운전연수'], live: ['📺', '공식 라이브'], ad: ['🎥', '광고'] };
const MAIN_LIVE = ['s3_mafia'];
/* 안원잘부 실제 회차: id → [시즌, 번호, 영상 제목]. 공개일 순서로 센 번호. 시즌2 7화(2026-09-11)는 몸무게가 주제라 싣지 않음. */
const EPNO = {
  xa_gukbap: [1, 1, '선민 삼촌과 콩나물 국밥'], s4_bear: [1, 2, '곰을 만났을 때 대처법'], 'ep:bear': [1, 2, '곰을 만났을 때 대처법'], xa_snail: [1, 3, '교수님과 달팽이 요리'],
  xa_top5: [1, 4, '인간에게 가장 위험한 동물 TOP 5'], xa_japanese: [1, 5, '갸루 출신 일본인에게 일본어 배우기'], s5_gyaru: [1, 6, '갸루의 자세'], xa_dining: [1, 7, '인생 첫 파인다이닝에 간 셋'],
  xa_gyaru_live: [1, 8, '미나미의 갸루라이브 메들리'], xa_tears: [1, 9, '영우 삼촌과 눈물 참기 대결'], xa_satoori: [1, 10, '하루종일 사투리만 써봤습니다'], xa_qna10: [1, 11, '미나미에게 위협을 느끼나요? 10만 기념 Q&A'],
  xa_senior: [1, 12, '선배지만 친구가 하고 싶어'], s5_geoje: [1, 13, '갸루와 거제에 왔습니다 1편'], s6_dialect: [1, 14, '성수 나들이, 사투리 2편'], xa_geoje2: [1, 15, '거제 2편'],
  s6_litmet: [1, 16, '저희도 리센느입니다...'], 'ep:wearere': [1, 16, '저희도 리센느입니다...'], 'ep:yaho': [1, 17], 'ep:comment': [1, 18], 'ep:minami1': [1, 19], 'ep:minami2': [1, 20], 'ep:yankee': [1, 21], 'ep:unaired': [1, 22],
  'ep:gyeongju': [2, 1], xa_silence: [2, 2, '제나야 말 좀 해라'], xa_themepark: [2, 3, '너 도와주러 온거야'], xa_reporter: [2, 4], xa_2036: [2, 5, '원이 근황'], xa_million: [2, 6, '지금 기분이 어때요?'],
  xa_trot: [2, 8, '추석 특집 제나의 트로트 메들리'], xa_chorus: [2, 9, '코러스 직캠'], xa_osaka: [2, 10, '오사카에서 생긴 일'], xa_osaka_park: [2, 11], xa_diary: [2, 12, '언니 나 빼고 촬영 갔어?'],
  xa_four: [2, 13, '4인조 걸그룹 리센느'], xa_factory: [2, 14, '원이를 찾아서'], xa_raid: [2, 15, '리센느 연습실 급습'], xa_sleepover: [2, 16], xa_prophecy: [2, 17, '원이가 예측한 미래'],
  xa_gifts: [2, 18, '연말기념 멤버별로 선물주기'], xa_lastpage: [2, 19, '안녕하세요원이입니다잘부탁드립니다']
};
const isShow = e => e.id === 's5_geoje' ? 'anwon' : window.RG_ADS && RG_ADS.info(e.id) ? 'ad' : e.sideLive || MAIN_LIVE.includes(e.id) ? 'live' : e.category === 'anwon' || e.category === 'driving' ? e.category : null;
function items(kind){
  const list = Object.values(E.EV).filter(e => isShow(e) === kind && C.isDate(e.gameDate)).map(e => ({ id: e.id, date: e.gameDate, title: e.title, cast: e.cast || [], bg: e.bg, cg: e.cg }));
  if (kind === 'anwon') X.episodes().forEach(ep => list.push({ id: 'ep:' + ep.id, date: ep.date, title: ep.title, cast: ep.cast, bg: ep.bg, short: true }));
  return list.sort((a, b) => a.date.localeCompare(b.date) || (a.short ? 1 : 0) - (b.short ? 1 : 0));
}
const seen = i => ST.seen.includes(i.id) || X.META.ev.includes(i.id) || (i.short && X.META.ep.includes(i.id.slice(3)));
const pic = i => [i.cg && `art/cg_${i.cg}.webp`, i.bg && `art/bg_${i.bg}.webp`].find(s => s && X.OK.get(s) === true);
const epno = i => EPNO[i.id] ? `<i class="sh-ep">시즌${EPNO[i.id][0]} ${EPNO[i.id][1]}화</i>` : '';
const real = i => EPNO[i.id] && EPNO[i.id][2] && EPNO[i.id][2].replace(/[ ,.]/g, '') !== i.title.replace(/[ ,.]/g, '') ? `<small>영상 제목: ${esc(EPNO[i.id][2])}</small>` : '';
const who = c => c.length >= 5 ? '다섯 명 모두' : c.map(m => (CH[m] || {}).name || m).join(' · ');
function card(i){
  const p = pic(i);
  return `<button class="sh-item" data-show="${i.id}">${p ? `<img src="${p}" alt="" loading="lazy">` : '<i class="sh-no"></i>'}<span>${epno(i)}<b>${esc(i.title)}</b>${real(i)}<small>${i.date.replace(/-/g, '.')} · ${who(i.cast)}${i.short ? (['ep:bear', 'ep:wearere'].includes(i.id) ? ' · 같은 회차의 짧은 외전' : ' · 짧은 이야기') : ''}${window.RG_ADS && RG_ADS.info(i.id) ? (RG_ADS.has(i.id) ? ' · 🎁 ' + (RG_ADS.stars(RG_ADS.ST.got[i.id]) || '받았어요') : ' · 🎁 미획득') : seen(i) ? ' · ✔ 봤어요' : ''}</small></span><em>▶ 보기</em></button>`;
}
let last = null;
X.TABFN.shows = () => {
  const k = KIND[ST.kind] ? ST.kind : 'anwon', all = items(k), years = k === 'ad' ? [''] : [...new Set(all.map(i => i.date.slice(0, 4)))]; // 광고는 한 번에 모두 보임
  const y = years.includes(ST.year[k]) ? ST.year[k] : years[0], list = all.filter(i => i.date.startsWith(y));
  const at = all.findIndex(i => i.id === last), next = at >= 0 ? all[at + 1] : all.find(i => !seen(i));
  let month = '';
  return `<div class="sh-kinds">${Object.keys(KIND).map(n => `<button data-kind="${n}" class="${n === k ? 'on' : ''}"><span>${KIND[n][0]}</span><b>${KIND[n][1]}</b><small>${items(n).length}편</small></button>`).join('')}</div>
    ${next ? `<button class="go" data-show="${next.id}">▶ ${at >= 0 ? '다음 편' : all.some(seen) ? '이어서' : '첫 편부터'} · ${esc(next.title)}</button>` : ''}
    <p class="fine">누르면 바로 이야기가 시작돼요. 실제 방송 날짜순이고, 진행 중인 게임의 날짜와 수치는 바뀌지 않아요. 장면과 대사는 게임 창작이에요.${k === 'anwon' ? ' 안원잘부는 2026년 2월에 시작해서 그 전 회차는 없고, 시즌2 7화는 몸무게가 주제라 싣지 않았어요.' : ''}</p>
    ${k === 'ad' ? `<button class="go ghost" data-t2="adcol">🎁 광고 컬렉션 ${RG_ADS.all().filter(a => RG_ADS.has(a.id)).length} / ${RG_ADS.all().length}</button>` : ''}
    ${years.length > 1 ? `<div class="row wrap">${years.map(v => `<button class="mini btn44 ${v === y ? 'on' : ''}" data-showyear="${v}" aria-pressed="${v === y}">${v}년 · ${all.filter(i => i.date.startsWith(v)).length}편</button>`).join('')}</div>` : ''}
    <div class="sh-list">${list.map(i => { const m = i.date.slice(0, 7), h = m !== month ? `<h3>${m.slice(0, 4)}년 ${+m.slice(5)}월</h3>` : ''; month = m; return h + card(i); }).join('')}</div>`;
};
function play(id){
  const kind = Object.keys(KIND).find(k => items(k).some(i => i.id === id)), it = kind && items(kind).find(i => i.id === id); if (!it) return;
  ST.kind = kind; ST.year[kind] = it.date.slice(0, 4); keep(); last = id; window.SND && SND.init && SND.init();
  if (!S) S = fresh();
  if (it.short) C.replay(null, { nodes: X.epNodes(id.slice(3)), date: it.date }); else C.replay(id);
  playing = id;
}
let playing = null;
const _end = E.H.replayEnd;
E.H.replayEnd = n => {
  const id = playing; playing = null; _end(n);
  if (!id) return;
  if (!ST.seen.includes(id)){ ST.seen.push(id); keep(); }
  window.RG_CARDS && RG_CARDS.watched(id);
  X.openMenu('shows'); $id('mbody').scrollTop = 0;
};
document.addEventListener('click', e => {
  const t = e.target.closest('[data-show],[data-kind],[data-showyear],[data-t2]'); if (!t) return;
  if (t.dataset.t2) return X.openMenu(t.dataset.t2);
  if (t.dataset.show) play(t.dataset.show);
  else { if (t.dataset.kind){ ST.kind = t.dataset.kind; last = null; } else ST.year[ST.kind] = t.dataset.showyear; keep(); X.openMenu('shows'); $id('mbody').scrollTop = 0; }
});
const _title = title;
title = function(){
  _title(); playing = null;
  const row = $id('artBtn') && $id('artBtn').parentNode; if (!row || $id('showsBtn')) return;
  [...row.querySelectorAll('button')].filter(b => b.textContent.includes('안원잘부 외전')).forEach(b => b.remove());
  const b = document.createElement('button'); b.className = 'go'; b.id = 'showsBtn'; b.style.cssText = 'background:#c65b7c';
  b.textContent = '📺 안원잘부 · 운전연수 · 라이브 · 광고 보기'; b.onclick = () => X.openMenu('shows');
  const s = $id('startBtn'); s.parentNode.insertBefore(b, s);
};
window.RG_SHOWS = { items, play };
const css = document.createElement('style');
css.textContent = `.sh-kinds{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.sh-kinds button{border:1.5px solid var(--line);background:#fff;border-radius:14px;padding:10px 4px;display:grid;gap:2px;justify-items:center;color:inherit}
.sh-kinds button.on{border-color:var(--accent);background:#f3ebff;color:var(--accent)}
.sh-kinds b{font-family:var(--display);font-weight:400;font-size:14px;word-break:keep-all}.sh-kinds small{font-size:12px;color:var(--muted)}
.sh-list{display:grid;gap:8px;grid-template-columns:minmax(0,1fr)}.sh-list h3{margin-top:8px}
.sh-item{display:grid;grid-template-columns:84px minmax(0,1fr) auto;gap:10px;align-items:center;text-align:left;border:1.5px solid var(--line);border-radius:14px;background:#fff;padding:8px;color:inherit}
.sh-item img,.sh-no{width:84px;height:54px;object-fit:cover;border-radius:9px;background:#efe8fb;display:block}
.sh-item b{display:block;font-family:var(--display);font-weight:400;font-size:16px;word-break:keep-all}.sh-item small{display:block;font-size:12.5px;color:var(--muted);word-break:keep-all}
.sh-ep{font-style:normal;display:inline-block;font-size:12px;color:var(--accent);background:#f3ebff;border-radius:8px;padding:1px 7px;margin-bottom:2px}
.sh-item em{font-style:normal;font-size:13px;color:var(--accent);white-space:nowrap}
.clist .mini[data-show]{margin-left:6px}`;
document.head.appendChild(css);
if ($id('startBtn') && !$id('panel').hidden && !(S && S.started)) title();
})();
