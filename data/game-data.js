/* =====================================================================
   리센느 스토리 · 게임 데이터 (이 파일만 고쳐도 게임 내용이 바뀌어요)
   ---------------------------------------------------------------------
   정보 출처 등급 (tag)
     'official' = 공식 발매 정보·기사로 확인된 사실
     'fan'      = 팬덤 자료·나무위키 미러 등에서 확인. 추가 검증 필요
     'game'     = 게임을 위한 창작 설정
   확인 날짜: 2026-11-28
   ===================================================================== */
window.RG = {

  /* 출처 목록 (src 번호로 참조) */
  SOURCES: {
    wiki:   { name: 'Wikipedia · Rescene', url: 'https://en.wikipedia.org/wiki/Rescene' },
    namu:   { name: '나무위키 미러 · RESCENE/여담', url: 'https://www.namu.moe/w/RESCENE/여담' },
    dict:   { name: '팬 스밍팀 용어 사전', url: 'https://rescene.stream/guides/dictionary' },
    remind: { name: '팬 앱 리마인더', url: 'https://reminder.io.kr/rescene/' },
    note:   { name: '방송노트 · 안원잘부 가이드', url: 'https://bangsongnote.com/info/rescene-woni-youtube-guide/' },
    win:    { name: '방송노트 · 리센느 음방 1위', url: 'https://bangsongnote.com/info/%EB%A6%AC%EC%84%BC%EB%8A%90-%EC%9D%8C%EB%B0%A9-1%EC%9C%84/' },
    isplus: { name: '일간스포츠 · PULSE 콘셉트 사진', url: 'https://isplus.com/article/view/isp202610200014' },
  },

  /* 멤버 기본 정보. 본명은 게임에 쓰지 않아요 (필요 없는 개인 정보라서). */
  MEMBERS: {
    woni:   { en: 'WONI',   birth: ['2004-05-25', 'fan', 'remind'], home: ['경상남도 거제', 'fan', 'namu'], mbti: ['ESFP', 'fan', 'namu'],
              join: ['2022년 12월', 'fan', 'namu'], role: ['리더 · 맏이', 'fan', 'namu'],
              words: [['오이쉬에~', 'fan', 'namu']], nick: [['거제소녀', 'unverified']],
              persona: '밝고 넉살 좋은 맏이. 분위기를 먼저 챙기고, 카메라만 보면 예능 진행이 시작된다. 흥분하면 거제 억양이 살짝 나온다.' },
    liv:    { en: 'LIV',    birth: ['2006-10-11', 'fan', 'remind'], home: ['경기도 수원', 'fan', 'namu'], mbti: ['ESFP', 'fan', 'namu'],
              join: ['2023년 6월 말', 'fan', 'namu'],
              words: [['너도? 나도!', 'fan', 'namu']], nick: [['리트', 'unverified'], ['무리브', 'unverified'], ['최종병기', 'unverified'], ['후반부의 악마', 'unverified']],
              persona: '리액션이 크고 솔직한 분위기 메이커. 맛있는 것과 베이킹 이야기에 눈이 반짝인다(게임 설정). 승부욕이 숨어 있다.' },
    minami: { en: 'MINAMI', birth: ['2006-11-29', 'fan', 'remind'], home: ['일본 치바현', 'fan', 'namu'], mbti: ['ENFP', 'fan', 'namu'],
              join: ['2022년 (정확한 달 미확인)', 'fan', 'namu'],
              words: [['야호~', 'fan', 'namu']], nick: [['갸루귀신', 'unverified'], ['오죠사마', 'unverified']],
              persona: '당당하고 장난기 많은 일본인 멤버. 한국어와 일본어를 섞어 말하고, 갸루 마인드(당당함)를 전파한다.' },
    may:    { en: 'MAY',    birth: ['2008-08-19', 'fan', 'remind'], home: ['경기도 고양', 'fan', 'namu'], mbti: ['INTP', 'fan', 'namu'],
              join: ['2023년 7월', 'fan', 'namu'],
              words: [['기회는 그립감이 좋다', 'fan', 'namu']], nick: [['메트', 'unverified'], ['중재장', 'unverified'], ['메이즈 러너', 'unverified']],
              persona: '차분하게 관찰하다가 한마디로 정리하는 타입. 엉뚱한 비유를 진지하게 말해서 다들 웃게 만든다(게임 설정).' },
    zena:   { en: 'ZENA',   birth: ['2008-11-27', 'fan', 'remind'], home: ['경상북도 경주', 'fan', 'namu'], mbti: ['INFP', 'fan', 'namu'],
              join: ['2023년 5월', 'fan', 'namu'], role: ['막내', 'fan', 'namu'],
              words: [['아니이~', 'fan', 'remind'], ['씨러', 'fan', 'remind']], nick: [['신라공주', 'fan', 'namu']],
              persona: '수줍은 막내지만 사투리가 터지면 누구보다 웃기다. 경주 이야기만 나오면 말이 많아진다.' },
  },

  /* 나이 관계 (대사 호칭): 원이 > 리브 = 미나미 > 메이 = 제나 */
  AGE: { woni: 0, liv: 1, minami: 1, may: 2, zena: 2 },
  FANDOM: ['리마인 (REMINE)', 'fan', 'namu'],

  /* 활동(에라) 타임라인. 날짜는 Wikipedia 기준 */
  ERAS: [
    { id: 'trainee',    title: '연습생',          date: '2022~2024.02', tag: 'fan',      scent: null },
    { id: 'uhuh',       title: 'Re:Scene · UhUh', date: '2024.03.26 (선공개 YoYo 2024.02.29)', tag: 'official', scent: ['플로럴', 'fan'] },
    { id: 'loveattack', title: 'SCENEDROME · LOVE ATTACK', date: '2024.08.27', tag: 'official', scent: ['앰버그리스', 'fan'] },
    { id: 'glowup',     title: 'Glow Up',         date: '2025.02.05', tag: 'official', scent: ['비누', 'fan'] },
    { id: 'dejavu',     title: 'Dearest · Deja Vu', date: '2025.07.02', tag: 'official', scent: ['비에 젖은 풀잎', 'fan'] },
    { id: 'lipbomb',    title: 'lip bomb · Heart Drop', date: '2025.11.25 (선공개 2025.11.06)', tag: 'official', scent: ['베리', 'fan'] },
    { id: 'runaway',    title: 'Runaway',         date: '2026.04.08', tag: 'official', scent: ['인센스', 'fan'] },
    { id: 'prettygirl', title: 'Pretty Girl',     date: '2026.07.08 (첫 음악방송 1위: 2026.07.14 더쇼)', tag: 'fan', scent: ['자몽', 'fan'] },
    { id: 'pulse',      title: 'PULSE · With',    date: '2026.11.03', tag: 'official', scent: ['머스크', 'fan'] },
  ],

  /* 활동별 머리 스타일. 아직 검증되지 않아서 비워 둠. 확인되면 채우면 돼요. (이미지 프롬프트용) */
  HAIR: {
    woni:   { pulse: ['앞머리를 내린 스타일 (색은 미확인)', 'official', 'isplus'] },
    liv:    {},
    minami: {},
    may:    { pulse: ['긴 머리 (색은 미확인)', 'official', 'isplus'] },
    zena:   {},
  },

  /* 2인 조합 이름 (팬 용어 사전 기준) */
  PAIRS: {
    'woni+liv':    { name: '우아즈',    tag: 'fan' },
    'woni+minami': { name: '원나미',    tag: 'fan' },
    'woni+may':    { name: '쪼물딱즈',  tag: 'fan' },
    'woni+zena':   { name: '맏막즈',    tag: 'fan' },
    'liv+minami':  { name: '06즈',      tag: 'fan' },
    'liv+may':     { name: '리트와 메트', tag: 'fan', also: '연습생즈 · 메리즈' },
    'liv+zena':    { name: '젤리즈',    tag: 'fan' },
    'minami+may':  { name: '메미즈',    tag: 'fan' },
    'minami+zena': { name: '제나미',    tag: 'fan' },
    'may+zena':    { name: '막내즈',    tag: 'fan', also: '08즈' },
  },

  /* 공식 캐릭터 레미니 (팬 용어 사전 기준, 공식 자료로 디자인 확인 필요) */
  MASCOTS: {
    woni:   { name: '조타',   animal: '고양이',   emoji: '🐱', tag: 'fan' },
    liv:    { name: '리뿌',   animal: '햄스터',   emoji: '🐹', tag: 'fan' },
    minami: { name: '밍',     animal: '바다표범', emoji: '🦭', tag: 'fan' },
    may:    { name: '얌',     animal: '코끼리',   emoji: '🐘', tag: 'fan' },
    zena:   { name: '쩨로밍', animal: '다람쥐',   emoji: '🐿️', tag: 'fan' },
  },

  /* 안원잘부 채널 */
  CHANNEL: { name: '안녕하세요원이입니다잘부탁드립니다 (안원잘부)', url: 'https://www.youtube.com/@helloiamwoninicetomeetyou', tag: 'fan' },
  OFFICIAL_CHANNEL: 'https://www.youtube.com/@RESCENE_official',

  /* 실제 제목이 확인된 안원잘부 영상 (방송노트 표 기준, 상황은 2026-12-30에 영상 자막으로 확인, 대사는 게임 창작)
     게임 속 내용은 제목을 바탕으로 한 게임용 재구성이에요. */
  /* v17.11: 실제 공개일 순서 (나무위키 회차 목록, 곰 대처법을 뺀 8편은 영상에서도 날짜 확인) */
  EPISODES: [
    { id: 'bear', date: '2026-02-10',    title: '곰을 만났을 때 대처법 (실전편)',            cast: ['woni'],                     outfit: 'casual', bg: 'ytstudio' },
    { id: 'wearere', date: '2026-06-12', title: '저희도 리센느입니다...',            cast: ['liv', 'may'],               outfit: 'lit',    bg: 'cafe' },
    { id: 'yaho', date: '2026-06-19',    title: "진짜 '야호' 하는지 물어봤습니다",    cast: ['woni', 'minami'],           outfit: 'gyaru',  bg: 'overseas_city' },
    { id: 'comment', date: '2026-06-26', title: '갑자기 떡상해서 찍는 댓글읽기',      cast: ['liv', 'may'],               outfit: 'casual', bg: 'ytstudio' },
    { id: 'minami1', date: '2026-06-28', title: '미나미의 본모습',                  cast: ['minami', 'woni'],           outfit: 'casual', bg: 'dorm' },
    { id: 'minami2', date: '2026-07-03', title: '미나미의 뿌리를 찾아서',            cast: ['minami', 'woni'],           outfit: 'japan',  bg: 'park' },
    { id: 'yankee', date: '2026-07-10',  title: '양키의 하루 배워보기',              cast: ['woni', 'minami'],           outfit: 'casual', bg: 'restaurant' },
    { id: 'unaired', date: '2026-07-17', title: '안원잘부 미방분',                  cast: ['woni', 'minami', 'zena'],   outfit: 'casual', bg: 'ytstudio' },
    { id: 'gyeongju', date: '2026-08-07',title: '경주에서 올라온 아이돌',            cast: ['zena', 'woni'],             outfit: 'silla',  bg: 'gyeongju' },
  ],
  /* 외전 장면이 없는 다른 회차 (제목·공개일은 나무위키 회차 목록 기준, 공개 순서) */
  EPISODES_OTHER: [
    ['2026-02-04', '안원잘부, 시작'],
    ['2026-02-06', '선민 삼촌과 콩나물 국밥'],
    ['2026-02-20', '교수님과 달팽이 요리'],
    ['2026-02-27', '인간에게 가장 위험한 동물 TOP 5'],
    ['2026-03-06', '갸루 출신 일본인에게 일본어 배우기'],
    ['2026-03-20', '갸루의 자세에 대해서 배워보았습니다'],
    ['2026-03-29', '인생 첫 파인다이닝에 간 셋'],
    ['2026-04-09', '미나미의 갸루라이브 메들리'],
    ['2026-04-17', '눈물 참기 대결'],
    ['2026-05-01', '하루종일 사투리만 써봤습니다'],
    ['2026-05-08', '10만 기념 Q&A'],
    ['2026-05-15', '선배지만 친구가 하고 싶어'],
    ['2026-05-22', '갸루와 거제에 왔습니다 (거제 1편)'],
    ['2026-05-29', '떡상 전 성수나들이 (사투리 2편)'],
    ['2026-06-05', '거제 2편'],
    ['2026-08-11', '제나야 말 좀 해라'],
    ['2026-08-14', '너 도와주러 온거야'],
    ['2026-08-21', '좋아하는 배우 따라가기 (게임 제목)'],
    ['2026-08-28', '원이 근황'],
    ['2026-09-04', '지금 기분이 어때요?'],
    ['2026-09-18', '추석 특집 제나의 트로트 메들리'],
    ['2026-09-22', '코러스 직캠'],
    ['2026-10-04', '오사카에서 생긴 일'],
    ['2026-10-12', '오사카 놀이공원 편 (게임 제목)'],
    ['2026-10-17', '언니 나 빼고 촬영 갔어?'],
    ['2026-10-25', '4인조 걸그룹 리센느'],
    ['2026-11-01', '원이를 찾아서 (특별편)'],
    ['2026-11-03', '리센느 연습실 급습'],
    ['2026-12-01', '컴백 전에 미리 찍은 편 (게임 제목)'],
    ['2026-12-06', '원이가 예측한 미래'],
    ['2026-12-13', '연말기념 멤버별로 선물주기'],
    ['2026-12-20', '안녕하세요원이입니다잘부탁드립니다'],
  ],

  /* 그림 규칙 */
  IMAGE: {
    situations: ['stage', 'practice', 'casual', 'pajama', 'cafe', 'gyaru', 'geoje', 'lit', 'met', 'silla', 'trot', 'japan'],
    eras: ['trainee', 'uhuh', 'loveattack', 'glowup', 'dejavu', 'lipbomb', 'runaway', 'prettygirl', 'pulse'],
    expressions: ['normal', 'smile', 'sad', 'surprise', 'think'],
    /* 새 장소의 그림이 없을 때 대신 보여 줄 기본 배경 */
    bgFallback: { practice_night: 'night', concert: 'stage', awards: 'stage', recording: 'studio', dorm_room: 'dorm', geoje_town: 'geoje', gyeongju: 'geoje',
                  chiba: 'geoje', themepark: 'geoje', workshop: 'studio', osaka: 'office', seongsu: 'cafe', fansign: 'studio', ytstudio: 'dorm' },
  },
};
