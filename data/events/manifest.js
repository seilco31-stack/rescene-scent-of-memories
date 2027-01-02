/* 이벤트 데이터 파일 목록. 새 파일을 만들면 여기에 이름만 추가하세요.
   .js 파일: RG_ADD([...]) 안에 JSON 배열
   .json 파일: { "seasons": [...], "npcs": {...}, "events": [...] } (웹에 올렸을 때만 읽혀요) */
// 달력 데이터(패치·자율 활동·대사)는 엔진보다 먼저 올 수 있어서 잠시 받아 둠
window.RG_BUF = window.RG_BUF || { patch: [], acts: [], lines: [] };
window.RG_PATCH = window.RG_PATCH || (m => RG_BUF.patch.push(m));
window.RG_ACTS = window.RG_ACTS || (m => RG_BUF.acts.push(m));
window.RG_LINES = window.RG_LINES || (l => RG_BUF.lines.push(l));
window.RG_EVENT_FILES = [
  'base.js',
  's1-debut-prep.js',
  's2-debut.js',
  's3-glowup-dearest.js',
  's4-lipbomb-driving.js',
  's5-runaway-gyaru.js',
  's6-reverse.js',
  's7-prettygirl-pulse.js',
  's8-concert-future.js',
  'x-2025-festival-overseas.js',
  'x-2026-cu.js',
  'x-2026-11-awards.js',
  'x-2026-12-yearend.js',
  'x-driving-lessons.js',
  'x-driving-lessons-2.js',
  'x-anwon-2.js', 'x-anwon-3.js',
  'x-live-2025a.js',
  'x-live-2025b.js',
  'x-live-2025c.js', 'x-live-2025d.js', 'x-live-2026a.js', 'x-live-2026b.js', 'x-live-2026c.js',
  'x-ads.js',
  'timeline.js',
  'free-activities.js',
  'free-lines.js',
  'birthday-lines.js',
];
