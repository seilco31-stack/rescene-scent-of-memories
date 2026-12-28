/* 시즌 7 · Pretty Girl · 첫 1위 · 운전연수 졸업식 · 바쁜 여름 · PULSE */
RG_ADD([
  {
    "id": "s7_pretty", "date": "2026-07-08", "dateType": "real", "title": "Pretty Girl",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["ceo"],
    "source": { "status": "verified", "urls": [{ "url": "https://namu.wiki/w/RESCENE/%EB%9D%BC%EC%9D%B4%EB%B8%8C%20%EB%B0%A9%EC%86%A1", "label": "라이브 방송 목록 (나무위키)" }, { "url": "https://en.wikipedia.org/wiki/Rescene", "label": "Pretty Girl 2026-07-08" }],
      "summary": "2026년 7월 8일 Pretty Girl 발매. 같은 날 다섯 명이 '안원잘부 명대사 월드컵' 라이브를 진행함(라이브 방송 목록, 기사). 향기 콘셉트는 자몽(팬 자료). 숙소와 회의 장면의 대사는 게임 창작." },
    "legacy": { "scene": "pretty" }, "rewards": { "items": ["Pretty Girl 향수 (자몽)"] }, "next": ["s7_firstwin"]
  },
  {
    "id": "s7_firstwin", "date": "2026-07-14", "dateType": "real", "title": "첫 1위",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": [],
    "source": { "status": "fan", "urls": [{ "url": "https://bangsongnote.com/info/rescene-woni-youtube-guide/", "label": "2026-07-14 SBS Life 더쇼 첫 1위 (회차 정리)" }],
      "summary": "2026년 7월 14일 더쇼에서 Pretty Girl로 데뷔 첫 음악방송 1위 (팬 자료). 이후 음악중심 7/25, 인기가요 7/26(LOVE ATTACK) 등. 대기실 대사와 수상 소감은 게임 창작이며 실제 발언이 아님." },
    "legacy": { "scene": "firstwin" }, "cg": "firstwin",
    "rewards": { "items": ["첫 1위 트로피 미니어처"], "fans": 5000, "flag": "firstWin" }, "next": ["s7_graduation"]
  },
  {
    "id": "s7_graduation", "date": "2026-07-03", "dateType": "real", "title": "운전연수 졸업식",
    "cast": ["woni", "may"], "npcs": ["seonmin", "youngwoo"],
    "source": { "status": "secondarySource", "urls": [{ "url": "https://isplus.com/article/view/isp202607040031", "label": "일간스포츠 · 운전연수 졸업식" }], "summary": "2026년 7월 3일 공개된 '나의 연수 아저씨' 졸업 회차. 음악방송 세트장처럼 꾸민 곳에서 깜짝 졸업식을 열고 손편지와 케이크를 전함(기사). 졸업 시험은 없었음. 삼촌들과 메이의 말은 게임 창작이며 실제 발언이 아님." },
    "requires": { "flags": ["driving1"] },
    "bg": "stage", "outfit": "casual", "bgm": "warm",
    "script": [
      { "on": ["woni"], "t": "음악방송 세트장. 연수 촬영인 줄 알고 온 원이가 두리번거린다." },
      { "s": "woni", "e": "surprise", "t": "어? 오늘 운전하는 날 아니에요? 왜 무대가 있어요?" },
      { "on": ["woni", "seonmin", "youngwoo"], "s": "seonmin", "e": "smile", "t": "(게임 속 대사) 원이야, 오늘은 운전 말고 졸업식이다!" },
      { "s": "youngwoo", "e": "smile", "t": "(게임 속 대사) 케이크도 있고, 직접 쓴 편지도 있어." },
      { "s": "woni", "e": "sad", "t": "편지요…? 잠깐만요, 저 지금 읽으면 울어요." },
      { "t": "졸업식 · 편지를 받은 원이에게" },
      { "c": [
        { "t": "\"지금 천천히 읽어 보자.\"", "fx": { "skill": 3, "trust": { "woni": 4 } }, "then": [{ "t": "원이는 한 줄씩 천천히 읽었다. 끝까지 읽는 데 한참이 걸렸다." }, { "s": "woni", "e": "sad", "t": "처음엔 시동도 못 걸었는데… 다 삼촌들 덕분이에요." }] },
        { "t": "\"먼저 케이크 촛불부터 끄자.\"", "fx": { "cond": 3, "trust": { "woni": 2 } }, "then": [{ "s": "woni", "e": "smile", "t": "소원은… 무사고! 평생 무사고요!" }, { "s": "seonmin", "e": "smile", "t": "(게임 속 대사) 그게 제일 좋은 소원이다." }] } ] },
      { "on": ["woni", "may"], "day": "그날 밤 · 숙소", "bg": "dorm", "s": "may", "e": "smile", "t": "언니, 졸업 축하해요. 이제 저 멀미 안 하게 운전해 줘요. 차멀메이도 졸업할래요." },
      { "s": "woni", "e": "smile", "t": "맡겨 둬. 안전운전 할게. 우이!" }
    ],
    "rewards": { "items": ["운전연수 졸업장"], "flag": "graduated" }, "next": ["s7_busy"]
  },
  {
    "id": "s7_busy", "date": "2026-06 ~ 10", "dateType": "real", "title": "바쁜 여름",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["dj"],
    "source": { "status": "secondarySource", "urls": [{ "url": "https://www.khan.co.kr/article/202610261359001/", "label": "경향신문 · 거제시 명예시민증" }, 
        { "url": "https://youtu.be/r0UJwMtX97I", "label": "모바일 축구 게임 광고 '거제 폭격기' (원본 영상)" },
        { "url": "https://geoje.go.kr/board/view.geoje?boardId=BBS_0000028&menuCd=DOM_000008902003004000&dataSid=306413707", "label": "거제시 (홍보대사·명예시민 관련)" } ],
      "summary": "2026년 여름 광고 촬영 여러 건, 7월 배성재의 텐(리브·메이). 9월 9일 거제시 명예시민으로 정해졌고, 10월 24일 한화리조트 거제 벨버디어에서 다섯 명 모두 증서를 받음(기사). 광고 브랜드는 게임에서 일반 이름으로 바꿈. 방송 대사는 게임 창작." },
    "bg": "office", "outfit": "casual", "bgm": "bright",
    "script": [
      { "on": ["woni", "liv", "minami", "may", "zena"], "t": "여름 일정표가 빈칸 없이 꽉 찼다." },
      { "s": "may", "e": "think", "t": "광고 촬영, 라디오, 그리고 오늘 들어온 거제 소식까지. 정리하면 이래요." },
      { "day": "라디오 · 7월 밤", "bg": "recording", "on": ["liv", "may", "dj"], "s": "dj", "e": "normal", "t": "(게임 속 진행 멘트) 오늘은 리브 씨, 메이 씨 두 분이 왔습니다!" },
      { "s": "liv", "e": "smile", "t": "리트와 메트 출장 왔어요! 너도? 나도!" },
      { "s": "may", "e": "normal", "t": "오늘은 대본대로… 아마 안 될 거예요." },
      { "day": "광고 촬영장", "bg": "studio", "on": ["woni", "zena"], "outfit": "stage", "s": "woni", "e": "smile", "t": "(게임 속 가상 광고) 게임 광고에서 '거제 폭격기'래! 공 차는 장면만 열 번 찍었어." },
      { "s": "zena", "e": "smile", "t": "언니 슛 진짜 세예. 카메라 감독님이 놀랐어예." },
      { "day": "9월 9일 · 거제에서 온 소식", "bg": "office", "on": ["woni", "liv", "minami", "may", "zena"], "outfit": "casual", "t": "거제시 명예시민으로 정해졌다는 소식이 왔다. 원이만이 아니라 다섯 명 모두다. 증서는 10월 24일 거제에서 받는다." },
      { "s": "woni", "e": "sad", "t": "홍보대사에 명예시민까지… 이제 우리 다섯 명 다 거제 사람이네." }
    ],
    "rewards": { "items": ["거제 명예시민증", "광고 촬영 대본"] }, "next": ["s7_pulse"]
  },
  {
    "id": "s7_pulse", "date": "2026-11-03", "dateType": "real", "title": "PULSE · With",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["ceo"],
    "source": { "status": "verified", "urls": [{ "url": "https://en.wikipedia.org/wiki/Rescene", "label": "PULSE 2026-11-03" }],
      "summary": "2026년 11월 3일 PULSE 발매, 리드곡 With. 향기 콘셉트는 머스크(팬 자료). 장면 대사는 게임 창작." },
    "legacy": { "scene": "pulse" }, "rewards": { "items": ["PULSE 향수 (머스크)"] }, "next": ["s8_announce"]
  }
]);
