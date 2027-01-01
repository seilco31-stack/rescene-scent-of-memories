/* 2026 · KCON JAPAN 2026 · CU 브랜드 모델 장기 스토리 (리센느 빵 5종)
   달력 모드 전용. 상품명·출시일·판매 기록은 기사 기준, 회의·개발 과정은 공개 자료가 없어 게임 창작.
   CU는 실제 브랜드라 로고·광고 이미지는 쓰지 않고, 장소는 '편의점'으로 그림. */
RG_ADD([
  {
    "id": "x26_kcon", "gameDate": "2026-05-08", "slot": "pm", "category": "overseas", "series": "kcon2026",
    "date": "2026-05-08 ~ 10", "dateType": "real", "title": "다시 KCON JAPAN",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["fan"],
    "source": { "status": "crossChecked", "urls": [{ "url": "https://www.topstarnews.net/news/articleView.html?idxno=16056978", "label": "톱스타뉴스 · KCON JAPAN 2026" }, { "url": "https://x.com/RESCENEGLOBAL/status/2031880508985004098", "label": "KCON JAPAN 2026 X STAGE Showcase (5/8~10) 출연 공지 (팬 계정 게시물)" }],
      "summary": "KCON JAPAN 2026(5월 8~10일, 마쿠하리 멧세). 5월 8일 X STAGE 쇼케이스, 9일 프리쇼 무대에 오름(기사). 무대 뒤 장면과 대사는 게임 창작. 1년 전 첫 KCON을 떠올리는 회상 장면." },
    "bg": "concert", "outfit": "stage", "bgm": "stage",
    "script": [
      { "t": "1년 만에 다시 선 KCON JAPAN의 무대 뒤." },
      { "ifFlag": "firstOverseas", "yes": [
        { "t": "🫧 회상 · 2025년 5월 11일, 처음 일본 무대에 서던 날." },
        { "s": "liv", "e": "smile", "t": "미나미, 기억나? 작년엔 네 손이 얼음장 같았잖아." },
        { "s": "minami", "e": "smile", "t": "응. 그때 리브가 '너도 떨려? 나도 떨려' 해 줘서 버틴 거야." } ],
        "no": [{ "s": "minami", "e": "think", "t": "일본 무대는 언제 서도 떨려요." }] },
      { "s": "may", "e": "smile", "t": "이번엔 일본어 인사, 제가 해 볼게요. 미나미 언니 수업 1년 들었어요." },
      { "c": [
        { "t": "메이에게 인사를 맡긴다", "fx": { "trust": { "may": 5, "minami": 3 }, "fans": 2000 }, "then": [{ "s": "may", "e": "smile", "t": "(게임 속 대사) 오히사시부리데스! 마타 아에테 우레시이데스!" }, { "s": "minami", "e": "surprise", "t": "완벽해! 내 제자 최고!" }] },
        { "t": "작년처럼 미나미가 인사한다", "fx": { "trust": { "minami": 5 }, "fans": 1800 }, "then": [{ "s": "minami", "e": "smile", "t": "(게임 속 대사) 타다이마! 리센느가 돌아왔어요!" }] } ] }
    ],
    "rewards": { "items": ["KCON JAPAN 2026 출연자 패스 (게임 기념품)"], "fans": 2500 }
  },
  {
    "id": "x26_cu_model", "gameDate": "2026-07-01", "slot": "pm", "category": "ad", "series": "cu",
    "date": "2026-07-01", "dateType": "real", "title": "편의점에서 온 연락",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["ceo", "brand"],
    "source": { "status": "crossChecked", "urls": [{ "url": "https://www.insight.co.kr/news/561070", "label": "인사이트 · 브랜드 모델 발표" }, { "url": "https://news.tf.co.kr/read/economy/2365806.htm", "label": "더팩트 2026-09-15 · 7월 브랜드 전속 모델" }, { "url": "https://www.segye.com/newsView/20260921505204", "label": "세계일보 2026-09-21" }],
      "summary": "2026년 7월 1일 CU가 리센느를 브랜드 모델로 발표(여러 기사). 연락받는 장면은 게임 창작." },
    "bg": "office", "outfit": "casual", "bgm": "bright", "cg": "cu_model",
    "script": [
      { "s": "ceo", "e": "smile", "t": "여러분, 편의점 브랜드 전속 모델 제안이 왔어요." },
      { "s": "woni", "e": "surprise", "t": "편의점이요? 저 하루에 한 번은 가는데…!" },
      { "s": "brand", "e": "normal", "t": "(브랜드 담당자, 게임 인물) 멤버분들 취향을 담은 상품도 같이 만들고 싶어요." },
      { "s": "liv", "e": "surprise", "t": "우리 취향을 상품으로? 너도 상상돼? 나도 벌써 진열대가 보여!" },
      { "s": "may", "e": "think", "t": "취향이면… 다들 좋아하는 빵이 완전 다르잖아요." },
      { "c": [
        { "t": "\"다섯 명 취향 설문부터 해 보자.\"", "fx": { "team": 4, "flag": "cuSurvey" }, "then": [{ "s": "zena", "e": "smile", "t": "설문 문항은 제가 써 볼게요. 시처럼!" }] },
        { "t": "\"일단 다 같이 편의점 가서 고르자.\"", "fx": { "trustAll": 2, "cond": 3 }, "then": [{ "s": "minami", "e": "smile", "t": "현장 조사! 야호~!" }] } ] }
    ],
    "rewards": { "items": ["브랜드 모델 계약서 사본 (게임 소품)"], "flag": "cuModel" }
  },
  {
    "id": "x26_cu_meeting", "gameDate": "2026-07-28", "slot": "pm", "category": "ad", "series": "cu",
    "date": "2026-07", "dateType": "virtual", "title": "다섯 명의 빵 취향",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["brand"],
    "source": { "status": "fictional", "urls": [{ "url": "https://www.hankyung.com/article/202609154377P", "label": "한국경제 2026-09-15 · 멤버 취향 반영 (보도자료)" }],
      "summary": "기사에는 멤버들이 각자 좋아하는 빵을 내달라는 의견을 냈고 상품 개발에 참여했다고 나옴. 회의 장면과 대사는 게임 창작이며 실제 발언이 아님." },
    "bg": "meeting_room", "outfit": "casual", "bgm": "bright",
    "script": [
      { "t": "브랜드 회의실. 화이트보드에 '나의 최애 빵'이라고 적혀 있다." },
      { "s": "woni", "e": "smile", "t": "저는 무조건 옥수수! 옥수수 들어간 건 다 좋아요." },
      { "s": "minami", "e": "smile", "t": "저는 메론빵. 일본에서 어릴 때부터 먹던 맛이에요." },
      { "s": "may", "e": "normal", "t": "시나몬이요. 커피랑 같이 먹으면 완벽해요." },
      { "s": "zena", "e": "think", "t": "저는 딸기잼이랑 크림 들어간 부드러운 빵이요." },
      { "s": "liv", "e": "smile", "t": "초코! 그리고… 호떡! 둘 다! 합치면 안 돼요?" },
      { "s": "brand", "e": "surprise", "t": "(게임 인물) 초코 호떡이요? …오히려 좋은데요." },
      { "c": [
        { "t": "\"다섯 개 다 만들어 주세요.\"", "fx": { "trustAll": 3 }, "then": [{ "all": true, "e": "smile", "t": "\"다섯 개 다!\"" }] },
        { "t": "\"한 명씩 개발실에서 직접 맛을 잡아 봐요.\"", "fx": { "skill": 2, "team": 3, "flag": "cuLab" }, "then": [{ "s": "may", "e": "smile", "t": "개발 일정표, 벌써 그려졌어요." }] } ] }
    ],
    "rewards": { "items": ["'나의 최애 빵' 회의 메모"] }
  },
  {
    "id": "x26_cu_woni", "gameDate": "2026-08-04", "slot": "pm", "category": "ad", "series": "cu",
    "date": "2026-08", "dateType": "virtual", "title": "원이의 옥수수 크림빵",
    "cast": ["woni"], "npcs": ["brand"],
    "source": { "status": "fictional", "urls": [{ "url": "https://www.hankyung.com/article/202609154377P", "label": "한국경제 · 옥수수 쿠키 토핑, 옥수수 커스터드" }],
      "summary": "상품 구성(옥수수 쿠키 토핑·옥수수 커스터드·크림)과 '원이가 옥수수를 좋아해서 기획'은 기사 기준. 개발실 장면은 게임 창작." },
    "bg": "bakery_lab", "outfit": "casual", "bgm": "warm",
    "script": [
      { "t": "베이커리 연구실. 시식용 빵 세 개가 나란히 놓여 있다." },
      { "s": "brand", "e": "normal", "t": "(게임 인물) 옥수수 커스터드 농도를 세 단계로 준비했어요." },
      { "s": "woni", "e": "think", "t": "음… 1번은 순하고, 3번은 옥수수 맛이 진짜 진해요." },
      { "c": [
        { "t": "\"원이가 제일 좋아하는 걸로.\"", "fx": { "trust": { "woni": 5 } }, "then": [{ "s": "woni", "e": "smile", "t": "3번! 옥수수는 진해야 옥수수죠. 우이!" }] },
        { "t": "\"처음 먹는 사람도 좋아할 걸로.\"", "fx": { "fans": 800, "trust": { "woni": 3 } }, "then": [{ "s": "woni", "e": "smile", "t": "그럼 2번에 쿠키 토핑을 더 바삭하게! 맏이의 균형 감각!" }] } ] },
      { "s": "woni", "e": "smile", "t": "이거 나오면 거제 리마인들한테 제일 먼저 자랑해야지." }
    ],
    "rewards": { "items": ["옥수수 크림빵 시식 메모"] }
  },
  {
    "id": "x26_cu_liv", "gameDate": "2026-08-06", "slot": "pm", "category": "ad", "series": "cu",
    "date": "2026-08", "dateType": "virtual", "title": "리브의 초코 호떡",
    "cast": ["liv", "minami"], "npcs": ["brand"],
    "source": { "status": "fictional", "urls": [{ "url": "https://www.hankyung.com/article/202609154377P", "label": "한국경제 · 초코와 꿀호떡의 조합" }],
      "summary": "상품 콘셉트(리브가 좋아하는 초코와 꿀호떡을 조합, 초코 소스를 넣은 호떡)는 기사 기준. 개발 장면은 게임 창작." },
    "bg": "bakery_lab", "outfit": "casual", "bgm": "bright",
    "script": [
      { "s": "liv", "e": "smile", "t": "미나미, 시식 도우미로 와 줘서 고마워! 너도 배고프지? 나도!" },
      { "s": "minami", "e": "surprise", "t": "앗 뜨거! 초코가 안에서 용암처럼 나와!" },
      { "s": "liv", "e": "surprise", "t": "그게 포인트야! 한 입 물면 초코가 쭉!" },
      { "c": [
        { "t": "\"초코를 더 넣자.\"", "fx": { "trust": { "liv": 5 } }, "then": [{ "s": "liv", "e": "smile", "t": "역시 매니저님은 초코 편이야!" }] },
        { "t": "\"꿀 맛도 살려 보자.\"", "fx": { "trust": { "liv": 3, "minami": 2 }, "skill": 1 }, "then": [{ "s": "minami", "e": "smile", "t": "꿀이랑 초코, 06즈처럼 잘 어울려!" }] } ] }
    ],
    "rewards": { "items": ["초코 호떡 시식 메모"] }
  },
  {
    "id": "x26_cu_minami", "gameDate": "2026-08-11", "slot": "pm", "category": "ad", "series": "cu",
    "date": "2026-08", "dateType": "virtual", "title": "미나미의 메론빵",
    "cast": ["minami"], "npcs": ["brand"],
    "source": { "status": "fictional", "urls": [{ "url": "https://www.hankyung.com/article/202609154377P", "label": "한국경제 · 고향에서 즐겨 먹던 메론빵" }],
      "summary": "'미나미가 고향에서 즐겨 먹던 메론빵', 메론 향·쿠키 토핑·버터는 기사 기준. 장면은 게임 창작." },
    "bg": "bakery_lab", "outfit": "casual", "bgm": "warm",
    "script": [
      { "t": "오븐이 열리자 달콤한 버터 냄새가 퍼졌다." },
      { "s": "minami", "e": "think", "t": "…이 냄새. 일본 동네 빵집 앞을 지나갈 때 나던 냄새예요." },
      { "s": "brand", "e": "normal", "t": "(게임 인물) 겉의 쿠키 부분 바삭함을 골라 주세요." },
      { "c": [
        { "t": "\"일본에서 먹던 그 맛 그대로.\"", "fx": { "trust": { "minami": 6 } }, "then": [{ "s": "minami", "e": "sad", "t": "고마워요. 한국 리마인한테 제 고향 맛을 보여 줄 수 있다니." }] },
        { "t": "\"갸루처럼 화려하게, 메론 향 듬뿍!\"", "fx": { "fans": 900, "trust": { "minami": 4 } }, "then": [{ "s": "minami", "e": "smile", "t": "메론빵도 당당하게! 야호~!" }] } ] }
    ],
    "rewards": { "items": ["메론빵 시식 메모"] }
  },
  {
    "id": "x26_cu_may", "gameDate": "2026-08-13", "slot": "am", "category": "ad", "series": "cu",
    "date": "2026-08", "dateType": "virtual", "title": "메이의 시나몬 롤",
    "cast": ["may", "zena"], "npcs": ["brand"],
    "source": { "status": "fictional", "urls": [{ "url": "https://www.hankyung.com/article/202609154377P", "label": "한국경제 · 시나몬 롤, 연유 마무리, 커피와의 궁합" }],
      "summary": "시나몬을 가장 즐긴다는 점에서 기획, 연유 마무리, 편의점 원두커피와의 궁합 고려는 기사 기준. 장면은 게임 창작." },
    "bg": "bakery_lab", "outfit": "casual", "bgm": "warm",
    "script": [
      { "s": "may", "e": "normal", "t": "커피 한 모금, 롤 한 입, 다시 커피. 이 순서로 테스트할게요." },
      { "s": "zena", "e": "smile", "t": "메이야, 니 지금 실험실 박사님 같다." },
      { "s": "may", "e": "think", "t": "연유를 위에 뿌리면 커피 쓴맛이랑 딱 맞아요. 기록해 둘게요." },
      { "c": [
        { "t": "\"메이 계획대로 가자.\"", "fx": { "trust": { "may": 5 }, "skill": 1 }, "then": [{ "s": "may", "e": "smile", "t": "기회는 그립감이 좋다. 레시피도 꽉 잡았어요." }] },
        { "t": "\"제나 의견도 들어 보자.\"", "fx": { "trust": { "may": 3, "zena": 3 } }, "then": [{ "s": "zena", "e": "smile", "t": "시나몬 향이 가을 경주 냄새 같아요. 좋다." }] } ] }
    ],
    "rewards": { "items": ["시나몬 롤 시식 메모"] }
  },
  {
    "id": "x26_cu_zena", "gameDate": "2026-08-18", "slot": "pm", "category": "ad", "series": "cu",
    "date": "2026-08", "dateType": "virtual", "title": "제나의 딸기 샌드",
    "cast": ["zena", "woni"], "npcs": ["brand"],
    "source": { "status": "fictional", "urls": [{ "url": "https://www.hankyung.com/article/202609154377P", "label": "한국경제 · 일본식 딸기 마가린 빵 콘셉트" }],
      "summary": "제나가 즐겨 먹는 일본식 딸기 마가린 빵 콘셉트, 핫도그 번에 딸기잼과 크림은 기사 기준. 장면은 게임 창작." },
    "bg": "bakery_lab", "outfit": "casual", "bgm": "bright",
    "script": [
      { "s": "zena", "e": "smile", "t": "원이 언니, 이거 반 갈라 봐라. 잼이랑 크림이 줄무늬다." },
      { "s": "woni", "e": "surprise", "t": "예쁘다! 막내 빵이라 그런가, 귀엽다." },
      { "s": "zena", "e": "think", "t": "근데 크림이 너무 많으면 딸기 맛이 숨어요. 어떡하지." },
      { "c": [
        { "t": "\"딸기잼을 조금 더 진하게.\"", "fx": { "trust": { "zena": 5 } }, "then": [{ "s": "zena", "e": "smile", "t": "이거다! 제가 먹던 맛!" }] },
        { "t": "\"원이에게 맏이 시식평을 듣자.\"", "fx": { "trust": { "zena": 3, "woni": 3 } }, "then": [{ "s": "woni", "e": "smile", "t": "오이쉬에~! 제나 빵, 합격!" }] } ] }
    ],
    "rewards": { "items": ["딸기 샌드 시식 메모"] }
  },
  {
    "id": "x26_cu_photocard", "gameDate": "2026-08-25", "slot": "pm", "category": "ad", "series": "cu",
    "date": "2026-08", "dateType": "virtual", "title": "투명 포토카드 촬영",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["stylist"],
    "source": { "status": "fictional", "urls": [{ "url": "https://news.tf.co.kr/read/economy/2365806.htm", "label": "더팩트 · 한정판 투명 포토카드 27종 랜덤 동봉" }],
      "summary": "모든 제품에 한정판 투명 포토카드 27종 중 1장 랜덤 동봉은 기사 기준. 촬영 장면은 게임 창작." },
    "bg": "studio", "outfit": "casual", "bgm": "bright",
    "script": [
      { "s": "may", "e": "think", "t": "포토카드가 27종이래요. 우리 다섯 명이면 한 명당… 계산이 복잡해요." },
      { "s": "liv", "e": "smile", "t": "빵 들고 찍는 거지? 빵이랑 볼 맞대고! 너도? 나도!" },
      { "on": ["woni", "liv", "minami", "may", "zena", "stylist"], "s": "stylist", "e": "smile", "t": "옷매무새 다 잡았어요! 이제 포즈만 정하면 돼요. 어떤 컷으로 갈까요?" },
      { "c": [
        { "t": "각자 자기 빵 들고 한 입 컷", "fx": { "fans": 1500 }, "then": [{ "s": "minami", "e": "smile", "t": "메론빵 앙~! 갸루 포즈 추가!" }] },
        { "t": "리트와 메트 둘이 빵 바꿔 들기", "fx": { "trust": { "liv": 3, "may": 3 }, "fans": 1200 }, "then": [{ "s": "may", "e": "smile", "t": "언니 초코 호떡, 제 시나몬 롤. 교환 성공." }] },
        { "t": "맏막즈 원이·제나 투샷", "fx": { "trust": { "woni": 3, "zena": 3 }, "fans": 1200 }, "then": [{ "s": "zena", "e": "smile", "t": "언니 옥수수, 내 딸기. 색깔 조합 예쁘다." }] } ] }
    ],
    "rewards": { "items": ["투명 포토카드 시안 (게임 기념품)"] }
  },
  {
    "id": "x26_cu_release", "gameDate": "2026-09-17", "slot": "am", "category": "ad", "series": "cu",
    "date": "2026-09-17", "dateType": "real", "title": "리센느 빵 출시",
    "cast": ["woni", "liv", "minami", "may", "zena"],
    "source": { "status": "crossChecked", "urls": [{ "url": "https://www.hankyung.com/article/202609154377P", "label": "한국경제 2026-09-15 · 17일부터 순차 출시" }, { "url": "https://www.ggilbo.com/news/articleView.html?idxno=1181865", "label": "금강일보 2026-09-18" }],
      "summary": "2026년 9월 17일부터 '리센느 빵' 5종(원이의 옥수수 크림빵, 리브의 초코 호떡, 미나미의 메론빵, 메이의 시나몬 롤, 제나의 딸기 샌드) 순차 출시(여러 기사). 출시날 아침 장면은 게임 창작." },
    "bg": "convenience_store", "outfit": "casual", "bgm": "bright", "cg": "cu_release",
    "script": [
      { "t": "출시 첫날 아침. 다섯 명이 모자를 깊게 눌러쓰고 동네 편의점 앞에 섰다." },
      { "s": "woni", "e": "surprise", "t": "있다! 진열대에 우리 빵 있어!" },
      { "s": "zena", "e": "smile", "t": "내 딸기 샌드 옆에 메이 시나몬 롤. 막내즈 나란히." },
      { "s": "liv", "e": "sad", "t": "우리 이름이 빵 봉지에 써 있어… 너도 울컥해? 나도…" },
      { "c": [
        { "t": "다섯 개 하나씩 사서 숙소에서 시식회", "fx": { "trustAll": 3, "cond": 4 }, "then": [{ "s": "may", "e": "smile", "t": "공식 시식 순서는 막내부터. 계획에 있어요." }] },
        { "t": "조용히 인증샷만 남기고 돌아가기", "fx": { "fans": 1000 }, "then": [{ "s": "minami", "e": "smile", "t": "브이! 찍었다. 다음은 리마인 인증샷 기다리기!" }] } ] }
    ],
    "rewards": { "items": ["리센느 빵 5종 세트 (실제 상품 기록 · 게임 수집품)"], "flag": "cuBread" }
  },
  {
    "id": "x26_cu_100k", "gameDate": "2026-09-21", "slot": "pm", "category": "ad", "series": "cu",
    "date": "2026-09-21", "dateType": "real", "title": "나흘 만에 10만 개",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["ceo"],
    "source": { "status": "secondarySource", "urls": [{ "url": "https://www.segye.com/newsView/20260921505204", "label": "세계일보 2026-09-21 · 나흘 만에 약 10만 개" }],
      "summary": "출시 나흘 만에 약 10만 개 판매, 원이의 옥수수 크림빵은 24시간이 지나기 전 판매율 99%, 예약 구매 빠른 품절(기사 기준). 소식을 듣는 장면은 게임 창작." },
    "bg": "office", "outfit": "casual", "bgm": "bright",
    "script": [
      { "s": "ceo", "e": "surprise", "t": "나흘 만에 10만 개래요. 원이 빵은 하루도 안 돼서 거의 다 팔렸고요." },
      { "s": "woni", "e": "surprise", "t": "제 빵이요?! 옥수수 파워…!" },
      { "s": "may", "e": "smile", "t": "언니, 연구실에서 고른 그 맛이 맞았어요." },
      { "ifFlag": "cuLab", "yes": [{ "t": "🫧 회상 · 8월 베이커리 연구실, 세 개의 시식 빵 앞에서 고민하던 원이." }, { "s": "woni", "e": "sad", "t": "그때 고민한 거 다 생각나. …이상하게 눈물 나네." }], "no": [] },
      { "s": "liv", "e": "smile", "t": "다음엔 뭐 만들어? 아이스크림? 너도 먹고 싶지? 나도!" },
      { "t": "(아이스크림·도시락 협업은 아직 확인한 자료가 없어 검증 대기 목록에 있어요.)" }
    ],
    "rewards": { "items": ["10만 개 판매 기념 영수증 (게임 기념품)"], "fans": 5000 }
  }
]);
RG_NPCS({
  "brand": { "name": "브랜드 담당자", "role": "편의점 브랜드 협업 담당 (게임 인물)", "color": "#5a9e8f", "icon": "B", "source": "game" }
});
