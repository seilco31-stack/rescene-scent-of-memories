/* 시즌 4 · lip bomb · 배성재의 텐 · 나의 연수 아저씨 · 안원잘부 시작 */
RG_ADD([
  {
    "id": "s4_lipbomb", "date": "2025-11-25", "dateType": "real", "title": "lip bomb",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["ceo"],
    "source": { "status": "verified", "urls": [{ "url": "https://en.wikipedia.org/wiki/Rescene", "label": "lip bomb 2025-11-25, Heart Drop 2025-11-06" }], "summary": "2025년 11월 6일 선공개 Heart Drop, 11월 25일 세 번째 EP lip bomb." },
    "legacy": { "scene": "lipbomb" }, "rewards": { "items": ["lip bomb 향수 (베리)"] }, "next": ["s4_ten"]
  },
  {
    "id": "s4_ten", "date": "2025-12-05", "dateType": "real", "title": "배성재의 텐",
    "cast": ["woni"], "npcs": ["dj"],
    "source": { "status": "verified", "urls": [{ "url": "https://x.com/RESCENEofficial/status/1996922502594134299", "label": "리센느 공식 X · 원이 출연 안내" }, 
        { "url": "https://youtu.be/yrXb2R3ii1U", "label": "출연 영상 1 (나무위키 미러 인용, 원본 미확인)" },
        { "url": "https://youtu.be/xgFjQcR5WDA", "label": "출연 영상 2 (나무위키 미러 인용, 원본 미확인)" } ],
      "summary": "2025년 12월 5일 밤 10시 SBS 파워FM '배성재의 텐'에 원이가 출연(공식 X 안내). 다른 멤버가 함께 나왔다는 자료는 없어 원이 혼자 나온 장면으로 구성. 숙소 장면과 진행자·멤버의 말은 모두 게임 창작." },
    "bg": "recording", "outfit": "casual", "bgm": "warm",
    "script": [
      { "t": "SBS 파워FM 스튜디오. 밤 10시, 'ON AIR'. 오늘은 원이 혼자다." },
      { "s": "dj", "e": "normal", "t": "(게임 속 진행 멘트) 오늘의 손님, 리센느 원이 씨입니다!" },
      { "s": "woni", "e": "smile", "t": "안녕하세요, 리센느 원이입니다! 혼자 오니까 의자가 되게 넓네요." },
      { "day": "같은 시각 · 숙소", "bg": "dorm", "on": ["liv", "minami", "may", "zena"], "t": "숙소에서는 네 명이 라디오 앞에 모여 앉았다." },
      { "s": "liv", "e": "smile", "t": "언니 목소리다! 너도 떨려? 나도 떨려!" },
      { "s": "zena", "e": "normal", "t": "쉿, 언니 말해요. 조용히 들어요." },
      { "c": [
        { "t": "응원 문자를 보낸다", "fx": { "trust": { "liv": 3, "may": 3 }, "fans": 900 }, "then": [{ "s": "may", "e": "think", "t": "짧고 정확하게. '언니, 말 빨라요. 물 마셔요.'" }, { "s": "minami", "e": "smile", "t": "마지막에 야호~ 도 붙여 줘!" }] },
        { "t": "끝나고 먹을 야식을 준비한다", "fx": { "trust": { "woni": 3, "zena": 3 }, "fans": 900 }, "then": [{ "s": "zena", "e": "smile", "t": "언니 오면 배고플 텐데. 따뜻한 걸로 해요." }, { "s": "minami", "e": "smile", "t": "좋아! 몰래 준비!" }] } ] },
      { "day": "생방송이 끝나고", "bg": "recording", "on": ["woni", "dj"], "s": "woni", "e": "smile", "t": "라디오 너무 재밌어요! 다음엔 멤버들이랑 같이 올게요." },
      { "t": "청취자 게시판에 리센느 이름이 한참 올라왔다. (게임 속 반응)" }
    ],
    "rewards": { "items": ["텐 출연 기념 큐카드"], "fans": 800 }, "next": ["s4_driving1"]
  },
  {
    "id": "s4_driving1", "date": "2025-08-15", "dateType": "real", "title": "나의 연수 아저씨",
    "cast": ["woni"], "npcs": ["seonmin", "youngwoo"],
    "source": { "status": "fan", "urls": [{ "url": "https://namu.wiki/w/%EC%9B%90%EC%9D%B4", "label": "나의 연수 아저씨 회차 목록 (나무위키)" }, 
        { "url": "https://youtu.be/--QzVnSp-UI", "t": "753", "label": "나의 연수 아저씨 관련 영상 (나무위키 미러 인용)" },
        { "url": "https://www.namu.moe/w/RESCENE/여담", "label": "스튜디오ㅋㅇㅋ 채널, 이선민·유영우 출연" } ],
      "summary": "원이가 개그맨 이선민, 유영우와 함께 운전 연수를 받는 콘텐츠 '나의 연수 아저씨'(채널 스튜디오ㅋㅇㅋ). 첫 회는 2025년 8월 15일 공개(나무위키 회차 목록). 여기서 '우이!'라는 유행어가 나왔다고 함(팬 자료). 장면의 대사는 게임 창작." },
    "bg": "geoje_town", "outfit": "casual", "bgm": "bright",
    "script": [
      { "day": "운전 연수 1일 차", "on": ["woni", "seonmin", "youngwoo"], "t": "연수용 차 앞. 원이가 운전석 문을 열기 전에 크게 심호흡을 했다." },
      { "s": "seonmin", "e": "normal", "t": "(게임 속 대사) 자, 원이 학생. 안전벨트부터!" },
      { "s": "woni", "e": "surprise", "t": "벨트! 했어요! 거울도 맞췄어요! 그 다음이… 시동?" },
      { "s": "youngwoo", "e": "normal", "t": "(게임 속 대사) 천천히, 천천히. 브레이크 밟고 시동." },
      { "s": "woni", "e": "smile", "t": "우이! 걸렸다!" },
      { "t": "안전운전 미션 1 · 출발 전 점검" },
      { "c": [
        { "t": "\"사이드미러, 룸미러, 좌석부터 다시 확인하자.\"", "fx": { "skill": 3, "trust": { "woni": 4 } }, "flagNote": "safe", "then": [{ "s": "seonmin", "e": "smile", "t": "(게임 속 대사) 좋아요, 기본이 제일 중요해요." }, { "s": "woni", "e": "smile", "t": "기본기! 춤이랑 똑같네요." }] },
        { "t": "\"일단 출발해 보자!\"", "fx": { "cond": -4, "trust": { "woni": 1 } }, "then": [{ "s": "youngwoo", "e": "surprise", "t": "(게임 속 대사) 잠깐, 잠깐! 사이드 브레이크!" }, { "s": "woni", "e": "sad", "t": "아… 차가 안 나가는 이유가 있었네요." }] } ] },
      { "s": "woni", "e": "smile", "t": "삼촌들, 오늘 감사합니다. 다음엔 꼭 혼자 주차해 볼게요!" }
    ],
    "rewards": { "items": ["연수 차량 L 스티커"], "flag": "driving1" }, "next": ["s4_driving2"]
  },
  {
    "id": "s4_driving2", "date": "2026-03-27", "dateType": "real", "title": "우이! 안전운전 미션",
    "cast": ["woni", "may"], "npcs": ["seonmin"],
    "source": { "status": "fan", "urls": [{ "url": "https://namu.wiki/w/%EC%9B%90%EC%9D%B4", "label": "나의 연수 아저씨 회차 목록 (나무위키)" }, { "url": "https://youtu.be/2ej7jEBCJnQ", "label": "메이 '차멀메이' 관련 영상 (나무위키 미러 인용)" }],
      "summary": "2026년 3월 27일 공개 회차에 리센느 멤버들이 함께 탔음(나무위키 회차 목록). 메이가 차멀미를 보여 '차멀메이'라는 별명이 생겼다는 팬 자료. 게임에서는 메이 한 명만 태운 장면으로 다시 구성했고 커브 길·주차 미션은 게임 창작." },
    "requires": { "events": ["s4_driving1"] },
    "bg": "geoje_town", "outfit": "casual", "bgm": "bright",
    "script": [
      { "day": "운전 연수 · 동승 미션", "on": ["woni", "may", "seonmin"], "t": "오늘은 뒷좌석에 동승자가 탔다. 메이다." },
      { "s": "may", "e": "normal", "t": "언니, 저 멀미 조금 있어요. 천천히 부탁드려요." },
      { "s": "woni", "e": "smile", "t": "걱정 마. 오늘 나는 세상에서 제일 부드러운 운전자야." },
      { "t": "안전운전 미션 2 · 커브 길" },
      { "c": [
        { "t": "\"속도 줄이고, 브레이크는 미리 살살.\"", "fx": { "trust": { "may": 5, "woni": 3 }, "skill": 2 }, "then": [{ "s": "may", "e": "smile", "t": "…어? 괜찮아요. 언니 운전 부드러워요." }, { "s": "seonmin", "e": "smile", "t": "(게임 속 대사) 동승자 배려 100점!" }] },
        { "t": "\"빨리 지나가면 멀미할 시간도 없지!\"", "fx": { "cond": -6, "trust": { "may": -2 } }, "then": [{ "s": "may", "e": "sad", "t": "언니… 창문 좀… 열어 주세요." }, { "t": "그날 메이에게 '차멀메이'라는 별명이 붙었다." }] } ] },
      { "t": "안전운전 미션 3 · 주차" },
      { "c": [
        { "t": "후방 카메라와 사이드미러를 번갈아 보게 한다", "fx": { "skill": 3, "trust": { "woni": 4 } }, "then": [{ "s": "woni", "e": "smile", "t": "우이! 한 번에 들어갔다!" }] },
        { "t": "메이가 밖에서 수신호를 해 준다", "fx": { "trust": { "woni": 3, "may": 3 }, "team": 3 }, "then": [{ "s": "may", "e": "smile", "t": "왼쪽으로 조금… 스톱. 완벽해요." }] } ] }
    ],
    "rewards": { "items": ["안전운전 배지"], "flag": "driving2" }, "next": ["s4_anwon_start"]
  },
  {
    "id": "s4_anwon_start", "date": "2026-02-04", "dateType": "real", "title": "안원잘부, 시작",
    "cast": ["woni"], "npcs": ["ceo"],
    "source": { "status": "fan", "urls": [{ "url": "https://namu.wiki/w/%EC%95%88%EB%85%95%ED%95%98%EC%84%B8%EC%9A%94%EC%9B%90%EC%9D%B4%EC%9E%85%EB%8B%88%EB%8B%A4%EC%9E%98%EB%B6%80%ED%83%81%EB%93%9C%EB%A6%BD%EB%8B%88%EB%8B%A4", "label": "채널 개설일과 회차 목록 (나무위키)" }, { "url": "https://www.youtube.com/@helloiamwoninicetomeetyou", "label": "안원잘부 채널" }, { "url": "https://bangsongnote.com/info/rescene-woni-youtube-guide/", "label": "안원잘부 회차 정리" }],
      "summary": "원이의 개인 채널 '안녕하세요원이입니다잘부탁드립니다'. 2026년 2월 4일 개설(나무위키). 채널 이름을 정하는 회의 장면은 게임 창작." },
    "legacy": { "scene": "anwon", "to": "매니저님!! 안원잘부" },
    "rewards": { "items": ["안원잘부 구독 버튼"] }, "next": ["s4_bear"]
  },
  {
    "id": "s4_bear", "date": "2026-02-10", "dateType": "real", "title": "원이의 팁 - 곰 대처법",
    "cast": ["woni"], "npcs": ["ceo"],
    "source": { "status": "fan", "urls": [{ "url": "https://namu.wiki/w/%EC%95%88%EB%85%95%ED%95%98%EC%84%B8%EC%9A%94%EC%9B%90%EC%9D%B4%EC%9E%85%EB%8B%88%EB%8B%A4%EC%9E%98%EB%B6%80%ED%83%81%EB%93%9C%EB%A6%BD%EB%8B%88%EB%8B%A4", "label": "안원잘부 회차 목록 (나무위키)" }, { "url": "https://bangsongnote.com/info/rescene-woni-youtube-guide/", "label": "회차 정리: 대표가 곰 탈을 쓰고 곰 대처법 시연 (약 12분)" }],
      "summary": "2026년 2월 10일 공개 회차(나무위키 회차 목록). 소속사 대표가 곰 역할로 원이와 곰 대처법을 시연함. 게임의 대표 캐릭터는 가상의 '꾸대표'로 바꿔 표현. 대사는 게임 창작." },
    "bg": "ytstudio", "outfit": "casual", "bgm": "bright",
    "script": [
      { "on": ["woni"], "t": "[안원잘부] 오늘의 아이템: 원이의 팁 - 곰 대처법." },
      { "s": "woni", "e": "smile", "t": "산에서 곰을 만났을 때! 오늘은 아주 특별한 곰이 도와주실 거예요." },
      { "on": ["woni", "ceo"], "s": "ceo", "e": "surprise", "t": "(곰 탈을 쓰고) …이거 생각보다 덥네요." },
      { "s": "woni", "e": "surprise", "t": "대표님 곰이다! 여러분, 절대 등 보이고 뛰지 마세요!" },
      { "c": [
        { "t": "\"대표님 곰, 천천히 다가와 주세요\"", "fx": { "fans": 1500, "trust": { "woni": 3 } }, "then": [{ "s": "ceo", "e": "smile", "t": "(곰 탈) 어흥… 이렇게요?" }, { "s": "woni", "e": "smile", "t": "눈 피하지 말고, 천천히 뒷걸음질~ 잘하셨어요, 곰님!" }] },
        { "t": "\"원이가 곰을 설득해 보기\"", "fx": { "fans": 1800, "cond": 3 }, "then": [{ "s": "woni", "e": "smile", "t": "곰님, 저희 리센느 노래 한 곡만 듣고 가세요~" }, { "s": "ceo", "e": "smile", "t": "(곰 탈) …명곡이네요. 그냥 갈게요." }] } ] },
      { "t": "편집 후 업로드. 댓글창에 \"대표님 곰 탈 레전드\"가 줄줄이 달렸다. (게임 속 반응)" }
    ],
    "rewards": { "items": ["곰 탈 키링"], "flag": "anwonOpen" }, "next": ["s5_redray"]
  }
]);
