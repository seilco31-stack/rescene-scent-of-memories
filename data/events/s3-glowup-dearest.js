/* 시즌 3 · Glow Up · 마피아 게임 · 라디오 · Dearest · PROJECT 326 */
RG_ADD([
  {
    "id": "s3_glowup", "date": "2025-02-05", "dateType": "real", "title": "Glow Up",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["ceo"],
    "source": { "status": "verified", "urls": [{ "url": "https://en.wikipedia.org/wiki/Rescene", "label": "Glow Up 2025-02-05" }], "summary": "2025년 2월 5일 두 번째 EP Glow Up." },
    "legacy": { "scene": "glowup" }, "rewards": { "items": ["Glow Up 향수 (비누)"] }, "next": ["s3_mafia"]
  },
  {
    "id": "s3_mafia", "date": "2026-03-15", "dateType": "virtual", "title": "마피아 게임의 밤",
    "cast": ["woni", "liv", "minami", "may", "zena"],
    "source": {"status": "fan", "urls": [{"url": "https://youtu.be/fvyCAWEptrQ", "label": "마피아 게임 편집 영상 (공식 채널 라이브 2026-03-15)"}], "summary": "2026년 3월 15일 공식 채널 라이브에서 멤버들이 아이스크림을 먹으며 마피아 게임을 함(편집 영상 설명과 자막으로 확인). 숙소라는 장소, 매니저가 사회를 보는 설정, 마피아가 누구였는지와 단서는 게임 창작. 대사는 모두 게임 창작이며 실제 발언이 아님." },
    "bg": "dorm", "outfit": "pajama", "bgm": "night",
    "script": [
      { "t": "저녁 라이브 준비가 끝난 숙소. 다섯 명이 아이스크림을 하나씩 들고 테이블에 둘러앉았다. 오늘의 놀이는 마피아 게임." },
      { "s": "woni", "e": "smile", "t": "사회는 매니저님! 마피아는 한 명. 자, 다들 눈 감아~ 실눈 뜨면 반칙이다." },
      { "t": "첫날 아침. 자기소개부터 돌아가며 하기로 했다." },
      { "s": "liv", "e": "smile", "t": "저는 이 마을에서 아이스크림 가게를 합니다. 마피아가 올 리 없죠? 근데 메이 씨, 아까부터 눈빛이 왜 그래요?" },
      { "s": "may", "e": "think", "t": "언니가 먼저 공격하는 게 더 수상해요. 이유는 세 가지예요. 첫째…" },
      { "s": "zena", "e": "surprise", "t": "메이야, 니 오늘 말 진짜 많다. 그래서 더 의심스럽다." },
      { "s": "woni", "e": "think", "t": "가만있어 봐, 내가 관상을 좀 보거든. …음. 하나도 모르겠다." },
      { "s": "minami", "e": "normal", "t": "…(아이스크림을 먹느라 아무 말이 없다)" },
      { "s": "liv", "e": "surprise", "t": "잠깐. 미나미가 제일 조용해! 원래 이렇게 조용한 사람 아니잖아!" },
      { "clue": "diary" },
      { "present": { "ask": "메이의 추리를 도와주자. 누가 마피아일까? 단서를 골라 보여 주자.", "answer": "diary",
        "ok": [{ "s": "manager", "t": "\"미나미, 연습 일지에 바를 정(正) 자 쓰는 버릇 있잖아. 아까 밤에 몰래 고른 메모에도 똑같이 표시돼 있더라.\"" }, { "s": "minami", "e": "surprise", "t": "앗! 먹는 척하면 안 들킬 줄 알았는데!" }, { "s": "may", "e": "smile", "t": "말이 많은 저는 시민이었어요. 다들 사과해 주세요." }, { "all": true, "e": "smile", "t": "\"시민 승리!\"" }],
        "ng": [{ "s": "may", "e": "sad", "t": "결국 제가 지목됐네요. …저 시민이에요. 설명을 너무 열심히 했나 봐요." }, { "s": "minami", "e": "smile", "t": "후후, 아이스크림이 맛있어서 말을 안 했을 뿐이에요. 마피아 승리!" }] } },
      { "c": [
        { "t": "\"다음 판은 라이어 게임으로!\"", "fx": { "team": 5, "cond": -3 }, "then": [{ "s": "liv", "e": "smile", "t": "좋아! 거짓말은 내가 전문이지. …아니, 방금 그 말은 취소!" }] },
        { "t": "\"내일 스케줄 있으니 오늘은 여기까지.\"", "fx": { "cond": 6 }, "then": [{ "s": "zena", "e": "smile", "t": "그럼 언니들 이불은 내가 펴 줄게. 메이야, 니도 온나." }] } ] }
    ],
    "rewards": { "items": ["마피아 카드"] }, "next": ["s3_radio"]
  },
  {
    "id": "s3_radio", "date": "2025-01-11", "dateType": "real", "title": "온에어",
    "cast": ["woni", "may", "liv"], "npcs": ["dj"],
    "source": { "status": "fan", "urls": [{ "url": "https://namu.wiki/w/RESCENE/%ED%99%9C%EB%8F%99", "label": "라디오 출연 목록 (나무위키)" }], "summary": "2025년 1월 11일 라디오 '배성재의 텐'에 원이·리브·메이 세 명이 출연한 기록이 있음(나무위키 라디오 출연 목록). 진행자의 말과 코너, 대화는 모두 게임 창작." },
    "bg": "recording", "outfit": "casual", "bgm": "warm",
    "script": [
      { "t": "라디오 부스. 'ON AIR' 불이 빨갛게 켜졌다." },
      { "s": "dj", "e": "normal", "t": "오늘의 게스트, 리센느입니다! 청취자분들께 인사 부탁드려요." },
      { "s": "woni", "e": "smile", "t": "안녕하세요, 리센느입니다! 오늘 원이, 리브, 메이 셋이 왔어요." },
      { "s": "dj", "e": "normal", "t": "문자가 많이 왔네요. '리센느 이름 뜻이 궁금해요.'" },
      { "c": [
        { "t": "메이에게 대답을 맡긴다", "fx": { "trust": { "may": 5 }, "fans": 600 }, "then": [{ "s": "may", "e": "normal", "t": "Re, Scene, Scent. 향기로 장면을 다시 떠올리게 하는 팀이에요." }, { "s": "dj", "e": "smile", "t": "정리 깔끔하네요." }] },
        { "t": "리브에게 즉석 라이브를 제안한다", "fx": { "trust": { "liv": 5 }, "fans": 800, "cond": -3 }, "then": [{ "s": "liv", "e": "surprise", "t": "지금요? 라이브요? …너도 듣고 싶어? 나도 부르고 싶어!" }, { "t": "짧은 라이브가 끝나자 문자창이 불이 났다." }] } ] },
      { "s": "woni", "e": "smile", "t": "라디오는 얼굴이 안 보여서 오히려 마음이 잘 전해지는 것 같아요." }
    ],
    "rewards": { "items": ["ON AIR 스티커"] }, "next": ["s3_dejavu"]
  },
  {
    "id": "s3_dejavu", "cg": "dejavu", "date": "2025-07-02", "dateType": "real", "title": "Dearest · Deja Vu",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["ceo"],
    "source": { "status": "verified", "urls": [{ "url": "https://en.wikipedia.org/wiki/Rescene", "label": "Dearest 2025-07-02" }], "summary": "2025년 7월 2일 싱글 앨범 Dearest, 리드곡 Deja Vu." },
    "legacy": { "scene": "dejavu" }, "rewards": { "items": ["Dearest 향수 (비에 젖은 풀잎)"] }, "next": ["s3_project326"]
  },
  {
    "id": "s3_project326", "cg": "project326", "date": "2025-08-09", "dateType": "real", "title": "PROJECT 326",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["fan"],
    "source": { "status": "secondarySource", "urls": [{ "url": "https://sports.khan.co.kr/article/202508110820013", "label": "스포츠경향 · 팬콘서트 Project 326" }, { "url": "https://reminder.io.kr/rescene/", "label": "2025 FAN-CON 'Project 326' 예매 일정 (팬 앱)" }],
      "summary": "2025년 8월 9일 오후 2시 성신여자대학교 운정그린캠퍼스 대강당에서 연 팬콘서트 'Project 326'(기사). 코너와 대사는 게임 창작." },
    "bg": "concert", "outfit": "stage", "bgm": "stage",
    "script": [
      { "t": "2025년 8월 9일 오전, 성신여대 운정그린캠퍼스 대강당. 팬콘서트 'PROJECT 326' 리허설. 객석은 아직 비어 있다." },
      { "s": "woni", "e": "think", "t": "326… 우리 데뷔한 날이잖아. 그날 생각하면 아직도 떨려." },
      { "s": "zena", "e": "smile", "t": "그때보다 우리 팬이 훨씬 많아졌어요." },
      { "on": ["woni", "liv", "minami", "may", "zena", "fan"], "t": "오후 2시. 객석이 리마인으로 가득 찼다." },
      { "s": "fan", "e": "smile", "t": "(응원봉을 흔들며) 리센느! 리센느!" },
      { "c": [
        { "t": "멤버별 편지 낭독 코너를 넣는다", "fx": { "trustAll": 4, "fans": 1500 }, "then": [{ "s": "liv", "e": "sad", "t": "리마인, 우리 노래 들어 줘서 고마워요. 너도? …나도 울어." }] },
        { "t": "팬들과 게임 코너를 넣는다", "fx": { "fans": 2000, "team": 4 }, "then": [{ "s": "minami", "e": "smile", "t": "지는 쪽은 갸루 포즈! 야호~" }] } ] },
      { "s": "may", "e": "smile", "t": "오늘 향기는 오래 기억날 것 같아요." }
    ],
    "rewards": { "items": ["PROJECT 326 응원 슬로건"], "fans": 1000 }, "next": ["s4_lipbomb"]
  }
]);
