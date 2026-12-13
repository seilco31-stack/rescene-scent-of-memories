/* 시즌 5 · 레드레이 · 장거리 운전 · 갸루 · Runaway · 거제의 딸 */
RG_ADD([
  {
    "id": "s5_redray", "date": "2026 봄", "dateType": "virtual", "title": "원이의 레드레이",
    "cast": ["woni", "zena"], "npcs": [],
    "source": { "status": "pending", "urls": [], "summary": "원이가 레드레이 차량을 샀다는 내용은 아직 원본 자료를 찾지 못함. 확인 전까지 게임 속 가상 장면으로 표시." },
    "bg": "geoje_town", "outfit": "casual", "bgm": "bright",
    "script": [
      { "on": ["woni", "zena"], "t": "(검증 대기 소재 · 게임용 가상 장면) 주차장. 빨간 경차 한 대 앞에 원이가 서 있다." },
      { "s": "woni", "e": "smile", "t": "제나야, 소개할게. 내 첫 차, 레드레이!" },
      { "s": "zena", "e": "surprise", "t": "아니이~ 색깔 완전 원이 언니다. 빨갛고 씩씩하고." },
      { "s": "woni", "e": "think", "t": "연수 삼촌들이 그랬어. 차는 사는 것보다 아끼는 게 중요하다고." },
      { "c": [
        { "t": "\"첫 운전은 짧게, 동네 한 바퀴만.\"", "fx": { "trust": { "woni": 4 }, "skill": 2 }, "then": [{ "s": "woni", "e": "smile", "t": "안전운전이 최고지. 우이!" }] },
        { "t": "\"이름부터 지어 주자.\"", "fx": { "trust": { "woni": 2, "zena": 3 }, "cond": 3 }, "then": [{ "s": "zena", "e": "smile", "t": "빨간 공주 어때예? 신라공주 친구." }, { "s": "woni", "e": "smile", "t": "좋다! 빨간 공주, 잘 부탁해." }] } ] }
    ],
    "rewards": { "items": ["빨간 자동차 키링"], "flag": "redray" }, "next": ["s5_longdrive"]
  },
  {
    "id": "s5_longdrive", "date": "2026 봄", "dateType": "virtual", "title": "거제까지 장거리 운전",
    "cast": ["woni", "minami"],
    "source": { "status": "pending", "urls": [], "summary": "거제까지 직접 운전했다는 원본 자료는 아직 찾지 못함. 게임용 가상 장면." },
    "requires": { "flags": ["driving1"] },
    "bg": "geoje", "outfit": "geoje", "bgm": "warm",
    "script": [
      { "on": ["woni", "minami"], "t": "(검증 대기 소재 · 게임용 가상 장면) 고속도로 휴게소. 거제까지 아직 두 시간." },
      { "s": "minami", "e": "smile", "t": "원이, 운전 진짜 잘한다! 처음 연수받던 사람 맞아?" },
      { "s": "woni", "e": "smile", "t": "삼촌들이 가르쳐 준 대로만 하는 거야. 두 시간마다 쉬기!" },
      { "t": "안전운전 미션 · 장거리" },
      { "c": [
        { "t": "\"휴게소에서 20분 쉬고 가자.\"", "fx": { "cond": 6, "trust": { "woni": 3 } }, "then": [{ "s": "minami", "e": "smile", "t": "휴게소 간식! 이거 일본에도 있으면 좋겠다." }] },
        { "t": "\"졸리면 바로 교대 신호 보내기\"", "fx": { "skill": 2, "trust": { "minami": 3 } }, "then": [{ "s": "minami", "e": "normal", "t": "저는 아직 면허가 없으니까… 노래로 깨워 줄게요!" }] } ] },
      { "t": "해 질 무렵, 바다가 보이기 시작했다." }
    ],
    "rewards": { "items": ["휴게소 영수증"] }, "next": ["s5_gyaru"]
  },
  {
    "id": "s5_gyaru", "date": "2026-04", "dateType": "real", "title": "갸루 마인드",
    "cast": ["minami", "zena", "woni"],
    "source": { "status": "fan", "urls": [{ "url": "https://www.namu.moe/w/RESCENE/여담", "label": "2026년 4월부터 미나미·제나가 원이 채널에 출연, 갸루·사투리 콘텐츠" }],
      "summary": "2026년 4월경부터 미나미와 제나가 안원잘부에 함께 나오며 갸루·사투리 콘텐츠가 이어졌다는 팬 자료. 원이의 갸루 별명 '미숫갸루'도 팬 자료. 특강 장면은 게임 창작." },
    "bg": "ytstudio", "outfit": "gyaru", "bgm": "bright", "cg": "gyaru_live",
    "script": [
      { "on": ["minami", "woni", "zena"], "t": "[안원잘부] 오늘은 미나미 선생님의 갸루 특강." },
      { "s": "minami", "e": "smile", "t": "갸루의 기본은요, 메이크업보다 마인드! 당당하게!" },
      { "s": "woni", "e": "surprise", "t": "선생님, 저 피부가 까매서 갸루 메이크업 하면… 미숫가루 같대요." },
      { "s": "zena", "e": "smile", "t": "미숫갸루! 아니이, 이름 찰떡이네예." },
      { "c": [
        { "t": "제나도 갸루 변신 도전", "fx": { "fans": 1800, "trust": { "zena": 4, "minami": 3 } }, "then": [{ "s": "zena", "e": "surprise", "t": "신라공주가… 갸루가 됐어예." }, { "s": "minami", "e": "smile", "t": "최고! 신라갸루 탄생!" }] },
        { "t": "갸루 라이브로 바로 연결", "fx": { "fans": 2200, "cond": -3 }, "then": [{ "liveOn": { "title": "갸루 라이브", "viewers": 9000, "topic": "gyaru" }, "on": ["minami"], "s": "minami", "e": "smile", "t": "리마인, 갸루 라이브 왔어요! 야호~" }, { "liveOff": true, "t": "라이브가 끝난 뒤에도 갸루 포즈 인증샷이 계속 올라왔다. (게임 속 반응)" }] } ] }
    ],
    "rewards": { "items": ["반짝이 갸루 파우치"] }, "next": ["s5_runaway"]
  },
  {
    "id": "s5_runaway", "date": "2026-04-08", "dateType": "real", "title": "Runaway",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["ceo"],
    "source": { "status": "verified", "urls": [{ "url": "https://en.wikipedia.org/wiki/Rescene", "label": "Runaway 2026-04-08" }], "summary": "2026년 4월 8일 디지털 싱글 Runaway." },
    "bg": "office", "outfit": null, "bgm": "bright",
    "script": [
      { "on": ["ceo"], "s": "ceo", "e": "smile", "t": "디지털 싱글 Runaway. 향기 콘셉트는 인센스예요." },
      { "day": "Runaway · 녹음", "bg": "recording", "on": ["minami", "liv"], "outfit": "casual", "s": "minami", "e": "smile", "t": "리브, 우리 06즈 화음 맞춰 보자!" },
      { "s": "liv", "e": "smile", "t": "좋아! 너도? 나도! 한 번에 가자!" },
      { "day": "Runaway · 안무 연습", "bg": "practice", "on": ["woni", "liv", "minami", "may", "zena"], "outfit": "practice", "s": "woni", "e": "smile", "t": "요즘 채널 덕분에 우리 알아보는 사람이 조금씩 늘었어." },
      { "s": "may", "e": "think", "t": "그 사람들이 노래까지 들어 주면 좋겠어요." },
      { "day": "Runaway · 뮤직비디오", "bg": "studio", "on": ["woni", "zena"], "outfit": "stage", "s": "zena", "e": "normal", "t": "이번엔 달리는 장면이 많아예. 달리기는 자신 있어예." },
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
    "source": { "status": "verified", "urls": [
        { "url": "https://geoje.go.kr/board/view.geoje?boardId=BBS_0000028&menuCd=DOM_000008902003004000&dataSid=306413707", "label": "거제시 홍보대사 위촉 (거제시청)" },
        { "url": "https://bangsongnote.com/info/rescene-woni-youtube-guide/", "label": "'갸루와 거제에 왔습니다 (거제 1편)' 2026-05-22 (회차 정리)" } ],
      "summary": "2026년 5월 22일 리센느가 거제시 홍보대사로 위촉됨 (거제시청 게시물, 팬 자료 인용). 같은 날짜의 안원잘부 거제 편이 있다는 회차 정리 자료. '거제의 딸'은 원이 별명 (팬 자료). 위촉식·방파제 대사는 게임 창작." },
    "bg": "geoje_town", "outfit": "geoje", "bgm": "warm", "cg": "geoje",
    "script": [
      { "on": ["woni", "liv", "minami", "may", "zena"], "t": "거제시청. 홍보대사 위촉식." },
      { "s": "woni", "e": "sad", "t": "제 고향에서 이런 자리를 하게 될 줄 몰랐어요. …울면 안 되는데." },
      { "s": "liv", "e": "smile", "t": "언니, 울어도 돼. 너도 울어? 나도 울 것 같아." },
      { "bg": "geoje", "on": ["woni", "minami"], "t": "위촉식이 끝나고, 방파제. 원이와 미나미가 바다 앞에 섰다." },
      { "s": "minami", "e": "smile", "t": "원이, 그때 약속 지켰네. 거제 꼭 데려간다고." },
      { "c": [
        { "t": "\"둘이 신발 바꿔 신고 걸어 봐.\"", "fx": { "trust": { "woni": 4, "minami": 4 } }, "then": [{ "t": "두 사람은 신발을 한 짝씩 바꿔 신고 방파제를 걸었다." }, { "s": "woni", "e": "smile", "t": "발은 달라도 걸음은 똑같다!" }] },
        { "t": "\"다 같이 외쳐 보자.\"", "fx": { "fans": 2500, "trustAll": 2 }, "then": [{ "on": ["woni", "liv", "minami", "may", "zena"], "all": true, "e": "smile", "t": "\"거제! 야호~!!\"" }] } ] }
    ],
    "rewards": { "items": ["거제시 홍보대사 위촉장", "방파제 조약돌"] }, "next": ["s6_dialect"]
  }
]);
