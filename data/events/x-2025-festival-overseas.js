/* 2025 · KCON JAPAN (첫 해외 출국) · 5월 대학축제 18곳 · 타이베이 첫 해외 팬콘
   달력 모드 전용 이벤트 (시즌 챕터에는 넣지 않음).
   출국·기내·호텔 장면은 공개 자료가 없어 모두 게임 창작이며, 항공편·숙소·이동 경로 같은 정보는 쓰지 않음. */
RG_ADD([
  {
    "id": "x25_kcon_news", "gameDate": "2025-03-24", "slot": "pm", "category": "overseas", "series": "kcon2025",
    "date": "2025-03-24", "dateType": "real", "title": "KCON JAPAN 2025 출연 확정",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["ceo"],
    "source": { "status": "secondarySource", "urls": [{ "url": "https://sports.khan.co.kr/article/202503241004003", "label": "스포츠경향 2025-03-24 'KCON JAPAN 2025 간다'" }],
      "summary": "2025년 5월 9~11일 일본 지바 마쿠하리 멧세 KCON JAPAN 2025 출연 발표. 리센느의 첫 KCON. 5월 11일 X STAGE 'SHOWCASE' 무대. 발표를 듣는 장면은 게임 창작." },
    "bg": "office", "outfit": "casual", "bgm": "bright",
    "script": [
      { "s": "ceo", "e": "smile", "t": "5월에 일본 가요. KCON JAPAN. 마쿠하리 멧세, X STAGE 쇼케이스 무대예요." },
      { "s": "minami", "e": "surprise", "t": "일본이요?! …저 일본 사람인데, 일본 무대는 처음이에요." },
      { "s": "liv", "e": "smile", "t": "미나미 고향 근처야? 너도 떨려? 나도 벌써 떨려!" },
      { "s": "may", "e": "think", "t": "해외 무대면 인사말이 필요해요. 일본어 인사는 미나미 언니한테 배워야겠어요." },
      { "s": "zena", "e": "surprise", "t": "여권… 저는 여권 사진부터 다시 찍어야 돼요." },
      { "s": "woni", "e": "smile", "t": "다들 진정! 맏이가 체크리스트 만들게. 여권, 충전기, 그리고… 마음의 준비." },
      { "c": [
        { "t": "\"미나미가 일본어 인사 선생님 해 줄래?\"", "fx": { "trust": { "minami": 5 }, "skill": 2, "flag": "jpLesson" }, "then": [{ "s": "minami", "e": "smile", "t": "맡겨 주세요! 첫 수업은 '민나 겡키~?' 부터!" }, { "s": "zena", "e": "smile", "t": "민나… 겡키…? 경주 억양이 섞여 버렸다." }] },
        { "t": "\"무대 구성부터 같이 정하자.\"", "fx": { "team": 4, "trust": { "may": 3 } }, "then": [{ "s": "may", "e": "normal", "t": "쇼케이스는 짧으니까, 첫 곡이 제일 중요해요." }] } ] }
    ],
    "rewards": { "items": ["KCON JAPAN 2025 출연 공지 캡처"] }
  },
  {
    "id": "x25_kcon_pack", "gameDate": "2025-05-07", "slot": "night", "category": "overseas", "series": "kcon2025",
    "date": "2025-05", "dateType": "virtual", "title": "첫 해외 짐 싸기",
    "cast": ["woni", "liv", "minami", "may", "zena"],
    "source": { "status": "fictional", "urls": [], "summary": "출국 전날 숙소 장면은 게임 창작. 실제 출국 날짜·항공편은 쓰지 않음." },
    "bg": "dorm", "outfit": "pajama", "bgm": "night",
    "script": [
      { "t": "출국 전날 밤. 거실 바닥에 캐리어 다섯 개가 활짝 열려 있다." },
      { "s": "liv", "e": "surprise", "t": "미나미, 너 캐리어가 왜 반이나 비었어?" },
      { "s": "minami", "e": "smile", "t": "일본에서 살 게 많으니까! 갸루는 공간 계획도 당당하게!" },
      { "s": "may", "e": "normal", "t": "저는 체크리스트 세 번 확인했어요. 근데 칫솔이 리스트에 없었어요." },
      { "s": "zena", "e": "think", "t": "메이야, 니 칫솔 내 파우치에 있다. 아까 내가 챙겼어." },
      { "t": "여행 짐 싸기 · 하나만 더 넣을 수 있다" },
      { "c": [
        { "t": "멤버 다섯 명 단체 사진 액자", "fx": { "trustAll": 2 }, "then": [{ "s": "woni", "e": "smile", "t": "호텔 방에 세워 두자. 어디 가도 우리 방 같게." }] },
        { "t": "비상 간식 한 봉지", "fx": { "cond": 4 }, "then": [{ "s": "liv", "e": "smile", "t": "역시 매니저님! 비행기 내리면 배고플 거야. 너도? 나도!" }] },
        { "t": "보조 배터리 두 개", "fx": { "skill": 1, "trust": { "may": 3 } }, "then": [{ "s": "may", "e": "smile", "t": "완벽해요. 이건 리스트에 추가할게요." }] } ] }
    ],
    "rewards": { "items": ["첫 해외 캐리어 네임택"] }
  },
  {
    "id": "x25_kcon_depart", "gameDate": "2025-05-08", "slot": "am", "category": "overseas", "series": "kcon2025",
    "date": "2025-05", "dateType": "virtual", "title": "첫 출국",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["fan"],
    "source": { "status": "fictional", "urls": [], "summary": "출국 장면은 게임 창작. 실제 공항·시간·항공편 정보는 쓰지 않으며, 공개 출국 영상이 확인되면 이 이벤트에 연결할 예정." },
    "bg": "airport_departure", "outfit": "airport", "bgm": "bright", "cg": "departure",
    "script": [
      { "t": "공항 출국장. 이른 아침인데도 손팻말을 든 리마인 몇 명이 기다리고 있었다." },
      { "s": "fan", "e": "smile", "t": "잘 다녀오세요! 일본에서도 리센느 최고!" },
      { "s": "woni", "e": "surprise", "t": "이 시간에 와 주셨어요? 감사해요! 조심히 들어가세요!" },
      { "t": "공항 패션 · 오늘의 콘셉트는?" },
      { "c": [
        { "t": "다섯 명 모두 편한 트레이닝 세트", "fx": { "cond": 5, "team": 2 }, "then": [{ "s": "zena", "e": "smile", "t": "비행기에선 편한 게 최고예요." }] },
        { "t": "멤버별 개성 살리기", "fx": { "fans": 900 }, "then": [{ "s": "minami", "e": "smile", "t": "저는 살짝 갸루 포인트! 일본 들어가니까!" }, { "s": "may", "e": "normal", "t": "저는 모자 하나로 끝. 효율적이에요." }] } ] },
      { "s": "liv", "e": "sad", "t": "근데… 나 비행기 이륙할 때 귀 아픈데. 너도? 나도…" },
      { "s": "woni", "e": "smile", "t": "사탕 줄게. 맏이 가방에는 다 있다!" }
    ],
    "rewards": { "items": ["첫 출국 탑승권 (게임 기념품)"] }
  },
  {
    "id": "x25_kcon_arrive", "gameDate": "2025-05-08", "slot": "eve", "category": "overseas", "series": "kcon2025",
    "date": "2025-05", "dateType": "virtual", "title": "일본 도착 · 방 배정",
    "cast": ["woni", "liv", "minami", "may", "zena"],
    "source": { "status": "fictional", "urls": [], "summary": "도착·호텔·방 배정 장면은 게임 창작. 실제 숙소 정보는 쓰지 않음." },
    "bg": "hotel_night", "outfit": "airport", "bgm": "warm",
    "script": [
      { "t": "호텔 로비. 미나미가 제일 먼저 창밖 간판을 읽었다." },
      { "s": "minami", "e": "smile", "t": "여러분, 저 지금 다 읽을 수 있어요! 여기선 제가 가이드!" },
      { "s": "woni", "e": "smile", "t": "든든하다. 오늘은 미나미가 리더 해." },
      { "t": "방 배정 · 두 명, 세 명으로 나눠야 한다" },
      { "c": [
        { "t": "06즈(리브·미나미) / 원이·메이·제나", "fx": { "trust": { "liv": 3, "minami": 3 } }, "then": [{ "s": "liv", "e": "smile", "t": "미나미! 오늘 밤 일본 편의점 털러 가자!" }, { "s": "minami", "e": "smile", "t": "야호~ 편의점 투어!" }] },
        { "t": "막내즈(메이·제나) / 원이·리브·미나미", "fx": { "trust": { "may": 3, "zena": 3 } }, "then": [{ "s": "zena", "e": "smile", "t": "메이야, 우리 방 창문 크다! 야경 봐 봐." }, { "s": "may", "e": "smile", "t": "사진 찍자. 오늘 날짜 꼭 적어 둘래." }] },
        { "t": "제비뽑기로 정하기", "fx": { "trustAll": 1, "fans": 300 }, "then": [{ "t": "결과는 원이·제나 맏막 방, 나머지 셋 방." }, { "s": "woni", "e": "smile", "t": "제나야, 맏막즈 결성이다!" }] } ] },
      { "s": "may", "e": "think", "t": "내일 리허설 일정 다시 확인할게요. 늦잠 금지." }
    ],
    "rewards": { "items": ["호텔 방 카드키 (게임 기념품)"] }
  },
  {
    "id": "x25_kcon_stage", "gameDate": "2025-05-11", "slot": "pm", "category": "overseas", "series": "kcon2025",
    "date": "2025-05-11", "dateType": "real", "title": "KCON JAPAN · X STAGE 쇼케이스",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["fan"],
    "source": { "status": "secondarySource", "urls": [{ "url": "https://sports.khan.co.kr/article/202503241004003", "label": "스포츠경향 · 5/11 X STAGE SHOWCASE (포스터 기준)" }, { "url": "https://news.tf.co.kr/read/entertain/2209001.htm", "label": "더팩트 2025-05-26 · 9~11일 KCON JAPAN 2025" }],
      "summary": "2025년 5월 11일 KCON JAPAN 2025 X STAGE 쇼케이스 무대(기사 기준). 무대 세트리스트·멘트는 확인 못 해 대사는 게임 창작." },
    "bg": "concert", "outfit": "stage", "bgm": "stage", "cg": "overseas_stage",
    "script": [
      { "t": "마쿠하리 멧세 X STAGE. 무대 뒤에서 일본어 인사를 마지막으로 맞춰 본다." },
      { "s": "minami", "e": "think", "t": "고향 사람들 앞이라 그런지, 데뷔 때보다 더 떨려…" },
      { "s": "liv", "e": "smile", "t": "미나미, 손 줘. 너도 떨려? 나도 떨려. 그러니까 같이 가면 돼." },
      { "c": [
        { "t": "미나미에게 첫 인사를 맡긴다", "condText": "", "fx": { "trust": { "minami": 6 }, "fans": 1500 }, "then": [{ "s": "minami", "e": "smile", "t": "(게임 속 대사) 민나상, 하지메마시테! 리센느데스!" }, { "t": "객석에서 커다란 환호가 돌아왔다." }] },
        { "t": "다섯 명이 한 문장씩 나눠 인사한다", "fx": { "team": 5, "trustAll": 2 }, "then": [{ "s": "zena", "e": "surprise", "t": "(게임 속 대사) 요… 요로시쿠 오네가이시마스!" }, { "s": "woni", "e": "smile", "t": "제나 완벽했어! 연습한 보람 있다!" }] } ] },
      { "on": ["woni", "liv", "minami", "may", "zena", "fan"], "s": "fan", "e": "smile", "t": "(일본 팬, 게임 인물) 리센느! 다이스키!" },
      { "s": "may", "e": "smile", "t": "언어가 달라도 응원 소리는 똑같이 들리네요." }
    ],
    "rewards": { "items": ["KCON JAPAN 2025 출연자 패스 (게임 기념품)"], "fans": 3000, "flag": "firstOverseas" }
  },
  {
    "id": "x25_kcon_hotel", "gameDate": "2025-05-11", "slot": "night", "category": "live", "series": "kcon2025",
    "date": "2025-05", "dateType": "virtual", "title": "호텔에서 소곤소곤",
    "cast": ["minami", "liv", "woni"],
    "source": { "status": "fictional", "urls": [], "summary": "호텔 라이브는 게임 창작. 실제 호텔 라이브 방송이 확인되면 이 이벤트에 원본을 연결." },
    "bg": "hotel_night", "outfit": "pajama", "bgm": "night",
    "script": [
      { "liveOn": { "title": "일본에서 소곤소곤 라이브 (게임 속)", "viewers": 6000, "topic": "base" }, "on": ["minami", "liv", "woni"], "t": "공연이 끝난 밤, 호텔 방에서 조용히 라이브를 켰다." },
      { "s": "minami", "e": "smile", "t": "쉿, 옆방 메이랑 제나는 벌써 자요. 오늘 무대 어땠어요?" },
      { "chat": ["리마인_jp: 미나미 오카에리!", "향기수집가: 일본어 인사 너무 귀여웠어", "새벽세시: 리브 눈 부었다ㅋㅋ"] },
      { "c": [
        { "t": "💬 \"미나미 오카에리!\"", "fx": { "trust": { "minami": 5 }, "fans": 800 }, "then": [{ "s": "minami", "e": "sad", "t": "오카에리… 그 말 들으니까 진짜 집에 온 것 같아요." }, { "s": "liv", "e": "smile", "t": "울지 마, 너 울면 나도 울어." }] },
        { "t": "💬 \"리브 눈 부었다ㅋㅋ\"", "fx": { "trust": { "liv": 4 }, "fans": 900 }, "then": [{ "s": "liv", "e": "surprise", "t": "아니야! 이건 감동해서 그런 거야! …너도? 나도!" }, { "s": "woni", "e": "smile", "t": "리브 오늘 무대 끝나고 세 번 울었어요." }] } ] },
      { "liveOff": true, "t": "라이브를 끄고 나니, 창밖으로 낯선 도시의 불빛이 보였다." }
    ],
    "rewards": { "items": ["호텔 메모지 낙서"] }
  },
  {
    "id": "x25_kcon_return", "gameDate": "2025-05-12", "slot": "eve", "category": "overseas", "series": "kcon2025",
    "date": "2025-05", "dateType": "virtual", "title": "귀국 · 숙소 복귀",
    "cast": ["woni", "liv", "minami", "may", "zena"],
    "source": { "status": "fictional", "urls": [], "summary": "귀국·후일담 장면은 게임 창작." },
    "bg": "dorm", "outfit": "airport", "bgm": "warm", "cg": "return_home",
    "script": [
      { "t": "숙소 현관. 다섯 개의 캐리어가 동시에 쓰러졌다." },
      { "s": "zena", "e": "smile", "t": "역시 집이 최고다. 숙소 냄새 맡으니까 살 것 같다." },
      { "s": "minami", "e": "smile", "t": "기념품 나눠 줄게요! 원이 언니는 일본 컵라면, 메이는 문구, 제나는 딸기 과자!" },
      { "s": "may", "e": "think", "t": "다음 주부터 대학 축제예요. 열여덟 곳. 계획표 벌써 만들어 놨어요." },
      { "s": "woni", "e": "surprise", "t": "열여덟?! …좋아, 오늘은 일단 자고 내일부터 생각하자!" }
    ],
    "rewards": { "items": ["일본 컵라면 (원이 몫)"] }
  },
  {
    "id": "x25_fest_plan", "gameDate": "2025-05-12", "slot": "night", "category": "festival", "series": "fest2025",
    "date": "2025-05", "dateType": "real", "title": "5월, 축제 열여덟 곳",
    "cast": ["may", "woni"], "npcs": [],
    "source": { "status": "crossChecked", "urls": [{ "url": "https://news.tf.co.kr/read/entertain/2209001.htm", "label": "더팩트 2025-05-26 '5월에만 18개'" }, { "url": "https://www.globalepic.co.kr/view.php?ud=202505260816005762d3244b4fed_29", "label": "글로벌에픽 2025-05-26" }],
      "summary": "2025년 5월 13일부터 대학 축제 18곳 참석(두 기사 교차 확인). 공연곡 Glow Up, YoYo, UhUh, Pinball, LOVE ATTACK. 일정표를 보는 장면은 게임 창작." },
    "bg": "dorm", "outfit": "pajama", "bgm": "night",
    "script": [
      { "s": "may", "e": "normal", "t": "원이 언니, 이거 봐요. 13일부터 29일까지 축제 일정이에요." },
      { "s": "woni", "e": "surprise", "t": "가천대, 경민대, 고려대, 국민대, 군산대… 와, 전국 일주네." },
      { "s": "may", "e": "think", "t": "셋리스트는 Glow Up, YoYo, UhUh, Pinball, LOVE ATTACK. 하루에 두 곳 가는 날도 있어요." },
      { "t": "축제 시즌 운영 방침을 정하자" },
      { "c": [
        { "t": "\"이동 중엔 무조건 자기.\"", "fx": { "cond": 8, "flag": "festSleep" }, "then": [{ "s": "woni", "e": "smile", "t": "차에서 자는 건 자신 있어. 우이!" }] },
        { "t": "\"학교마다 짧은 인사말을 준비하자.\"", "fx": { "fans": 1200, "team": 3, "flag": "festGreet" }, "then": [{ "s": "may", "e": "smile", "t": "학교 이름 들어간 인사, 제가 정리할게요." }] } ] }
    ],
    "rewards": { "items": ["2025 축제 일정표"] }
  },
  {
    "id": "x25_fest_first", "gameDate": "2025-05-13", "slot": "eve", "category": "festival", "series": "fest2025",
    "date": "2025-05-13", "dateType": "real", "title": "첫 축제의 밤",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["fan"],
    "source": { "status": "crossChecked", "urls": [{ "url": "https://news.tf.co.kr/read/entertain/2209001.htm", "label": "더팩트 · 13일부터 대학 축제" }],
      "summary": "2025년 5월 13일부터 대학 축제 일정 시작(기사 기준). 어느 학교가 첫날이었는지는 기사에 없어 학교 이름은 쓰지 않음. 백스테이지 장면과 관객 반응은 게임 창작." },
    "bg": "festival_backstage", "outfit": "festival", "bgm": "stage",
    "script": [
      { "t": "대학 축제 백스테이지. 천막 너머로 학생들의 함성이 들린다." },
      { "s": "zena", "e": "think", "t": "언니들, 대학생 언니 오빠들이 우리 노래 알까?" },
      { "s": "liv", "e": "smile", "t": "모르면 오늘 알게 하면 되지! 너도 그렇게 생각해? 나도!" },
      { "s": "woni", "e": "smile", "t": "축제는 같이 노는 데야. 무대 위에서만 하지 말고, 같이 놀자." },
      { "t": "관객 소통 · 무대 중간 멘트를 고르자" },
      { "c": [
        { "t": "\"따라 하기 쉬운 동작 하나 알려 주기\"", "fx": { "fans": 1500, "team": 2 }, "then": [{ "s": "minami", "e": "smile", "t": "여러분, 손 이렇게! 하나, 둘, 야호~!" }, { "t": "앞줄부터 천천히, 손이 하나둘 올라왔다." }] },
        { "t": "\"우리를 처음 본 분들께 자기소개\"", "fx": { "fans": 1100, "trustAll": 1 }, "then": [{ "s": "may", "e": "normal", "t": "Re, Scene, Scent. 향기로 장면을 기억하게 하는 리센느예요." }] } ] },
      { "s": "woni", "e": "smile", "t": "오늘이 첫날이야. 열일곱 번 더 남았다!" }
    ],
    "rewards": { "items": ["축제 백스테이지 출입증 (게임 기념품)"], "fans": 800 }
  },
  {
    "id": "x25_fest_tired", "gameDate": "2025-05-21", "slot": "night", "category": "festival", "series": "fest2025",
    "date": "2025-05", "dateType": "virtual", "title": "축제 투어 중간 점검",
    "cast": ["woni", "liv", "minami", "may", "zena"],
    "source": { "status": "fictional", "urls": [], "summary": "투어 중간의 숙소 장면은 게임 창작." },
    "bg": "dorm", "outfit": "pajama", "bgm": "night",
    "script": [
      { "t": "밤 열두 시. 거실에 다섯 명이 대자로 누워 있다." },
      { "cond": true, "ifLow": [{ "s": "minami", "e": "sad", "t": "목이… 목이 갸루가 아니에요… 쉰 목소리 갸루예요…" }] },
      { "s": "may", "e": "normal", "t": "중간 점검. 절반은 넘었어요. 이제 남은 건 경상도 쪽 일정이에요." },
      { "s": "liv", "e": "smile", "t": "근데 있잖아. 오늘 LOVE ATTACK 할 때 앞에서 누가 따라 불렀어." },
      { "s": "zena", "e": "surprise", "t": "언니도 들었나? 나도 들었다!" },
      { "c": [
        { "t": "\"내일 오전 일정은 비우고 푹 자자.\"", "fx": { "cond": 12 }, "then": [{ "s": "woni", "e": "smile", "t": "매니저님 최고. 알람 다 끈다!" }] },
        { "t": "\"따라 불러 준 분들 생각하면서 LOVE ATTACK 한 번만 더 맞춰 보자.\"", "fx": { "skill": 4, "team": 3, "cond": -4 }, "then": [{ "s": "may", "e": "smile", "t": "기회는 그립감이 좋다. 지금 꽉 잡아요." }] } ] }
    ]
  },
  {
    "id": "x25_fest_gyeongju", "gameDate": "2025-05-28", "slot": "eve", "category": "festival", "series": "fest2025",
    "date": "2025-05-28", "dateType": "real", "title": "부산에서 경주로",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["fan"],
    "source": { "status": "crossChecked", "urls": [{ "url": "https://news.tf.co.kr/read/entertain/2209001.htm", "label": "더팩트 · 28일 부산대, 동국대 경주캠퍼스" }, { "url": "https://www.globalepic.co.kr/view.php?ud=202505260816005762d3244b4fed_29", "label": "글로벌에픽 · 같은 일정" }],
      "summary": "2025년 5월 28일 부산대학교와 동국대학교 경주캠퍼스 축제(두 기사 교차 확인). 경주는 제나의 고향(팬 자료). 이동 장면과 대사는 게임 창작." },
    "bg": "festival_stage", "outfit": "festival", "bgm": "stage",
    "script": [
      { "t": "오후엔 부산, 저녁엔 경주. 차 안에서 제나가 창밖만 보고 있다." },
      { "s": "zena", "e": "think", "t": "언니들… 저 경주에서 무대 서는 거 처음이에요." },
      { "s": "woni", "e": "smile", "t": "나도 거제 가면 그래. 고향 무대는 이상하게 더 떨려." },
      { "s": "may", "e": "smile", "t": "오늘은 제나가 인사해. 경주 말로." },
      { "c": [
        { "t": "제나에게 인사를 맡긴다", "fx": { "trust": { "zena": 6 }, "fans": 1800 }, "then": [{ "s": "zena", "e": "smile", "t": "(게임 속 대사) 경주 여러분, 저 왔습니다! 신라공주, 고향 왔습니다!" }, { "t": "객석이 한꺼번에 웃음과 환호로 터졌다." }] },
        { "t": "다 같이 경주 사투리 인사", "fx": { "team": 4, "fans": 1300 }, "then": [{ "all": true, "e": "smile", "t": "\"반갑데이~!\"" }, { "s": "minami", "e": "surprise", "t": "저 지금 경상도 사람 같았죠?!" }] } ] },
      { "s": "liv", "e": "sad", "t": "제나 눈 빨개졌다. 너도 울어? …나도." }
    ],
    "rewards": { "items": ["동국대 경주캠퍼스 축제 팔찌 (게임 기념품)"], "fans": 1000 }
  },
  {
    "id": "x25_fest_last", "gameDate": "2025-05-29", "slot": "eve", "category": "festival", "series": "fest2025",
    "date": "2025-05-29", "dateType": "real", "title": "열여덟 번째 축제",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["fan"],
    "source": { "status": "crossChecked", "urls": [{ "url": "https://www.globalepic.co.kr/view.php?ud=202505260816005762d3244b4fed_29", "label": "글로벌에픽 · 29일 대구가톨릭대, 앙코르 요청 쇄도" }, { "url": "https://news.tf.co.kr/read/entertain/2209001.htm", "label": "더팩트 · LOVE ATTACK 따라 부르기" }],
      "summary": "2025년 5월 29일 대구가톨릭대학교 축제(5월 마지막 일정). 기사에 'LOVE ATTACK' 무대에서 관객이 따라 불렀고 앙코르 요청이 많았다는 소속사 설명이 있음. 무대 위 멘트는 게임 창작." },
    "bg": "festival_stage", "outfit": "festival", "bgm": "stage", "cg": "festival_singalong",
    "script": [
      { "t": "5월의 마지막 축제. LOVE ATTACK 전주가 흐르자 객석에서 먼저 노랫소리가 시작됐다." },
      { "s": "woni", "e": "surprise", "t": "(무대 위, 작게) …들려? 다 같이 부르고 있어." },
      { "s": "may", "e": "smile", "t": "첫날엔 손 하나 올라오는 것도 신기했는데." },
      { "on": ["woni", "liv", "minami", "may", "zena", "fan"], "s": "fan", "e": "smile", "t": "(관객, 게임 인물) 앙코르! 앙코르!" },
      { "c": [
        { "t": "앙코르로 LOVE ATTACK 한 번 더", "fx": { "fans": 2500, "cond": -5, "flag": "laEncore" }, "then": [{ "s": "liv", "e": "smile", "t": "한 번 더! 너도 불러? 나도 불러!" }, { "t": "두 번째 LOVE ATTACK은 처음보다 더 크게 울렸다." }] },
        { "t": "객석에 고마운 마음을 전한다", "fx": { "trustAll": 3, "fans": 1500 }, "then": [{ "s": "woni", "e": "sad", "t": "열여덟 곳 돌면서 오늘이 제일… 고마워요, 진짜로." }] } ] },
      { "s": "zena", "e": "smile", "t": "언니들, 이 소리 오래 기억하자." }
    ],
    "rewards": { "items": ["5월 축제 18곳 완주 메달 (게임 기념품)"], "fans": 2000, "flag": "fest2025" }
  },
  {
    "id": "x25_poppop", "gameDate": "2025-06-07", "slot": "pm", "category": "overseas", "series": "us2025",
    "date": "2025-06-07", "dateType": "virtual", "title": "미뤄진 LA 무대",
    "cast": ["may", "woni"], "npcs": [],
    "source": { "status": "secondarySource", "urls": [{ "url": "https://ameblo.jp/sukage0725/entry-12903514930.html", "label": "행사 연기 안내를 옮긴 글" }, { "url": "https://sports.khan.co.kr/article/202503241004003", "label": "스포츠경향 · 6월 7~8일 LA 'POP POP FEST' 라인업" }],
      "summary": "6월 7~8일 미국 LA 베니스 비치 'POP POP FEST' 라인업에 올랐지만(2025년 3월 기사), 5월에 주최 측 사정으로 연기됨. 새 날짜와 공연 기록은 찾지 못해 공연 장면은 넣지 않음. 장면은 게임 창작." },
    "bg": "office", "outfit": "casual", "bgm": "warm",
    "script": [
      { "s": "may", "e": "think", "t": "언니, 원래대로면 오늘 LA 페스티벌 무대에 서는 날이었어요. 행사가 미뤄졌지만요." },
      { "s": "woni", "e": "smile", "t": "아쉽다. 그래도 미국에서 우리 이름을 불러 줬다는 거잖아. 다음에 꼭 가자." },
      { "t": "메이는 해외 지도의 LA 자리에 점 대신 작은 동그라미를 그려 두었다." }
    ]
  },
  {
    "id": "x25_tpe_soldout", "gameDate": "2025-09-08", "slot": "pm", "category": "concert", "series": "taipei2025",
    "date": "2025-09-08", "dateType": "real", "title": "타이베이 팬콘 전석 매진",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["ceo"],
    "source": { "status": "crossChecked", "urls": [{ "url": "https://www.starnewskorea.com/music/2025/09/08/2025090808344663398", "label": "스타뉴스 2025-09-08" }, { "url": "https://www.edaily.co.kr/News/Read?mediaCodeNo=258&newsId=01216886642298480", "label": "이데일리 2025-09-09" }],
      "summary": "첫 해외 팬콘서트 '2025 RESCENE 1st FAN-CON in TAIPEI : RE:MIND'가 9월 6일 예매 시작과 동시에 전석 매진(두 기사 교차 확인). 공연은 10월 3일 오후 7시 타이베이 MOONDOG. 소식을 듣는 장면은 게임 창작." },
    "bg": "office", "outfit": "casual", "bgm": "bright",
    "script": [
      { "s": "ceo", "e": "surprise", "t": "타이베이 팬콘… 예매 열자마자 전석 매진이에요." },
      { "s": "liv", "e": "surprise", "t": "매진? 해외에서? 너도 놀랐어? 나도 지금 손이 떨려!" },
      { "s": "may", "e": "smile", "t": "제목이 RE:MIND예요. 다시, 기억하다. 우리랑 잘 어울려요." },
      { "s": "woni", "e": "smile", "t": "대만 리마인한테 인사말 준비하자. 중국어로!" },
      { "c": [
        { "t": "\"멤버마다 대만에서 하고 싶은 것 하나씩 적자.\"", "fx": { "trustAll": 2 }, "then": [{ "s": "zena", "e": "smile", "t": "저는 버블티! 진짜 원조 먹어 볼래요." }, { "s": "minami", "e": "smile", "t": "야시장! 야호~ 야시장!" }] },
        { "t": "\"첫 해외 팬콘이니까 특별 무대를 준비하자.\"", "fx": { "skill": 3, "team": 4 }, "then": [{ "s": "may", "e": "normal", "t": "그럼 오늘부터 연습 시간표 다시 짤게요." }] } ] }
    ],
    "rewards": { "items": ["RE:MIND 매진 공지 캡처"] }
  },
  {
    "id": "x25_tpe_arrive", "gameDate": "2025-10-02", "slot": "eve", "category": "overseas", "series": "taipei2025",
    "date": "2025-10", "dateType": "virtual", "title": "타이베이 도착",
    "cast": ["woni", "liv", "minami", "may", "zena"],
    "source": { "status": "fictional", "urls": [], "summary": "출국·도착·현지 음식 장면은 게임 창작. 실제 이동·숙소 정보는 쓰지 않음." },
    "bg": "overseas_city", "outfit": "airport", "bgm": "warm",
    "script": [
      { "t": "두 번째 해외. 이번엔 다들 짐 싸는 데 30분밖에 안 걸렸다." },
      { "s": "woni", "e": "smile", "t": "KCON 때는 밤새 쌌는데. 우리 많이 컸다." },
      { "s": "zena", "e": "smile", "t": "언니, 버블티 가게 저기 있다! 숙소 들어가기 전에 딱 하나만!" },
      { "c": [
        { "t": "다 같이 버블티 한 잔씩", "fx": { "flag": "tpeBubble", "cond": 5, "trust": { "zena": 4 } }, "then": [{ "s": "zena", "e": "surprise", "t": "펄이… 펄이 쫄깃하다! 이게 원조구나." }] },
        { "t": "내일 공연을 위해 바로 숙소로", "fx": { "cond": 8, "trust": { "may": 3 } }, "then": [{ "s": "may", "e": "smile", "t": "버블티는 공연 끝나고 상으로 먹어요." }, { "s": "zena", "e": "sad", "t": "…약속했다, 메이야." }] } ] }
    ]
  },
  {
    "id": "x25_tpe_concert", "gameDate": "2025-10-03", "slot": "eve", "category": "concert", "series": "taipei2025",
    "date": "2025-10-03", "dateType": "real", "title": "RE:MIND in TAIPEI",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["fan"],
    "source": { "status": "crossChecked", "urls": [{ "url": "https://www.spotvnews.co.kr/news/articleView.html?idxno=769060", "label": "스포티비뉴스 · 10월 3일 오후 7시 MOONDOG" }, { "url": "https://www.edaily.co.kr/News/Read?mediaCodeNo=258&newsId=01216886642298480", "label": "이데일리 · 첫 해외 팬콘" }],
      "summary": "2025년 10월 3일 오후 7시 대만 타이베이 MOONDOG에서 첫 해외 팬콘서트 RE:MIND(교차 확인). 공연 내용·멘트는 확인 못 해 게임 창작." },
    "bg": "concert", "outfit": "stage", "bgm": "stage", "cg": "overseas_stage",
    "script": [
      { "t": "오후 7시. 객석의 응원봉이 한꺼번에 켜졌다." },
      { "on": ["woni", "liv", "minami", "may", "zena", "fan"], "s": "fan", "e": "smile", "t": "(대만 팬, 게임 인물) 리센느, 워 아이 니!" },
      { "s": "woni", "e": "surprise", "t": "(게임 속 대사) 따쟈 하오! 우리는… 리센느예요!" },
      { "s": "liv", "e": "smile", "t": "발음 괜찮았어? 너도 연습했지? 나도 백 번 했어!" },
      { "t": "팬콘 코너를 골라 보자" },
      { "c": [
        { "t": "대만 팬 질문 코너", "fx": { "fans": 2000, "trustAll": 2 }, "then": [{ "s": "may", "e": "smile", "t": "\"대만 음식 뭐 먹었어요?\" …제나가 대답할게요." }, { "ifFlag": "tpeBubble", "yes": [{ "s": "zena", "e": "smile", "t": "버블티! 원조는 펄부터 다르더라고요! 끝나고 또 먹을 거예요!" }], "no": [{ "s": "zena", "e": "smile", "t": "버블티! 아직 못 먹었어요! 끝나고 꼭 먹을 거예요!" }] }] },
        { "t": "멤버별 짧은 편지 낭독", "fx": { "trustAll": 4 }, "then": [{ "s": "minami", "e": "sad", "t": "처음 오는 나라인데, 처음 같지 않아요. 기다려 줘서 고마워요." }] } ] }
    ],
    "rewards": { "items": ["RE:MIND 티켓 (게임 기념품)"], "fans": 3000, "flag": "taipei2025" }
  },
  {
    "id": "x25_tpe_return", "gameDate": "2025-10-04", "slot": "night", "category": "overseas", "series": "taipei2025",
    "date": "2025-10", "dateType": "virtual", "title": "버블티 약속",
    "cast": ["zena", "may"],
    "source": { "status": "fictional", "urls": [], "summary": "귀국 후 장면은 게임 창작." },
    "bg": "dorm", "outfit": "pajama", "bgm": "night", "cg": "return_home",
    "script": [
      { "t": "숙소로 돌아온 밤. 메이가 냉장고에서 뭔가를 꺼냈다." },
      { "s": "may", "e": "smile", "t": "제나야, 공항에서 몰래 샀어. 버블티 키트." },
      { "ifFlag": "tpeBubble", "yes": [{ "s": "zena", "e": "surprise", "t": "메이야… 그 맛 또 생각난 거 우예 알았노." }], "no": [{ "s": "zena", "e": "surprise", "t": "메이야… 니 진짜 약속 지켰네." }] },
      { "s": "may", "e": "smile", "t": "계획에 있었어. 처음부터." },
      { "t": "둘은 부엌에서 조용히 펄을 삶았다. 조금 덜 쫄깃했지만, 둘 다 웃었다." }
    ],
    "rewards": { "items": ["버블티 키트 빈 상자"] }
  }
]);
