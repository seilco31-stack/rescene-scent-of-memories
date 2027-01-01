/* 시즌 7 · Pretty Girl · 첫 1위 · 운전연수 졸업식 · 바쁜 여름 · PULSE */
RG_ADD([
  {
    "id": "s7_pretty", "cg": "prettygirl", "date": "2026-07-08", "dateType": "real", "title": "Pretty Girl",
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
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["seonmin", "youngwoo"],
    "source": {"status": "secondarySource", "urls": [{"url": "https://isplus.com/article/view/isp202607040031", "label": "일간스포츠 · 운전연수 졸업식"}], "summary": "2026년 7월 3일 공개된 '나의 연수 아저씨' 졸업 회차. 첫날과 같은 옷으로 최종 점검을 한 뒤 허무하게 끝내는 척하고, 음악방송 일정이 있던 원이의 대기실에 숨어 있다가 케이크와 손편지를 전함. 멤버들도 함께함(기사, 영상 자막으로 확인). 대사는 모두 게임 창작이며 실제 발언이 아님." },
    "requires": { "flags": ["driving1"] },
    "bg": "meeting_room", "outfit": "casual", "bgm": "warm",
    "script": [
      { "on": ["woni", "seonmin", "youngwoo"], "t": "첫 수업을 했던 바로 그 방. 세 사람은 첫날과 똑같은 옷을 입고 앉았다. 연수를 시작한 지 열한 달이 지났다." },
      { "s": "seonmin", "e": "normal", "t": "(게임 속 대사) 자, 최종 점검입니다. 노란불이면?" },
      { "s": "woni", "e": "smile", "t": "마음의 준비! …가 아니고, 멈출 준비요!" },
      { "s": "youngwoo", "e": "normal", "t": "(게임 속 대사) 좋아. 근데 오늘 원이 스케줄이 있어서… 여기까지 하자. 수고했다." },
      { "s": "woni", "e": "surprise", "t": "네? 이게 끝이에요? 열한 달인데? …아, 네. 감사했습니다." },
      { "day": "그날 밤 · 방송국 대기실", "bg": "backstage", "on": ["woni", "liv", "minami", "may", "zena"], "t": "무대를 마치고 돌아온 대기실. 불이 꺼져 있었다. 문이 열리는 순간, 구석에서 촛불 하나가 켜졌다." },
      { "on": ["woni", "seonmin", "youngwoo"], "s": "seonmin", "e": "smile", "t": "(게임 속 대사) 그렇게 끝낼 리가 있냐. 졸업 축하한다!" },
      { "s": "woni", "e": "sad", "t": "아 뭐야… 삼촌들 진짜… 저 아까 차에서 얼마나 서운했는데요!" },
      { "t": "졸업식 · 손편지를 받은 원이에게" },
      { "c": [
        { "t": "\"지금 천천히 읽어 보자.\"", "fx": { "skill": 3, "trust": { "woni": 4 } }, "then": [{ "t": "운전 이야기는 한 줄뿐이었다. 나머지는 전부 밥 잘 먹고, 잠 잘 자고, 아프지 말라는 말이었다." }, { "s": "woni", "e": "sad", "t": "운전 가르쳐 준 사람들이… 왜 건강 얘기만 해요…" }] },
        { "t": "\"먼저 케이크 촛불부터 끄자.\"", "fx": { "cond": 3, "trust": { "woni": 2 } }, "then": [{ "s": "woni", "e": "smile", "t": "소원은… 무사고! 평생 무사고요! 삼촌들도 같이요!" }, { "s": "youngwoo", "e": "smile", "t": "(게임 속 대사) 그게 제일 좋은 소원이다." }] } ] },
      { "on": ["woni", "liv", "minami", "may", "zena"], "s": "may", "e": "smile", "t": "언니, 졸업 축하해요. 이제 제 멀미도 졸업시켜 주세요." },
      { "s": "woni", "e": "smile", "t": "맡겨 둬라. 다음엔 내가 운전대 잡고 다섯 명 다 태운다. 우이!" }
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
      { "s": "zena", "e": "smile", "t": "언니 슛 진짜 세다. 카메라 감독님 놀라셨다이가." },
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
