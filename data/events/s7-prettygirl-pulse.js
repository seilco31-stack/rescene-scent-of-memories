/* 시즌 7 · Pretty Girl · 첫 1위 · 운전연수 졸업식 · 바쁜 여름 · PULSE */
RG_ADD([
  {
    "id": "s7_pretty", "date": "2026-07-08", "dateType": "real", "title": "Pretty Girl",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["ceo"],
    "source": { "status": "verified", "urls": [{ "url": "https://en.wikipedia.org/wiki/Rescene", "label": "Pretty Girl 2026-07-08" }],
      "summary": "2026년 7월 8일 Pretty Girl 발매. 향기 콘셉트는 자몽(팬 자료). 컴백 라이브와 명대사 월드컵 장면은 게임 창작." },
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
    "id": "s7_graduation", "date": "2026 여름", "dateType": "virtual", "title": "운전연수 졸업식",
    "cast": ["woni", "may"], "npcs": ["seonmin", "youngwoo"],
    "source": { "status": "pending", "urls": [], "summary": "'나의 연수 아저씨' 졸업 회차는 아직 원본을 찾지 못함. 게임용 가상 장면이며 삼촌들 대사는 실제 발언이 아님." },
    "requires": { "flags": ["driving1"] },
    "bg": "geoje_town", "outfit": "casual", "bgm": "warm",
    "script": [
      { "on": ["woni", "seonmin", "youngwoo"], "t": "(검증 대기 소재 · 게임용 가상 장면) 연수장 주차장. 현수막에 '졸업을 축하합니다'." },
      { "s": "seonmin", "e": "smile", "t": "(게임 속 대사) 원이야, 마지막 시험이다. 후진 주차 한 번에 성공하면 졸업!" },
      { "s": "woni", "e": "think", "t": "백미러, 사이드미러, 그리고… 우이! 깜빡이!" },
      { "t": "졸업 시험 · 후진 주차" },
      { "c": [
        { "t": "천천히, 미러를 번갈아 보며", "fx": { "skill": 3, "trust": { "woni": 4 } }, "then": [{ "t": "차가 선 안에 반듯하게 멈췄다." }, { "s": "youngwoo", "e": "smile", "t": "(게임 속 대사) 합격! 이제 삼촌들 없이도 되겠네." }] },
        { "t": "한 번 빼서 다시 맞추기", "fx": { "cond": 3, "trust": { "woni": 2 } }, "then": [{ "t": "두 번째 시도에 딱 맞게 들어갔다." }, { "s": "seonmin", "e": "smile", "t": "(게임 속 대사) 다시 맞추는 게 진짜 안전운전이야. 합격!" }] } ] },
      { "on": ["woni", "may", "seonmin", "youngwoo"], "s": "may", "e": "smile", "t": "언니, 이제 저 멀미 안 하게 운전해 줘요. 차멀메이 졸업할래요." },
      { "s": "woni", "e": "smile", "t": "삼촌들, 그동안 감사했습니다! 안전운전 할게요. 우이!" }
    ],
    "rewards": { "items": ["운전연수 졸업장"], "flag": "graduated" }, "next": ["s7_busy"]
  },
  {
    "id": "s7_busy", "date": "2026-06 ~ 09", "dateType": "real", "title": "바쁜 여름",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["dj"],
    "source": { "status": "fan", "urls": [
        { "url": "https://youtu.be/r0UJwMtX97I", "label": "모바일 축구 게임 광고 '거제 폭격기' (원본 영상)" },
        { "url": "https://geoje.go.kr/board/view.geoje?boardId=BBS_0000028&menuCd=DOM_000008902003004000&dataSid=306413707", "label": "거제시 (홍보대사·명예시민 관련)" } ],
      "summary": "2026년 여름 광고 촬영 여러 건, 6/14 박명수의 라디오쇼 전화 연결, 7/22 배성재의 텐(리브·메이), 9/9 거제시 명예시민(팬 자료). 광고 브랜드는 게임에서 일반 이름으로 바꿈. 방송 대사는 게임 창작." },
    "bg": "office", "outfit": "casual", "bgm": "bright",
    "script": [
      { "on": ["woni", "liv", "minami", "may", "zena"], "t": "여름 일정표가 빈칸 없이 꽉 찼다." },
      { "s": "may", "e": "think", "t": "광고 촬영, 라디오, 그리고 9월엔 거제 명예시민. 정리하면 이래요." },
      { "day": "라디오 · 7월 밤", "bg": "recording", "on": ["liv", "may", "dj"], "s": "dj", "e": "normal", "t": "(게임 속 진행 멘트) 오늘은 리브 씨, 메이 씨 두 분이 왔습니다!" },
      { "s": "liv", "e": "smile", "t": "리트와 메트 출장 왔어요! 너도? 나도!" },
      { "s": "may", "e": "normal", "t": "오늘은 대본대로… 아마 안 될 거예요." },
      { "day": "광고 촬영장", "bg": "studio", "on": ["woni", "zena"], "outfit": "stage", "s": "woni", "e": "smile", "t": "(게임 속 가상 광고) 게임 광고에서 '거제 폭격기'래! 공 차는 장면만 열 번 찍었어." },
      { "s": "zena", "e": "smile", "t": "언니 슛 진짜 세예. 카메라 감독님이 놀랐어예." },
      { "day": "9월 · 거제", "bg": "geoje_town", "on": ["woni"], "outfit": "geoje", "t": "거제시 명예시민증을 받는 날. 원이는 고향 사람들 앞에서 고개를 숙였다." },
      { "s": "woni", "e": "sad", "t": "홍보대사에 명예시민까지… 거제의 딸, 더 열심히 할게요." }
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
