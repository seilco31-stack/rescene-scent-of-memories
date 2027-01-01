/* 시즌 2 · 데뷔 (YoYo · UhUh · LOVE ATTACK · 자체 예능) */
RG_ADD([
  {
    "id": "s2_yoyo", "cg": "yoyo", "date": "2024-02-29", "dateType": "real", "title": "YoYo 선공개",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["ceo"],
    "source": { "status": "verified", "urls": [{ "url": "https://en.wikipedia.org/wiki/Rescene", "label": "YoYo 선공개 2024-02-29" }],
      "summary": "2024년 2월 29일 선공개 싱글 YoYo 공개." },
    "bg": "dorm", "outfit": "casual", "bgm": "night",
    "script": [
      { "day": "2024.02.29 · 밤 11시 55분", "t": "숙소 거실. 다섯 명이 휴대폰 하나를 가운데 두고 둘러앉았다." },
      { "s": "liv", "e": "surprise", "t": "5분 남았어. 너도 떨려? 나도!" },
      { "s": "zena", "e": "normal", "t": "아니이… 나 손에 땀 난다." },
      { "s": "minami", "e": "smile", "t": "카운트다운 해요! 당당하게!" },
      { "all": true, "e": "surprise", "t": "\"3, 2, 1…!\"" },
      { "t": "자정. 첫 노래 YoYo가 세상에 나왔다." },
      { "c": [
        { "t": "\"다 같이 처음부터 끝까지 들어 보자.\"", "fx": { "trustAll": 3, "team": 4 }, "then": [{ "s": "woni", "e": "sad", "t": "…우리 목소리가 진짜 음원으로 나온다. 실감이 안 나." }] },
        { "t": "\"첫 댓글 같이 읽어 볼까?\"", "fx": { "fans": 300, "trust": { "may": 3 } }, "then": [{ "s": "may", "e": "smile", "t": "\"목소리 좋다\"… 이거 캡처해도 돼요? 평생 간직할래요." }] } ] },
      { "s": "ceo", "e": "smile", "on": ["ceo"], "t": "(메시지) 다들 수고했어요. 한 달 뒤, 진짜 데뷔예요." }
    ],
    "rewards": { "items": ["YoYo 첫 재생 기록"] }, "next": ["s2_showcase"]
  },
  {
    "id": "s2_showcase", "date": "2024-03-26", "dateType": "real", "title": "UhUh 데뷔 쇼케이스",
    "cast": ["woni", "liv", "minami", "may", "zena"],
    "source": { "status": "verified", "urls": [{ "url": "https://en.wikipedia.org/wiki/Rescene", "label": "Re:Scene 2024-03-26, 타이틀 UhUh" }],
      "summary": "2024년 3월 26일 싱글 앨범 Re:Scene, 타이틀곡 UhUh로 정식 데뷔. 쇼케이스 대기실 장면은 게임 창작." },
    "legacy": { "scene": "debut" },
    "rewards": { "items": ["Re:Scene 향수 (플로럴)", "데뷔 무대 포토카드"] }, "next": ["s2_debut_week"]
  },
  {
    "id": "s2_debut_week", "date": "2024-03~04", "dateType": "virtual", "title": "신인의 하루",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["ceo"],
    "source": { "status": "fiction", "urls": [], "summary": "" },
    "legacy": { "scene": "debut_week" }, "next": ["s2_loveattack"]
  },
  {
    "id": "s2_loveattack", "date": "2024-08-27", "dateType": "real", "title": "LOVE ATTACK",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["ceo"],
    "source": { "status": "verified", "urls": [{ "url": "https://en.wikipedia.org/wiki/Rescene", "label": "SCENEDROME 2024-08-27" }],
      "summary": "2024년 8월 27일 첫 EP SCENEDROME, 타이틀 LOVE ATTACK. 당시 성적에 대한 대사는 게임 창작." },
    "legacy": { "scene": "loveattack" },
    "rewards": { "items": ["SCENEDROME 향수 (앰버그리스)"] }, "next": ["s2_selfvariety"]
  },
  {
    "id": "s2_selfvariety", "date": "2024 가을", "dateType": "virtual", "title": "우리끼리 예능",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["pd"],
    "source": { "status": "fiction", "urls": [], "summary": "자체 예능의 구체적인 회차는 아직 확인하지 않아, 게임 창작 장면으로 구성." },
    "bg": "ytstudio", "outfit": "casual", "bgm": "bright",
    "script": [
      { "on": ["pd", "woni", "liv"], "t": "첫 자체 예능 촬영. 테이블 위에 미션 카드가 엎어져 있다." },
      { "s": "pd", "e": "normal", "t": "오늘은 '멤버 몰래 칭찬 릴레이'예요. 들키면 벌칙!" },
      { "s": "woni", "e": "smile", "t": "진행은 제가 할게요. 자, 첫 번째 카드!" },
      { "s": "liv", "e": "surprise", "t": "벌칙이 뭔데요? 너도 몰라? 나도 몰라!" },
      { "on": ["minami", "may", "zena"], "s": "minami", "e": "smile", "t": "(속삭이며) 메이, 오늘 머리 예쁘다. …이거 들키면 안 되는 거지?" },
      { "s": "may", "e": "normal", "t": "목소리가 너무 커요, 언니. 다 들렸어요." },
      { "s": "zena", "e": "smile", "t": "아니이~ 벌칙 당첨이네." },
      { "c": [
        { "t": "\"벌칙은 사투리로 애교 3종\"", "fx": { "fans": 800, "trust": { "zena": 3, "minami": 2 } }, "then": [{ "s": "minami", "e": "surprise", "t": "제가 사투리를? 제나, 가르쳐 줘!" }, { "s": "zena", "e": "smile", "t": "따라 해 봐라. \"오빠야~\" 아니고 \"리마인아~\"" }] },
        { "t": "\"벌칙은 매니저가 대신 받기\"", "fx": { "trustAll": 2, "team": 4 }, "then": [{ "all": true, "e": "smile", "t": "\"매니저님 최고!\"" }, { "t": "매니저의 어설픈 춤이 이날 최고의 장면이 됐다." }] } ] },
      { "s": "pd", "e": "smile", "t": "이거 반응 좋겠는데요? 다음에도 찍어요." }
    ],
    "rewards": { "items": ["미션 카드 한 장"], "fans": 500 }, "next": ["s3_glowup"]
  }
]);
