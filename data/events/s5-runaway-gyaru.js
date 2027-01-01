/* 시즌 5 · 레드레이 · 장거리 운전 · 갸루 · Runaway · 거제의 딸 */
RG_ADD([
  {
    "id": "s5_redray", "date": "2025-12-12", "dateType": "real", "title": "원이의 레드레이",
    "cast": ["woni", "zena"], "npcs": ["seonmin", "youngwoo"],
    "source": {"status": "secondarySource", "urls": [{"url": "https://www.cosmopolitan.co.kr/article/1905071", "label": "코스모폴리탄 · 원이의 첫 차"}, {"url": "https://namu.wiki/w/%EC%9B%90%EC%9D%B4", "label": "나의 연수 아저씨 회차 목록 (나무위키)"}], "summary": "2025년 12월 12일 공개된 '나의 연수 아저씨' 회차. 삼촌들과 중고차 매장에 가서 미리 찜해 둔 빨간색 경차를 첫 차로 고르고, 다른 차 시운전에서는 옆 차에 바짝 붙어 포기함(기사, 영상 자막으로 확인). 저녁에 제나와 만나는 장면은 게임 창작. 대사는 모두 게임 창작이며 실제 발언이 아님." },
    "bg": "office", "outfit": "casual", "bgm": "bright",
    "script": [
      { "on": ["woni", "seonmin", "youngwoo"], "t": "중고차 매장. 원이는 며칠 전부터 숙소 침대에서 앱으로 빨간 경차 한 대만 들여다보고 있었다." },
      { "s": "woni", "e": "smile", "t": "삼촌들, 저 이미 마음 정했어요. 저기 빨간 애요. 딱 봐도 제 차 아입니까?" },
      { "s": "seonmin", "e": "normal", "t": "(게임 속 대사) 차는 그렇게 사는 거 아니야. 봐, 이렇게 타이어를 톡톡 두드려서…" },
      { "s": "youngwoo", "e": "think", "t": "(게임 속 대사) 음, 소리가 좋네. …근데 이거 두드리면 뭘 알 수 있는 거야?" },
      { "s": "woni", "e": "surprise", "t": "삼촌들도 모르는 거잖아요!" },
      { "t": "첫 차 고르기 · 시운전" },
      { "c": [
        { "t": "\"다른 차도 한번 몰아 보고 정하자.\"", "fx": { "trust": { "woni": 4 }, "skill": 2 }, "then": [{ "t": "다른 경차에 앉은 원이. 나가는 길에 옆 차와의 틈이 손바닥만 해졌다. 매장이 조용해졌다." }, { "s": "woni", "e": "sad", "t": "…저 내릴게요. 이 차는 저랑 인연이 아닌 거 같아요." }, { "s": "woni", "e": "smile", "t": "역시 빨간 애다! 처음 본 애가 맞았어." }] },
        { "t": "\"마음 간 차가 맞지. 이름부터 지어 주자.\"", "fx": { "trust": { "woni": 3 }, "cond": 3 }, "then": [{ "s": "woni", "e": "smile", "t": "빨간색이니까 레드레이! 오늘부터 내 새끼다. 긁히면 내가 운다." }] } ] },
      { "day": "첫 주행", "bg": "car", "on": ["woni", "seonmin"], "s": "woni", "e": "smile", "t": "내 차다… 내 차! 깜빡이 소리도 귀엽다. 우이!" },
      { "day": "그날 저녁 · 숙소 앞 (게임 창작)", "bg": "night", "on": ["woni", "zena"], "s": "zena", "e": "smile", "t": "언니야, 색깔이 딱 언니다. 빨간 공주 어떻노? 신라공주 친구." },
      { "s": "woni", "e": "smile", "t": "아이고, 우리 공주님이 이름을 주시네. 옆자리 타라. 동네 한 바퀴만 돌자." }
    ],
    "rewards": { "items": ["빨간 자동차 키링"], "flag": "redray" }, "next": ["s5_longdrive"]
  },
  {
    "id": "s5_longdrive", "date": "2026-01-02", "dateType": "real", "title": "거제까지 장거리 운전",
    "cast": ["woni"], "npcs": ["seonmin", "youngwoo"],
    "source": {"status": "fan", "urls": [{"url": "https://namu.wiki/w/%EC%9B%90%EC%9D%B4", "label": "나의 연수 아저씨 회차 목록 (나무위키)"}], "summary": "2026년 1월 2일 공개된 '나의 연수 아저씨' 회차. 원이와 두 삼촌이 경차로 거제까지 감. 내비게이션 대신 종이 지도로 헤매고, 휴게소에서 쉬며 제비뽑기로 운전을 교대하고, 거제에서 어머니를 만남(영상 자막으로 확인). 미나미는 나오지 않음. 대사는 모두 게임 창작이며 실제 발언이 아님." },
    "requires": { "flags": ["driving1"] },
    "bg": "car", "outfit": "casual", "bgm": "warm",
    "script": [
      { "on": ["woni", "seonmin", "youngwoo"], "t": "아침 일찍, 빨간 경차에 셋이 꽉 끼어 앉았다. 목적지는 거제. 삼촌이 꺼낸 것은 내비게이션이 아니라 커다란 종이 지도다." },
      { "s": "seonmin", "e": "smile", "t": "(게임 속 대사) 옛날엔 다 이걸로 갔어. 믿어 봐." },
      { "s": "woni", "e": "surprise", "t": "삼촌, 아까 그 건물 또 나왔는데요? 우리 강남에서 한 시간째 뱅뱅 돌고 있어요!" },
      { "s": "youngwoo", "e": "sad", "t": "(게임 속 대사) 지도가 거꾸로였네…" },
      { "day": "휴게소", "bg": "restaurant", "on": ["woni", "seonmin", "youngwoo"], "t": "뜨끈한 국밥 한 그릇씩. 그리고 다음 운전자를 정할 제비뽑기." },
      { "t": "안전운전 미션 · 장거리" },
      { "c": [
        { "t": "\"졸리기 전에 쉬자. 교대도 미리미리.\"", "fx": { "cond": 6, "trust": { "woni": 3 } }, "then": [{ "s": "woni", "e": "smile", "t": "맞아요. 셋 다 졸면 큰일 나요. 삼촌, 눈 떠 보세요. …떴어요?" }] },
        { "t": "\"노래 제목 맞히기로 잠을 깨자.\"", "fx": { "skill": 2, "trust": { "woni": 3 } }, "then": [{ "s": "woni", "e": "smile", "t": "우리 노래 제목 맞히기! 틀리면 간식 압수!" }, { "s": "youngwoo", "e": "think", "t": "(게임 속 대사) 어… 그 향기 나는 노래…" }, { "s": "woni", "e": "surprise", "t": "우리 노래는 다 향기 나요!" }] } ] },
      { "day": "거제", "bg": "geoje_town", "on": ["woni", "seonmin", "youngwoo"], "t": "다리를 건너자 창문 틈으로 바다 냄새가 들어왔다. 원이가 갑자기 말이 없어졌다." },
      { "s": "woni", "e": "sad", "t": "…이 냄새예요. 저 진짜 제 차로 집에 왔네." },
      { "t": "저 앞에서 어머니가 손을 흔들고 있었다. 원이는 주차선도 안 보고 뛰어내릴 뻔했다." },
      { "s": "woni", "e": "smile", "t": "엄마! 내 차 봐라! 내가 여기까지 몰고 왔다이가!" }
    ],
    "rewards": { "items": ["휴게소 영수증"] }, "next": ["s5_gyaru"]
  },
  {
    "id": "s5_gyaru", "date": "2026-03-20", "dateType": "real", "title": "갸루 마인드",
    "cast": ["minami", "woni"],
    "source": {"status": "fan", "urls": [{"url": "https://namu.wiki/w/%EC%95%88%EB%85%95%ED%95%98%EC%84%B8%EC%9A%94%EC%9B%90%EC%9D%B4%EC%9E%85%EB%8B%88%EB%8B%A4%EC%9E%98%EB%B6%80%ED%83%81%EB%93%9C%EB%A6%BD%EB%8B%88%EB%8B%A4", "label": "안원잘부 회차 목록 (나무위키)"}], "summary": "미나미와 원이의 갸루 특강은 2026년 3월 20일 공개(앞서 3월 6일에는 일본어 과외 회차, 갸루 라이브는 4월 9일). 원이가 갸루로 변신하며 창피함을 버리고 말투·걷기·사진 찍기를 배우고 '거제 야호'가 나옴(영상 자막으로 확인). 제나는 나오지 않음. '미숫갸루' 별명은 팬 자료, 마지막 라이브는 게임 창작. 대사는 모두 게임 창작이며 실제 발언이 아님." },
    "bg": "ytstudio", "outfit": "gyaru", "bgm": "bright", "cg": "gyaru_class",
    "script": [
      { "on": ["minami", "woni"], "outfit": "casual", "t": "[안원잘부] 오늘은 미나미 선생님의 갸루 특강. 학생은 거울 앞에 앉은 원이 한 명." },
      { "s": "minami", "e": "smile", "t": "언니, 첫 번째 수업! 부끄러움은 저기 문 앞에 두고 오세요." },
      { "s": "woni", "e": "surprise", "t": "두고 왔는데 자꾸 따라 들어온다… 나 거울 못 보겠다." },
      { "outfit": "gyaru", "t": "속눈썹, 반짝이, 커다란 머리핀. 한 시간 뒤, 거울 속에 처음 보는 사람이 앉아 있었다." },
      { "s": "woni", "e": "smile", "t": "…어? 나 쫌 괜찮은데? 미숫가루 색 갸루니까, 미숫갸루 어떻노!" },
      { "s": "minami", "e": "surprise", "t": "언니, 눈빛이 바뀌었어요! 지금 완전 갸루예요!" },
      { "c": [
        { "t": "갸루 말투와 사진 포즈 실습", "fx": { "fans": 1800, "trust": { "woni": 3, "minami": 4 } }, "then": [{ "s": "minami", "e": "smile", "t": "갸루는 급하게 안 걸어요. 천천히! 그리고 사진 찍을 땐 손이 얼굴보다 바빠야 돼요." }, { "s": "woni", "e": "smile", "t": "파르페 앞에서도 이래 해야 되나? 녹는데? …거제! 야호~!" }] },
        { "t": "끝나고 짧은 갸루 라이브", "fx": { "fans": 2200, "cond": -3 }, "then": [{ "liveOn": { "title": "갸루 라이브", "viewers": 9000, "topic": "gyaru" }, "on": ["minami", "woni"], "s": "minami", "e": "smile", "t": "리마인, 갸루 두 명 왔어요! 거제~ 야호~" }, { "liveOff": true, "t": "라이브가 끝난 뒤에도 갸루 포즈 인증샷이 계속 올라왔다. (게임 속 반응)" }] } ] },
      { "s": "woni", "e": "surprise", "t": "(머리핀을 빼며) …나 방금까지 뭐 했노? 영상 이거 진짜 올릴 거예요?" },
      { "s": "minami", "e": "smile", "t": "늦었어요, 언니. 한번 갸루는 영원한 갸루예요!" }
    ],
    "rewards": { "items": ["반짝이 갸루 파우치"] }, "next": ["s5_runaway"]
  },
  {
    "id": "s5_runaway", "cg": "runaway", "date": "2026-04-08", "dateType": "real", "title": "Runaway",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["ceo"],
    "source": { "status": "verified", "urls": [{ "url": "https://en.wikipedia.org/wiki/Rescene", "label": "Runaway 2026-04-08" }], "summary": "2026년 4월 8일 디지털 싱글 Runaway." },
    "bg": "office", "outfit": null, "bgm": "bright",
    "script": [
      { "on": ["ceo"], "s": "ceo", "e": "smile", "t": "디지털 싱글 Runaway. 향기 콘셉트는 인센스예요." },
      { "day": "Runaway · 녹음", "bg": "recording", "on": ["minami", "liv"], "outfit": "casual", "s": "minami", "e": "smile", "t": "리브, 우리 06즈 화음 맞춰 보자!" },
      { "s": "liv", "e": "smile", "t": "좋아! 너도? 나도! 한 번에 가자!" },
      { "day": "Runaway · 안무 연습", "bg": "practice", "on": ["woni", "liv", "minami", "may", "zena"], "outfit": "practice", "s": "woni", "e": "smile", "t": "요즘 채널 덕분에 우리 알아보는 사람이 조금씩 늘었어." },
      { "s": "may", "e": "think", "t": "그 사람들이 노래까지 들어 주면 좋겠어요." },
      { "day": "Runaway · 뮤직비디오", "bg": "studio", "on": ["woni", "zena"], "outfit": "stage", "s": "zena", "e": "normal", "t": "이번엔 달리는 장면이 많네. 내 달리기는 자신 있다." },
      { "s": "woni", "e": "smile", "t": "제나 진짜 빠르다! 카메라가 못 따라가!" },
      { "pick": { "label": "Runaway 활동", "options": ["show", "sign", "live", "rest"] } },
      { "day": "Runaway · 활동 마지막 날", "bg": "dorm", "on": ["woni", "liv", "minami", "may", "zena"], "outfit": "pajama", "t": "활동 마지막 날 밤. 다섯 명이 거실에 누웠다." },
      { "c": [
        { "t": "\"다음 달 거제 촬영, 다 같이 가 볼까?\"", "fx": { "trustAll": 2, "flag": "geojeTrip" }, "then": [{ "s": "woni", "e": "smile", "t": "거제! 내가 가이드할게. 우리 고향 바다 보여 주고 싶어." }] },
        { "t": "\"오늘은 푹 자자.\"", "fx": { "cond": 10 }, "then": [{ "all": true, "e": "smile", "t": "\"잘 자요~\"" }] } ] }
    ],
    "rewards": { "items": ["Runaway 향수 (인센스)"] }, "next": ["s5_geoje"]
  },
  {
    "id": "s5_geoje", "date": "2026-05-22", "dateType": "real", "title": "거제의 딸",
    "cast": ["woni", "minami", "liv", "may", "zena"],
    "source": { "status": "crossChecked", "urls": [{ "url": "https://www.viva100.com/article/20260523500039", "label": "브릿지경제 · 영상으로 진행한 위촉" }, 
        { "url": "https://geoje.go.kr/board/view.geoje?boardId=BBS_0000028&menuCd=DOM_000008902003004000&dataSid=306413707", "label": "거제시 홍보대사 위촉 (거제시청)" },
        { "url": "https://bangsongnote.com/info/rescene-woni-youtube-guide/", "label": "'갸루와 거제에 왔습니다 (거제 1편)' 2026-05-22 (회차 정리)" } ],
      "summary": "2026년 5월 22일 리센느가 거제시 홍보대사로 위촉됨(거제시청, 기사). 행사를 따로 열지 않고 영상으로 위촉함. 같은 날 안원잘부 거제 1편도 공개. '거제의 딸'은 원이 별명(팬 자료). 1편에는 방파제 줄낚시, 신발 한 짝 바꿔 신기, 바다 입수, 라면이 나옴(영상 자막으로 확인). 위촉 소식을 다섯 명이 함께 보는 장면과 모든 대사는 게임 창작." },
    "bg": "geoje_town", "outfit": "geoje", "bgm": "warm", "cg": "geoje",
    "script": [
      { "on": ["woni", "liv", "minami", "may", "zena"], "t": "5월 22일, 거제. 행사장 대신 휴대폰 화면 속 영상으로 위촉 소식이 전해졌다. 리센느, 거제시 홍보대사." },
      { "s": "woni", "e": "sad", "t": "제 고향 홍보대사라니… 영상으로 보는데도 떨려요. …울면 안 되는데." },
      { "s": "liv", "e": "smile", "t": "언니, 울어도 돼. 너도 울어? 나도 울 것 같아." },
      { "bg": "geoje", "on": ["woni", "minami"], "t": "그날 오후, 방파제. 원이와 미나미가 바다 앞에 섰다." },
      { "s": "minami", "e": "smile", "t": "언니, 약속 지켰네요. 거제 꼭 데려간다고 했잖아요." },
      { "s": "woni", "e": "smile", "t": "여기는 낚싯대도 필요 없다. 줄만 있으면 된다. 자, 미끼 끼아 봐라." },
      { "s": "minami", "e": "surprise", "t": "이거 움직여요, 언니! 갸루는 네일 때문에 이런 거 못 해요!" },
      { "c": [
        { "t": "\"둘이 신발 바꿔 신고 걸어 봐.\"", "fx": { "trust": { "woni": 4, "minami": 4 } }, "then": [{ "t": "두 사람은 신발을 한 짝씩 바꿔 신고 방파제를 걸었다." }, { "s": "woni", "e": "smile", "t": "발은 달라도 걸음은 똑같다!" }] },
        { "t": "\"다 같이 외쳐 보자.\"", "fx": { "fans": 2500, "trustAll": 2, "flag": "yaho" }, "then": [{ "on": ["woni", "liv", "minami", "may", "zena"], "all": true, "e": "smile", "t": "\"거제! 야호~!!\"" }] } ] },
      { "on": ["woni", "minami"], "t": "해가 기울 무렵, 원이는 옷을 입은 채로 바다에 첨벙 뛰어들었다. 젖은 머리로 먹는 라면이 그날의 저녁이었다." },
      { "s": "woni", "e": "smile", "t": "이거다. 내가 보여 주고 싶었던 거제가 딱 이거다." }
    ],
    "rewards": { "items": ["거제시 홍보대사 위촉장", "방파제 조약돌"] }, "next": ["s6_dialect"]
  }
]);
