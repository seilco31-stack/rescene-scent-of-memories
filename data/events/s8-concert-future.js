/* 시즌 8 · NOTES · 첫 단독 콘서트 (2027년 이후 = 가상 미래) */
RG_ADD([
  {
    "id": "s8_announce", "date": "2026-11-11", "dateType": "real", "title": "첫 단독 콘서트 발표",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["ceo"],
    "source": { "status": "crossChecked", "urls": [{ "url": "https://www.kukinews.com/article/view/kuk202611110026", "label": "쿠키뉴스 · 첫 단독 콘서트 발표" }, { "url": "https://www.namu.moe/w/RESCENE", "label": "첫 단독 콘서트 'NOTES : BLOOMING' 2027-02-19~21 예정 (팬 자료)" }],
      "summary": "2026년 11월 11일 첫 단독 콘서트 'NOTES : BLOOMING' 발표. 2027년 2월 19~21일 올림픽공원 올림픽홀(기사). 아직 열리지 않은 공연이라 이후 준비와 공연 내용은 모두 가상 시나리오이고, 발표를 듣는 장면도 게임 창작." },
    "bg": "office", "outfit": "casual", "bgm": "warm",
    "script": [
      { "on": ["ceo", "woni", "liv", "minami", "may", "zena"], "s": "ceo", "e": "smile", "t": "여러분, 발표할 게 있어요. 첫 단독 콘서트, NOTES : BLOOMING." },
      { "s": "liv", "e": "surprise", "t": "단독이요? 우리만? 너도? 나도?! 진짜로?" },
      { "s": "woni", "e": "sad", "t": "연습실에서 '언젠가 우리 콘서트 하자' 했던 게… 진짜 되는구나." },
      { "s": "may", "e": "think", "t": "준비 기간은 석 달. 세트리스트, 리허설, 컨디션 관리. 지금부터 계획 세워야 해요." },
      { "c": [
        { "t": "\"오늘은 다 같이 기뻐하자.\"", "fx": { "trustAll": 3, "cond": 4 }, "then": [{ "all": true, "e": "smile", "t": "\"리센느 단독 콘서트! 야호~!!\"" }] },
        { "t": "\"바로 준비 회의 시작하자.\"", "fx": { "skill": 3, "team": 3 }, "then": [{ "s": "may", "e": "smile", "t": "좋아요. 화이트보드 가져올게요." }] } ] }
    ],
    "rewards": { "items": ["콘서트 발표 포스터"], "flag": "concertAnnounced" }, "next": ["s8_setlist"]
  },
  {
    "id": "s8_setlist", "date": "2026-12", "dateType": "virtual", "title": "세트리스트 회의",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": [],
    "source": { "status": "fictional", "urls": [], "summary": "게임 창작. 실제 회의나 세트리스트가 아님." },
    "bg": "practice", "outfit": "practice", "bgm": "warm",
    "script": [
      { "t": "✏️ 게임 창작 · 연습실 화이트보드에 노래 제목이 빼곡하다." },
      { "s": "may", "e": "normal", "t": "오프닝을 정해야 해요. 첫 곡이 공연 전체 분위기를 정하니까요." },
      { "c": [
        { "t": "오프닝: 데뷔곡으로 시작", "fx": { "trustAll": 2, "flag": "openDebut" }, "then": [{ "s": "woni", "e": "smile", "t": "처음 시작한 노래로 처음 단독 무대를 여는 거. 좋다." }] },
        { "t": "오프닝: 첫 1위 곡으로 시작", "fx": { "fans": 2000, "flag": "openHit" }, "then": [{ "s": "minami", "e": "smile", "t": "처음부터 신나게! 야호~" }] },
        { "t": "오프닝: 역주행 곡으로 시작", "fx": { "team": 3, "flag": "openReverse" }, "then": [{ "s": "liv", "e": "smile", "t": "리마인이 다시 찾아 준 노래! 그거 좋다." }] } ] },
      { "s": "zena", "e": "think", "t": "중간에 유닛 무대도 넣어 볼까요? 언니들이랑 짝지어서." },
      { "c": [
        { "t": "유닛: 리트와 메트 + 경상도 연합", "fx": { "trust": { "liv": 3, "may": 3, "woni": 3, "zena": 3 } }, "then": [{ "s": "may", "e": "smile", "t": "그럼 미나미 언니는 갸루 솔로 무대!" }, { "s": "minami", "e": "smile", "t": "갸루 마인드로 꽉 채울게요!" }] },
        { "t": "유닛: 06즈 + 08즈 + 맏이 솔로", "fx": { "trust": { "liv": 3, "minami": 3, "may": 3, "zena": 3, "woni": 2 } }, "then": [{ "s": "woni", "e": "smile", "t": "맏이 솔로, 언니가 책임질게!" }] } ] }
    ],
    "rewards": { "items": ["세트리스트 초안"] }, "next": ["s8_rehearsal"]
  },
  {
    "id": "s8_rehearsal", "date": "2027-02", "dateType": "future", "title": "리허설",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["trainer"],
    "source": { "status": "future", "urls": [], "summary": "가상 시나리오." },
    "bg": "concert", "outfit": "practice", "bgm": "stage",
    "script": [
      { "t": "🔮 가상 미래 · 공연장 리허설. 객석은 텅 비어 있다." },
      { "on": ["trainer", "liv", "may"], "s": "trainer", "e": "normal", "t": "(게임 인물) 2절 대형 이동에서 리브랑 메이가 부딪칠 뻔했어요." },
      { "cond": true, "ifLow": [{ "s": "liv", "e": "sad", "t": "죄송해요… 다들 많이 지쳐서 집중이 잘 안 돼요." }] },
      { "clue": "diary" },
      { "present": { "ask": "부딪친 이유를 찾자. 어떤 단서가 도움이 될까?", "answer": "diary",
        "ok": [{ "s": "manager", "t": "\"연습 일지 봐. 이 8카운트에만 바를 정 자가 다섯 개야. 원래부터 어려운 구간이었어.\"" }, { "s": "may", "e": "smile", "t": "그럼 동선을 반 박자 일찍 출발하면 돼요." }, { "s": "liv", "e": "smile", "t": "메트 천재! 다시 해 보자!" }],
        "ng": [{ "s": "may", "e": "think", "t": "음… 그건 상관없는 것 같아요. 일단 한 번 더 맞춰 볼게요." }] } },
      { "on": ["woni", "liv", "minami", "may", "zena"], "s": "woni", "e": "smile", "t": "다들 고생했어. 나흘 뒤, 진짜 무대에서 보자." }
    ],
    "rewards": { "items": ["리허설 큐시트"] }, "next": ["s8_concert"]
  },
  {
    "id": "s8_concert", "date": "2027-02-19", "dateType": "future", "title": "콘서트 당일",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["fan"],
    "source": { "status": "future", "urls": [], "summary": "가상 시나리오. 공연 내용과 멘트는 모두 게임 창작." },
    "bg": "concert", "outfit": "stage", "bgm": "stage", "cg": "concert",
    "script": [
      { "t": "🔮 가상 미래 · 공연 시작 10분 전. 객석에서 응원 소리가 들린다." },
      { "on": ["woni", "liv", "minami", "may", "zena"], "s": "woni", "e": "think", "t": "손 잡자. 우리 처음 데뷔할 때처럼." },
      { "s": "zena", "e": "smile", "t": "언니들, 오늘은 안 울기로 하자. …아마 내가 제일 먼저 울겠지만." },
      { "on": ["woni", "liv", "minami", "may", "zena", "fan"], "s": "fan", "e": "smile", "t": "(응원봉을 흔들며) 리센느! 리센느!" },
      { "c": [
        { "t": "앙코르: 다섯 명이 편지 읽기", "fx": { "trustAll": 5 }, "then": [{ "s": "may", "e": "sad", "t": "리마인, 우리를 기억해 줘서 고마워요." }, { "s": "liv", "e": "sad", "t": "너도 울어? 나도 울어…" }] },
        { "t": "앙코르: 객석으로 내려가 다 같이 노래", "fx": { "fans": 5000, "trustAll": 3 }, "then": [{ "s": "minami", "e": "smile", "t": "리마인 목소리가 제일 커요! 야호~!" }] } ] },
      { "s": "woni", "e": "smile", "t": "오늘 이 향기, 평생 기억할게요." }
    ],
    "rewards": { "items": ["NOTES 콘서트 응원봉"], "flag": "concertDone" }, "next": ["s8_epilogue"]
  },
  {
    "id": "s8_epilogue", "cg": "epilogue", "date": "2027 이후", "dateType": "future", "title": "SCENT OF MEMORIES",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": [],
    "source": { "status": "future", "urls": [], "summary": "가상 엔딩. 선택과 수치에 따라 엔딩이 달라짐." },
    "bg": "dorm", "outfit": "pajama", "bgm": "night",
    "script": [
      { "t": "🔮 가상 미래 · 콘서트가 끝난 밤. 숙소 거실에 향수병 여덟 개가 나란히 놓여 있다." },
      { "s": "may", "e": "smile", "t": "연습생 때부터 지금까지, 앨범마다 향기가 하나씩. 다 모았네요." },
      { "s": "woni", "e": "smile", "t": "매니저님, 그동안 같이 와 줘서 고마워요. 다음 장면도 같이 가요." },
      { "all": true, "e": "smile", "t": "\"우리는 리센느! 향기로 기억될 장면!\"" },
      { "ext": "ending" }
    ],
    "rewards": { "items": ["향기의 기억 앨범"] }, "next": []
  }
]);
