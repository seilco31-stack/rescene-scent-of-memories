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
      { "s": "zena", "e": "normal", "t": "쉿, 언니 말한다. 조용히 들어 보자." },
      { "c": [
        { "t": "응원 문자를 보낸다", "fx": { "trust": { "liv": 3, "may": 3 }, "fans": 900 }, "then": [{ "s": "may", "e": "think", "t": "짧고 정확하게. '언니, 말 빨라요. 물 마셔요.'" }, { "s": "minami", "e": "smile", "t": "마지막에 야호~ 도 붙여 줘!" }] },
        { "t": "끝나고 먹을 야식을 준비한다", "fx": { "trust": { "woni": 3, "zena": 3 }, "fans": 900 }, "then": [{ "s": "zena", "e": "smile", "t": "언니 오면 배고플 텐데. 따뜻한 걸로 하자." }, { "s": "minami", "e": "smile", "t": "좋아! 몰래 준비!" }] } ] },
      { "day": "생방송이 끝나고", "bg": "recording", "on": ["woni", "dj"], "s": "woni", "e": "smile", "t": "라디오 너무 재밌어요! 다음엔 멤버들이랑 같이 올게요." },
      { "t": "청취자 게시판에 리센느 이름이 한참 올라왔다. (게임 속 반응)" }
    ],
    "rewards": { "items": ["텐 출연 기념 큐카드"], "fans": 800 }, "next": ["s4_driving1"]
  },
  {
    "id": "s4_driving1", "date": "2025-08-15", "dateType": "real", "title": "나의 연수 아저씨",
    "cast": ["woni"], "npcs": ["seonmin", "youngwoo"],
    "source": {"status": "fan", "urls": [{"url": "https://namu.wiki/w/%EC%9B%90%EC%9D%B4", "label": "나의 연수 아저씨 회차 목록 (나무위키)"}, {"url": "https://www.namu.moe/w/RESCENE/여담", "label": "스튜디오ㅋㅇㅋ 채널, 이선민·유영우 출연"}], "summary": "원이가 개그맨 이선민, 유영우와 함께하는 '나의 연수 아저씨'(채널 스튜디오ㅋㅇㅋ) 첫 회, 2025년 8월 15일 공개. 필기시험도 보기 전이라 이론 수업과 삼촌이 운전하는 차 시승이 중심이고, 이날 호칭을 '삼촌'으로 정함(영상 자막으로 확인). '우이!'는 팬 자료에 있는 유행어로 영상 자막에서는 확인하지 못함. 대사는 모두 게임 창작이며 실제 발언이 아님." },
    "bg": "meeting_room", "outfit": "casual", "bgm": "bright",
    "script": [
      { "day": "운전 연수 1일 차 · 이론 수업", "on": ["woni", "seonmin", "youngwoo"], "t": "차에 타기도 전에 화이트보드부터 나왔다. 원이는 아직 필기시험도 안 본, 완전한 0%다." },
      { "s": "seonmin", "e": "normal", "t": "(게임 속 대사) 자, 문제입니다. 페달이 두 개 있어요. 각각 뭘까요?" },
      { "s": "woni", "e": "think", "t": "하나는 앞으로 가는 거고… 하나는… 옆으로 가는 거?" },
      { "s": "youngwoo", "e": "surprise", "t": "(게임 속 대사) 옆으로 가는 차가 어딨어!" },
      { "s": "woni", "e": "smile", "t": "꽃게도 옆으로 가잖아요! …아, 근데 두 분을 뭐라고 부르면 돼요? 삼촌? 삼촌들 해요!" },
      { "t": "수업 1 · 무엇부터 배울까" },
      { "c": [
        { "t": "\"멈추는 것부터. 브레이크가 먼저야.\"", "fx": { "skill": 3, "trust": { "woni": 4 } }, "flagNote": "safe", "then": [{ "s": "seonmin", "e": "smile", "t": "(게임 속 대사) 그렇지. 가는 것보다 서는 게 먼저다." }, { "s": "woni", "e": "smile", "t": "춤도 멈추는 동작이 제일 어려운데. 똑같네요!" }] },
        { "t": "\"신호등 색깔부터 맞혀 볼까?\"", "fx": { "cond": 3, "trust": { "woni": 2 } }, "then": [{ "s": "woni", "e": "smile", "t": "빨강 서고, 초록 가고. 노랑은… 마음의 준비!" }, { "s": "youngwoo", "e": "surprise", "t": "(게임 속 대사) 반은 맞았는데 왜 불안하지…" }] } ] },
      { "day": "삼촌 차 시승", "bg": "car", "on": ["woni", "seonmin", "youngwoo"], "t": "오늘 운전대는 삼촌이 잡았다. 두 삼촌은 길 하나 고르는 데도 티격태격이다." },
      { "s": "woni", "e": "smile", "t": "삼촌들 싸우는 게 신호등보다 더 헷갈려요. …그래도 옆자리 재밌다. 우이!" },
      { "s": "woni", "e": "normal", "t": "멤버들이 제가 운전하면 안 탄대요. 두고 봐요. 필기부터 딱 붙어서 다 태울 거예요." }
    ],
    "rewards": { "items": ["연수 차량 L 스티커"], "flag": "driving1" }, "next": ["s4_driving2"]
  },
  {
    "id": "s4_driving2", "date": "2026-03-27", "dateType": "real", "title": "우이! 안전운전 미션",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["seonmin"],
    "source": {"status": "fan", "urls": [{"url": "https://youtu.be/2ej7jEBCJnQ", "label": "멤버들과 함께한 회차 (2026-03-27)"}, {"url": "https://namu.wiki/w/%EC%9B%90%EC%9D%B4", "label": "나의 연수 아저씨 회차 목록 (나무위키)"}], "summary": "2026년 3월 27일 공개 회차. 원이는 면허를 딴 지 1년이 안 돼 큰 차를 몰지 못하고 삼촌이 운전, 원이는 매니저 역할을 함. 다섯 명이 모두 타고 메이가 멀미를 했으며, 신곡 후렴 맛보기와 한강 피크닉이 나옴(영상 자막으로 확인). '차멀메이'는 팬 별명이고 누가 지었는지는 게임 창작. 대사는 모두 게임 창작이며 실제 발언이 아님." },
    "requires": { "events": ["s4_driving1"] },
    "bg": "car", "outfit": "casual", "bgm": "bright",
    "script": [
      { "day": "운전 연수 · 멤버들과 함께", "on": ["woni", "liv", "minami", "may", "zena", "seonmin"], "t": "면허를 딴 지 아직 1년이 안 된 원이는 큰 차를 몰 수 없다. 그래서 오늘 운전대는 삼촌이, 매니저 노릇은 원이가 맡았다." },
      { "s": "woni", "e": "smile", "t": "자, 연예인분들 탑승하실게요~ 안전벨트 다 했습니까? 마, 뒤에 확인!" },
      { "s": "liv", "e": "smile", "t": "원이 매니저님! 물이요! 음악이요! 아, 그리고 창문도요!" },
      { "s": "may", "e": "sad", "t": "저… 죄송한데, 출발한 지 5분 됐는데 벌써 속이 이상해요." },
      { "t": "안전운전 미션 · 멀미하는 메이를 지켜라" },
      { "c": [
        { "t": "\"메이는 앞자리로. 삼촌, 천천히 가 주세요.\"", "fx": { "trust": { "may": 5, "woni": 3 }, "skill": 2 }, "then": [{ "s": "seonmin", "e": "smile", "t": "(게임 속 대사) 알겠습니다. 물 한 컵 올려놔도 안 쏟아지게 갈게요." }, { "s": "may", "e": "smile", "t": "…살 것 같아요. 앞이 보이니까 훨씬 나아요." }] },
        { "t": "\"노래 부르면 멀미를 잊을지도 몰라!\"", "fx": { "cond": -4, "trust": { "liv": 2, "may": -1 } }, "then": [{ "t": "다 같이 곧 나올 신곡의 후렴을 흥얼거렸다. 메이만 창밖 먼 곳을 보고 있었다." }, { "s": "may", "e": "sad", "t": "노래는 좋은데요… 제 속은 아직 활동 준비가 안 됐어요." }] } ] },
      { "s": "zena", "e": "smile", "t": "메이야, 니 오늘부터 '차멀메이' 해라. 입에 착 붙는다." },
      { "day": "한강", "bg": "park", "on": ["woni", "liv", "minami", "may", "zena"], "t": "한강 잔디밭에 돗자리를 폈다. 땅에 발이 닿자 메이의 얼굴색이 돌아왔다." },
      { "s": "minami", "e": "smile", "t": "언니, 매니저 진짜 잘한다! 햄버거도 다섯 개 정확해요!" },
      { "t": "돌아가기 전 · 주차 칸 앞에서" },
      { "c": [
        { "t": "원이에게 주차 순서를 말로 설명하게 한다", "fx": { "skill": 3, "trust": { "woni": 4 } }, "then": [{ "s": "woni", "e": "think", "t": "거울에 선이 보이면 꺾고… 다시 풀고… 어, 나 지금 머릿속으로는 완벽하게 넣었다!" }, { "s": "seonmin", "e": "smile", "t": "(게임 속 대사) 머릿속 주차, 합격." }] },
        { "t": "멤버들이 밖에서 수신호를 해 준다", "fx": { "trust": { "woni": 3, "may": 3 }, "team": 3 }, "then": [{ "s": "liv", "e": "surprise", "t": "오라이~ 오라이~ 어? 아니, 스톱! 아니, 오라이!" }, { "s": "may", "e": "normal", "t": "언니는 한 가지만 말해 주세요. …스톱이에요." }] } ] }
    ],
    "rewards": { "items": ["안전운전 배지"], "flag": "driving2" }, "next": ["s4_anwon_start"]
  },
  {
    "id": "s4_anwon_start", "cg": "anwon_start", "date": "2026-02-04", "dateType": "real", "title": "안원잘부, 시작",
    "cast": ["woni"], "npcs": ["ceo"],
    "source": { "status": "fan", "urls": [{ "url": "https://namu.wiki/w/%EC%95%88%EB%85%95%ED%95%98%EC%84%B8%EC%9A%94%EC%9B%90%EC%9D%B4%EC%9E%85%EB%8B%88%EB%8B%A4%EC%9E%98%EB%B6%80%ED%83%81%EB%93%9C%EB%A6%BD%EB%8B%88%EB%8B%A4", "label": "채널 개설일과 회차 목록 (나무위키)" }, { "url": "https://www.youtube.com/@helloiamwoninicetomeetyou", "label": "안원잘부 채널" }, { "url": "https://bangsongnote.com/info/rescene-woni-youtube-guide/", "label": "안원잘부 회차 정리" }],
      "summary": "원이의 개인 채널 '안녕하세요원이입니다잘부탁드립니다'. 2026년 2월 4일 개설(나무위키). 채널 이름을 정하는 회의 장면은 게임 창작." },
    "legacy": { "scene": "anwon", "to": "매니저님!! 안원잘부" },
    "rewards": { "items": ["안원잘부 구독 버튼"] }, "next": ["s4_bear"]
  },
  {
    "id": "s4_bear", "date": "2026-02-10", "dateType": "real", "title": "원이의 팁 - 곰 대처법",
    "cast": ["woni"], "npcs": ["ceo"],
    "source": {"status": "fan", "urls": [{"url": "https://namu.wiki/w/%EC%95%88%EB%85%95%ED%95%98%EC%84%B8%EC%9A%94%EC%9B%90%EC%9D%B4%EC%9E%85%EB%8B%88%EB%8B%A4%EC%9E%98%EB%B6%80%ED%83%81%EB%93%9C%EB%A6%BD%EB%8B%88%EB%8B%A4", "label": "안원잘부 회차 목록 (나무위키)"}, {"url": "https://bangsongnote.com/info/rescene-woni-youtube-guide/", "label": "회차 정리: 대표가 곰 탈을 쓰고 곰 대처법 시연"}], "summary": "2026년 2월 10일 공개 회차. 원이가 차분한 안내 방송처럼 곰 대처법을 설명하는 구성(영상 자막으로 확인). 소속사 대표가 곰 역할이라는 것은 회차 정리 글 기준이며, 게임에서는 가상의 '꾸대표'로 바꿈. 실제 안전 지침이 필요하면 국립공원공단 안내를 볼 것. 대사는 모두 게임 창작이며 실제 발언이 아님." },
    "bg": "ytstudio", "outfit": "casual", "bgm": "bright",
    "script": [
      { "on": ["woni"], "t": "[안원잘부] 오늘의 아이템: 원이의 팁 - 곰 대처법." },
      { "s": "woni", "e": "normal", "t": "안녕하세요. 살다 보면 곰을 만날 수 있죠. 침착하게 따라 해 주시면 됩니다." },
      { "on": ["woni", "ceo"], "t": "그때 화면 뒤쪽에서 곰 한 마리가 아무 관심 없는 척 천천히 걸어 들어왔다. 꾸대표다." },
      { "s": "ceo", "e": "surprise", "t": "(곰 탈 속에서) …이거 생각보다 덥네요. 앞도 안 보여요." },
      { "s": "woni", "e": "normal", "t": "뛰면 안 됩니다. 등을 보여도 안 됩니다. 저 지금 하나도 안 놀랐습니다. 진짜로요." },
      { "c": [
        { "t": "\"끝까지 진지한 안내 방송처럼 가자.\"", "fx": { "fans": 1500, "trust": { "woni": 3 } }, "then": [{ "s": "woni", "e": "normal", "t": "한 발씩 천천히 물러나면서, 팔을 벌려 몸을 크게. 그리고 낮은 목소리로 '저 사람입니다' 하고 알려 주세요." }, { "s": "ceo", "e": "smile", "t": "(곰 탈) …네, 확인했습니다. 지나가겠습니다." }] },
        { "t": "\"곰이랑 대화로 풀어 보자.\"", "fx": { "fans": 1800, "cond": 3 }, "then": [{ "s": "woni", "e": "normal", "t": "선생님, 여기는 촬영장입니다. 꿀은 없고 신곡은 있어요." }, { "s": "ceo", "e": "smile", "t": "(곰 탈) …한 곡만 듣고 갈게요." }, { "s": "woni", "e": "smile", "t": "아, 못 참겠다! 대표님 귀 돌아갔어요!" }] } ] },
      { "t": "편집 후 업로드. 댓글창에 \"왜 이렇게 침착해\"가 줄줄이 달렸다. (게임 속 반응)" }
    ],
    "rewards": { "items": ["곰 탈 키링"], "flag": "anwonOpen" }, "next": ["s5_redray"]
  }
]);
