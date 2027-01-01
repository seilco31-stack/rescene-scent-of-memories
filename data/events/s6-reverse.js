/* 시즌 6 · 사투리 특집 · LOVE ATTACK 역주행 · 메이즈 러너 · 리트와 메트 · 홍보대사 */
RG_ADD([
  {
    "id": "s6_dialect", "date": "2026-05-29", "dateType": "real", "title": "사투리 특집 · 경상도 연합",
    "cast": ["woni", "zena"], "npcs": [],
    "source": {"status": "fan", "urls": [{"url": "https://namu.wiki/w/%EC%95%88%EB%85%95%ED%95%98%EC%84%B8%EC%9A%94%EC%9B%90%EC%9D%B4%EC%9E%85%EB%8B%88%EB%8B%A4%EC%9E%98%EB%B6%80%ED%83%81%EB%93%9C%EB%A6%BD%EB%8B%88%EB%8B%A4", "label": "안원잘부 회차 목록 (나무위키)"}], "summary": "안원잘부 사투리 편은 2026년 5월 1일, 성수 나들이 편은 5월 29일 공개. 원이(거제)와 제나(경주)가 사투리로만 다니며 옷가게에서 옷 대결을 하고 소금빵을 먹고, 알아보는 사람들에게 얼떨떨해함(영상 자막으로 확인). 플레이어가 옷 대결 심사를 보는 설정은 게임 창작. 대사는 모두 게임 창작이며 실제 발언이 아님." },
    "bg": "park", "outfit": "casual", "bgm": "bright",
    "script": [
      { "on": ["woni", "zena"], "t": "[안원잘부] 성수동 골목. 오늘의 규칙은 하나. 하루 종일 사투리만 쓰기." },
      { "s": "woni", "e": "smile", "t": "마, 제나야. 오늘 깔롱 좀 부렸네? 서울말 한마디라도 하면 벌칙이데이." },
      { "s": "zena", "e": "smile", "t": "언니야가 먼저 걸릴 거 같은데? 아까 택시에서도 서울말 했다이가." },
      { "t": "지나가던 사람이 걸음을 멈췄다. \"혹시… 리센느 아니에요?\"" },
      { "s": "zena", "e": "surprise", "t": "우리를 아시네? 언니, 우리를 아신단다…" },
      { "s": "woni", "e": "surprise", "t": "억수로 고맙습니데이! …근데 와 이래 떨리노. 카메라 있을 때보다 더 떨린다." },
      { "day": "옷가게", "bg": "studio", "on": ["woni", "zena"], "t": "옷가게에서 벌어진 즉석 옷 대결. 심사위원은 팔짱을 낀 무뚝뚝한 매니저, 바로 당신이다." },
      { "c": [
        { "t": "원이의 거제 할머니 멋쟁이 룩에 한 표", "fx": { "fans": 1200, "trust": { "woni": 4 } }, "then": [{ "s": "woni", "e": "smile", "t": "봤제? 거제 멋은 꽃무늬에서 시작한다!" }, { "s": "zena", "e": "sad", "t": "매니저님, 진짜 그거예요…? 다시 한번만 봐 주세요." }] },
        { "t": "제나의 세기말 공주 룩에 한 표", "fx": { "fans": 1200, "trust": { "zena": 4 } }, "then": [{ "s": "zena", "e": "smile", "t": "공주는 옷을 안 가린다. 옷이 공주를 가리는 기지." }, { "s": "woni", "e": "surprise", "t": "니 지금 그 말 연습해 왔제?" }] } ] },
      { "day": "빵집 앞", "bg": "cafe", "on": ["woni", "zena"], "t": "소금빵 하나를 반으로 갈랐다. 큰 쪽은 말없이 제나에게 갔다." },
      { "s": "woni", "e": "think", "t": "같은 경상도라도 거제 말은 무뚝뚝하고, 경주 말은 애교가 있다 아이가. 니 말은 빵 같다." },
      { "s": "zena", "e": "smile", "t": "그럼 언니 말은 소금이네. 합치면 소금빵이다." }
    ],
    "rewards": { "items": ["경상도 연합 배지"] }, "next": ["s6_reverse"]
  },
  {
    "id": "s6_reverse", "cg": "reverse", "date": "2026-05-27 ~ 07-08", "dateType": "real", "title": "LOVE ATTACK 역주행",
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
    "cast": ["liv", "may", "woni", "minami", "zena"], "npcs": [],
    "source": {"status": "fan", "urls": [{"url": "https://youtu.be/5JZ5biQ_hMI", "label": "'저희도 리센느입니다' 2026-06-12"}], "summary": "2026년 6월 12일 영상 '저희도 리센느입니다'. 리브와 메이가 카페, 복고풍 식당 등을 다니는 브이로그이고, 마지막에 사무실에서 원이·미나미·제나 앞에 면접처럼 섬(자막이 없어 화면으로만 확인). '리트와 메트'는 팬 자료의 별명이고, 나사와 선반은 게임 창작. 대사는 모두 게임 창작이며 실제 발언이 아님." },
    "bg": "cafe", "outfit": "lit", "bgm": "bright", "cg": "litmet",
    "script": [
      { "on": ["liv", "may"], "t": "[저희도 리센느입니다] 동네 카페. 음료 두 잔과 카메라 한 대. 오늘은 리트와 메트의 브이로그 날." },
      { "s": "liv", "e": "smile", "t": "안녕하세요! 저희도 리센느입니다! 오늘은 저희 둘뿐이에요. 그래서 제가 말을 두 배로 할게요!" },
      { "s": "may", "e": "normal", "t": "그럼 저는 절반만 할게요. 합치면 맞아요." },
      { "s": "liv", "e": "smile", "t": "메이야, 이 음료 색깔 봐. 보라색이라서… 보라! 보라고!" },
      { "s": "may", "e": "normal", "t": "…네. 다음 장소로 이동하겠습니다." },
      { "s": "liv", "e": "sad", "t": "받아 줘! 한 번만 받아 줘!" },
      { "day": "점심", "bg": "restaurant", "on": ["liv", "may"], "t": "옛날 간판이 걸린 식당. 리브의 가방에서 작은 나사 하나가 또르르 굴러 나왔다." },
      { "c": [
        { "t": "\"그 나사, 어디서 나온 거야?\"", "fx": { "trust": { "may": 4 }, "skill": 2 }, "then": [{ "s": "may", "e": "think", "t": "어제 언니가 조립한 선반이요. 그래서 기울었군요." }, { "s": "liv", "e": "surprise", "t": "아니야, 그건 디자인이야! …집에 가서 다시 볼게." }] },
        { "t": "\"오늘의 기념품으로 하자!\"", "fx": { "fans": 1600, "trust": { "liv": 4 } }, "then": [{ "s": "liv", "e": "smile", "t": "이건 리트와 메트 기념 나사야. 우리는 이 나사처럼 붙어 있어야 돼!" }, { "s": "may", "e": "normal", "t": "나사는 지금 빠져 있는데요." }] } ] },
      { "day": "촬영 끝 · 사무실", "bg": "office", "on": ["woni", "minami", "zena"], "t": "사무실에 돌아오니 세 사람이 면접관처럼 나란히 앉아 있었다." },
      { "s": "woni", "e": "normal", "t": "흠흠. 두 분은 왜 이 채널에 지원하셨습니까?" },
      { "on": ["liv", "may"], "s": "liv", "e": "surprise", "t": "어, 저희… 저희도 리센느라서요!" },
      { "s": "may", "e": "smile", "t": "언니랑 하면 계획대로 되는 게 하나도 없는데요. 이상하게 또 하고 싶어요. 합격시켜 주세요." }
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
        { "t": "도시별 소개 멘트를 멤버가 나눠 맡는다", "fx": { "team": 4, "trustAll": 2 }, "then": [{ "s": "zena", "e": "smile", "t": "경주는 제가 하겠습니다. 고향이잖아요." }, { "s": "liv", "e": "smile", "t": "그럼 수원이랑 고양은 나랑 미나미가!" }] },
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
      { "s": "zena", "e": "smile", "t": "메이야, 여기가 내 고향이다. 어릴 때 여기서 자전거 억수로 탔다." },
      { "s": "may", "e": "smile", "t": "그래서 신라공주구나. 오늘은 공주님 가이드 따라갈게." },
      { "c": [
        { "t": "\"제나가 제일 좋아하는 곳으로 가자.\"", "fx": { "trust": { "zena": 5 } }, "then": [{ "s": "zena", "e": "smile", "t": "그럼 대릉원 돌담길요! 해 질 때 제일 예뻐요." }] },
        { "t": "\"둘이 사진 한 장 남기자.\"", "fx": { "trust": { "zena": 2, "may": 3 }, "fans": 800 }, "then": [{ "s": "may", "e": "smile", "t": "막내 라인 기념사진. 하나, 둘, 셋!" }] } ] },
      { "s": "zena", "e": "smile", "t": "언니들한테는 비밀인데, 사실 고향 오니까 좀 울컥하네." }
    ],
    "rewards": { "items": ["경주시 홍보대사 위촉장", "첨성대 엽서"] }, "next": ["s7_pretty"]
  }
]);
