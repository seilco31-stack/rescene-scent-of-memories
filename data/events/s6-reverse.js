/* 시즌 6 · 사투리 특집 · LOVE ATTACK 역주행 · 메이즈 러너 · 리트와 메트 · 홍보대사 */
RG_ADD([
  {
    "id": "s6_dialect", "date": "2026-05-29", "dateType": "real", "title": "사투리 특집 · 경상도 연합",
    "cast": ["woni", "zena", "minami"], "npcs": [],
    "source": { "status": "fan", "urls": [{ "url": "https://namu.wiki/w/%EC%95%88%EB%85%95%ED%95%98%EC%84%B8%EC%9A%94%EC%9B%90%EC%9D%B4%EC%9E%85%EB%8B%88%EB%8B%A4%EC%9E%98%EB%B6%80%ED%83%81%EB%93%9C%EB%A6%BD%EB%8B%88%EB%8B%A4", "label": "안원잘부 회차 목록 (나무위키)" }], "summary": "안원잘부 사투리 편은 2026년 5월 1일, 사투리 2편은 5월 29일 공개(나무위키 회차 목록). 원이는 거제, 제나는 경주 출신. 문제 풀이 구성과 대사는 게임 창작." },
    "bg": "ytstudio", "outfit": "casual", "bgm": "bright",
    "script": [
      { "on": ["woni", "zena", "minami"], "t": "[안원잘부] 오늘의 주제: 경상도 연합 사투리 특집!" },
      { "s": "woni", "e": "smile", "t": "거제 대표 원이, 경주 대표 제나! 그리고 오늘의 학생, 미나미 선생님!" },
      { "s": "minami", "e": "think", "t": "선생님이 학생이 됐어요. 사투리, 일본어보다 어려워요…" },
      { "s": "zena", "e": "smile", "t": "첫 문제예. \"단디 해라\"는 무슨 뜻일까예?" },
      { "c": [
        { "t": "\"단단하게 해라\"", "fx": { "trust": { "minami": 2 } }, "then": [{ "s": "zena", "e": "smile", "t": "거의 맞았어예! 정답은 '똑바로, 야무지게 해라'." }] },
        { "t": "\"빨리 해라\"", "fx": { "fans": 300 }, "then": [{ "s": "woni", "e": "smile", "t": "땡! 그건 \"퍼뜩 해라\"!" }, { "s": "minami", "e": "surprise", "t": "퍼뜩?! 단어가 귀여워요." }] } ] },
      { "s": "woni", "e": "think", "t": "근데 제나야, 거제랑 경주도 말이 조금 다르지 않아?" },
      { "s": "zena", "e": "smile", "t": "맞아예. 같은 경상도라도 동네마다 억양이 달라예." },
      { "c": [
        { "t": "미나미에게 사투리 인사 도전시키기", "fx": { "fans": 1200, "trust": { "minami": 4 } }, "then": [{ "s": "minami", "e": "smile", "t": "리마인, 마이 사랑한데이~!" }, { "s": "woni", "e": "surprise", "t": "완벽해! 오늘부터 경상도 명예 주민!" }] },
        { "t": "원이·제나 사투리 끝말잇기", "fx": { "trust": { "woni": 3, "zena": 3 }, "team": 3 }, "then": [{ "s": "zena", "e": "smile", "t": "언니, 그건 표준어라예. 반칙이라예!" }, { "s": "woni", "e": "smile", "t": "아이고, 서울 생활이 길어서 그래~" }] } ] }
    ],
    "rewards": { "items": ["경상도 연합 배지"] }, "next": ["s6_reverse"]
  },
  {
    "id": "s6_reverse", "date": "2026-05-27 ~ 07-08", "dateType": "real", "title": "LOVE ATTACK 역주행",
    "cast": ["woni"], "npcs": ["ceo"],
    "source": { "status": "secondarySource", "urls": [{ "url": "https://mobile.newsis.com/view/NISX20260707_0003699839", "label": "뉴시스 · LOVE ATTACK 역주행" }, { "url": "https://www.namu.moe/w/RESCENE/여담", "label": "2026년 LOVE ATTACK 차트 역주행 (팬 자료)" }],
      "summary": "2024년 곡 LOVE ATTACK이 2026년 5월 27일 멜론 일간 차트에 다시 들고(98위), 6월 1일 톱100 28위, 7월 8일 톱100 1위까지 오름(기사). 6월 2일은 게임이 정한 날이고, 긴급 라이브와 채팅은 게임 창작." },
    "bg": "office", "outfit": "casual", "legacy": { "scene": "anwon", "from": "매니저님!! 안원잘부" },
    "rewards": { "items": ["역주행 차트 캡처 액자"] }, "next": ["s6_mazerunner"]
  },
  {
    "id": "s6_mazerunner", "date": "2026-06-05 촬영 · 06-20 공개", "dateType": "real", "title": "메이즈 러너",
    "cast": ["may", "woni"], "npcs": [],
    "source": { "status": "secondarySource", "urls": [{ "url": "https://www.mt.co.kr/entertainment/2026/06/21/2026062112517275319", "label": "머니투데이 · 3.26km 공약 이행" }, { "url": "https://youtu.be/GACUxFNJMsg", "label": "메이즈 러너 영상 (원본 링크, 재생 시간은 미기록)" }],
      "summary": "LOVE ATTACK이 멜론 톱100에 들면 거제에서 3.26km를 완주하겠다는 메이의 공약. 2026년 6월 5일 거제에서 촬영, 6월 20일 공개. 기사에는 걸어서 완주했다고 나옴. 함께한 외부 인물은 게임에 넣지 않음. 대사는 게임 창작." },
    "bg": "geoje", "outfit": "practice", "bgm": "bright",
    "script": [
      { "on": ["may", "woni"], "t": "거제의 아침 바닷길. 메이가 운동화 끈을 묶는다." },
      { "s": "may", "e": "normal", "t": "공약은 공약이에요. 멜론 톱100에 들면 3.26km 완주. 우리 데뷔일 숫자예요." },
      { "s": "woni", "e": "smile", "t": "거제 길은 내가 다 알아! 오르막은 저 모퉁이 하나뿐이야." },
      { "t": "완주 미션 · 걸음 속도를 정하자" },
      { "c": [
        { "t": "\"처음엔 천천히, 끝까지 일정하게.\"", "fx": { "cond": 4, "trust": { "may": 4 } }, "then": [{ "s": "may", "e": "smile", "t": "계획대로 가면 지치지 않아요. 좋아요." }, { "t": "메이는 같은 속도로 3.26km를 끝까지 걸었다." }] },
        { "t": "\"처음부터 빠른 걸음으로!\"", "fx": { "fans": 1500, "cond": -6 }, "then": [{ "s": "may", "e": "surprise", "t": "헉… 헉… 이건… 계획에 없던… 거예요." }, { "s": "woni", "e": "smile", "t": "그래도 완주! 메이 최고!" }] } ] },
      { "s": "may", "e": "smile", "t": "다음엔 더 멀리 가 볼래요. 공약은 지키라고 있는 거니까요." }
    ],
    "rewards": { "items": ["3.26km 완주 메달"], "flag": "mazerunner" }, "next": ["s6_litmet"]
  },
  {
    "id": "s6_litmet", "date": "2026-06-12", "dateType": "real", "title": "리트와 메트",
    "cast": ["liv", "may"], "npcs": [],
    "source": { "status": "fan", "urls": [{ "url": "https://youtu.be/5JZ5biQ_hMI?t=30", "label": "'저희도 리센느입니다' 2026-06-12 (0:30)" }],
      "summary": "2026년 6월 12일 영상 '저희도 리센느입니다'에서 리브·메이 콘텐츠가 '리트와 메트'로 불렸다는 팬 자료. 이름은 체코 애니메이션 '팻과 매트'에서 따온 것으로 알려짐. 장면 대사는 게임 창작." },
    "bg": "ytstudio", "outfit": "lit", "bgm": "bright", "cg": "litmet",
    "script": [
      { "on": ["liv", "may"], "t": "[저희도 리센느입니다] 오늘은 리트와 메트의 날." },
      { "s": "liv", "e": "smile", "t": "원이 언니만 채널 있는 거 아니에요! 저희도 리센느입니다!" },
      { "s": "may", "e": "normal", "t": "오늘 미션은 둘이서 선반 하나 조립하기. 설명서는 제가 읽을게요." },
      { "s": "liv", "e": "surprise", "t": "설명서? 그냥 느낌으로 하면 되지! 너도? 나도!" },
      { "t": "조립 미션 · 나사가 하나 남았다" },
      { "c": [
        { "t": "\"설명서를 처음부터 다시 보자.\"", "fx": { "trust": { "may": 4 }, "skill": 2 }, "then": [{ "s": "may", "e": "smile", "t": "역시. 3번 단계에서 하나 빠뜨렸어요." }, { "s": "liv", "e": "smile", "t": "메트 최고! 선반 완성!" }] },
        { "t": "\"남은 나사는 기념품으로!\"", "fx": { "fans": 1600, "trust": { "liv": 4 } }, "then": [{ "s": "liv", "e": "smile", "t": "이건 리트와 메트 기념 나사야. 가보로 간직할게." }, { "t": "선반은 살짝 기울었지만, 둘은 엄지를 들었다." }] } ] },
      { "s": "may", "e": "smile", "t": "언니랑 하면 계획대로는 안 되는데, 이상하게 다 재밌어요." }
    ],
    "rewards": { "items": ["리트와 메트 기념 나사"], "flag": "litmet" }, "next": ["s6_ambassador"]
  },
  {
    "id": "s6_ambassador", "date": "2026-06-24", "dateType": "real", "title": "고향의 이름으로",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": [],
    "source": { "status": "verified", "urls": [
        { "url": "https://suwon.go.kr/web/board/BD_board.view.do?bbsCd=1043&seq=20260624100424916", "label": "수원시 홍보대사 2026-06-24 (수원시청)" },
        { "url": "https://gyeongju.go.kr/news/page.do?mnu_uid=1334&parm_bod_uid=323335&step=258", "label": "경주시 홍보대사 2026-06-26 (경주시청)" },
        { "url": "https://goyang.go.kr/news/user/bbs/BD_selectBbs.do?q_bbsCode=1090&q_bbscttSn=20260703150417624&q_estnColumn1=All", "label": "고양시 홍보대사 2026-07-02 (고양시청)" } ],
      "summary": "2026년 수원시(6월 24일 발표), 경주시(6월 26일 위촉, 위촉식은 나중에 열기로 함), 고양시(7월 2일 위촉) 홍보대사가 됨(각 시청 게시물). 회의 장면과 대사는 게임 창작." },
    "bg": "office", "outfit": "casual", "bgm": "warm",
    "script": [
      { "on": ["woni", "liv", "minami", "may", "zena"], "t": "6월 말. 일정표에 '홍보대사'라는 말이 세 번이나 적혀 있다." },
      { "s": "may", "e": "think", "t": "6월 24일 수원, 26일 경주, 7월 2일 고양. 열흘 사이에 세 도시예요." },
      { "s": "woni", "e": "smile", "t": "거제까지 하면 네 도시! 우리 진짜 전국구 됐다." },
      { "c": [
        { "t": "도시별 소개 멘트를 멤버가 나눠 맡는다", "fx": { "team": 4, "trustAll": 2 }, "then": [{ "s": "zena", "e": "smile", "t": "경주는 제가 할게예. 고향이니까예." }, { "s": "liv", "e": "smile", "t": "그럼 수원이랑 고양은 나랑 미나미가!" }] },
        { "t": "도시마다 짧은 감사 영상을 찍는다", "fx": { "fans": 2000, "cond": -3 }, "then": [{ "s": "minami", "e": "smile", "t": "도시마다 야호~ 버전이 달라요!" }] } ] }
    ],
    "rewards": { "items": ["수원시 홍보대사 위촉장", "고양시 홍보대사 위촉장"] }, "next": ["s6_silla"]
  },
  {
    "id": "s6_silla", "date": "2026-06-26", "dateType": "real", "title": "신라공주",
    "cast": ["zena", "may"], "npcs": [],
    "source": { "status": "fan", "urls": [{ "url": "https://gyeongju.go.kr/news/page.do?mnu_uid=1334&parm_bod_uid=323335&step=258", "label": "경주시 홍보대사 위촉 (경주시청)" }],
      "summary": "경주시 홍보대사 위촉은 2026년 6월 26일(경주시청 게시물). 위촉식은 그때 열리지 않고 나중에 하기로 함. 제나의 별명 '신라공주'는 팬 자료(경주 출신에서 유래). 첨성대 장면은 게임 창작." },
    "bg": "gyeongju", "outfit": "casual", "bgm": "warm",
    "script": [
      { "on": ["zena", "may"], "t": "경주시 홍보대사가 됐다는 소식을 듣고 찾은 경주. 첨성대 앞 잔디밭." },
      { "s": "zena", "e": "smile", "t": "메이야, 여기가 내 고향이야. 어릴 때 여기서 자전거 탔어." },
      { "s": "may", "e": "smile", "t": "그래서 신라공주구나. 오늘은 공주님 가이드 따라갈게." },
      { "c": [
        { "t": "\"제나가 제일 좋아하는 곳으로 가자.\"", "fx": { "trust": { "zena": 5 } }, "then": [{ "s": "zena", "e": "smile", "t": "그럼 대릉원 돌담길! 해 질 때 제일 예뻐." }] },
        { "t": "\"둘이 사진 한 장 남기자.\"", "fx": { "trust": { "zena": 2, "may": 3 }, "fans": 800 }, "then": [{ "s": "may", "e": "smile", "t": "막내 라인 기념사진. 하나, 둘, 셋!" }] } ] },
      { "s": "zena", "e": "smile", "t": "언니들한테는 비밀인데, 사실 고향 오니까 좀 울컥했어." }
    ],
    "rewards": { "items": ["경주시 홍보대사 위촉장", "첨성대 엽서"] }, "next": ["s7_pretty"]
  }
]);
