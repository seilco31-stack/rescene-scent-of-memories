/* 2026년 12월 · 연말 활동 5건 (v17.1)
   달력 모드 전용. 날짜와 사실은 아래 출처로 확인한 것만 적었고, 장면·대사는 모두 게임 창작.
   - 공개·방송일과 촬영일은 따로 관리. 확인 못 한 날짜는 null.
   - 상품 출시일은 발표된 "예정일". 실제 출시 여부는 확인 전.
   - 실제 광고·방송 화면, 음원, 로고는 쓰지 않음. */
RG_ADD([
  {
    "id": "x26_mama", "gameDate": "2026-12-14", "slot": "eve", "category": "content", "series": "winter2026",
    "date": "2026-12-14", "dateType": "real", "publishDate": "2026-12-14", "filmingDate": null, "actualEventDate": "2026-11-20",
    "title": "MY FIRST MAMA 본편 공개",
    "cast": ["woni", "liv", "minami", "may", "zena"],
    "source": { "status": "verified", "urls": [{ "url": "https://www.mnetplus.world/contents/ko/shows/6b0fcc369a142df79dbb33fc/videos", "label": "Mnet Plus · MY FIRST MAMA 영상 목록 (본편 1-1, 1-2 · 2026-12-14)" }],
      "summary": "Mnet Plus 'MY FIRST MAMA' 리센느 본편 1-1, 1-2가 2026년 12월 14일 공개(공식 영상 목록 기준). 실제 시상식은 2026년 11월 20일 오사카에서 열림(기사). 촬영일은 확인하지 못해 비워 둠. 숙소에서 함께 보는 장면과 대사는 게임 창작이며, 본편 내용을 옮긴 것이 아님." },
    "bg": "dorm", "outfit": "casual", "bgm": "warm",
    "script": [
      { "t": "저녁 6시. 숙소 거실에 담요 다섯 장이 깔렸다. 오늘은 우리가 나온 본편이 올라오는 날." },
      { "s": "may", "e": "smile", "t": "공개 3분 전이에요. 간식은 왼쪽, 휴지는 오른쪽. 준비 끝났어요." },
      { "s": "zena", "e": "surprise", "t": "휴지는 와 챙기노. 누가 운다꼬…" },
      { "s": "liv", "e": "sad", "t": "나. 나 울 것 같아. 너도 그렇지? 나도…" },
      { "s": "minami", "e": "smile", "t": "시작했다! 와, 우리 진짜 나온다. 화면 속 나, 안녕~" },
      { "c": [
        { "t": "\"다 같이 끝까지 보고 한마디씩 하자\"", "fx": { "trustAll": 2, "team": 3 }, "then": [{ "s": "woni", "e": "smile", "t": "한마디만 할게. 처음이라는 건 한 번뿐이니까, 오늘 이 기분 꼭 기억하자." }] },
        { "t": "\"리마인 반응도 같이 보자\"", "fx": { "fans": 1200, "trustAll": 1 }, "then": [{ "s": "minami", "e": "surprise", "t": "벌써 봤다는 글이 올라와! 리마인 빠르다, 진짜 빠르다!" }] } ] },
      { "s": "woni", "e": "smile", "t": "어떤 내용인지는 여기서 말 안 할게요. 직접 봐 주는 게 제일 좋으니까." },
      { "t": "(본편 내용은 게임에 옮기지 않았어요. 공개일만 기록합니다.)" }
    ],
    "rewards": { "items": ["첫 MAMA 시청 담요 (게임 기념품)"], "flag": "firstMama" }
  },
  {
    "id": "x26_qlip", "gameDate": "2026-12-17", "slot": "pm", "category": "ad", "series": "winter2026",
    "date": "2026-12-17", "dateType": "real", "publishDate": "2026-12-17", "filmingDate": null, "broadcastDate": null,
    "title": "립 케어 광고 캠페인 발표",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["ceo"],
    "source": { "status": "verified", "urls": [{ "url": "https://dong-wha.co.kr/mediaCenter/dnews/list.asp", "label": "동화약품 공식 뉴스 2026-12-17 · 큐립, 리센느와 첫 광고 캠페인" }],
      "summary": "2026년 12월 17일 동화약품이 '큐립'의 리센느 광고 캠페인 전개를 발표(회사 공식 뉴스 목록 기준). 이 날짜는 발표일이며 촬영일·광고 영상 공개일은 확인하지 못해 비워 둠. 소식을 듣는 장면은 게임 창작이고, 실제 광고 영상·이미지는 쓰지 않음." },
    "bg": "office", "outfit": "casual", "bgm": "bright",
    "script": [
      { "s": "ceo", "e": "smile", "t": "발표 났어요. 립 케어 캠페인, 오늘부터 공식입니다." },
      { "s": "zena", "e": "surprise", "t": "겨울에 입술 트는 거, 제 전문 분야 아닙니까. 딱 맞는 일이 왔네요." },
      { "s": "may", "e": "smile", "t": "언니들, 겨울 무대 전에 립 관리 순서 정리해 둘게요. 표로요." },
      { "s": "liv", "e": "smile", "t": "표까지? 너도 메이 표 좋아하지? 나도!" },
      { "c": [
        { "t": "\"겨울 활동 컨디션부터 챙기자\"", "fx": { "cond": 5, "trustAll": 1 }, "then": [{ "s": "woni", "e": "smile", "t": "맞아요. 목이랑 입술은 겨울에 제일 먼저 챙겨야 해요." }] },
        { "t": "\"믿고 맡겨 주신 만큼 잘해 보자\"", "fx": { "team": 4 }, "then": [{ "s": "minami", "e": "smile", "t": "네! 맡겨 주신 마음, 무대로도 보답할게요!" }] } ] },
      { "t": "(발표일만 기록했어요. 촬영일과 광고 공개일은 확인되면 채웁니다.)" }
    ],
    "rewards": { "items": ["겨울 립 케어 체크표 (게임 기념품)"], "flag": "lipCare" }
  },
  {
    "id": "x26_minami_farewell", "gameDate": "2026-12-19", "slot": "eve", "category": "variety", "series": "winter2026",
    "date": "2026-12-19", "dateType": "real", "broadcastDate": "2026-12-19", "publishDate": "2026-12-19", "filmingDate": null,
    "title": "미나미의 〈날 위한 이별〉",
    "cast": ["minami", "woni", "liv", "may", "zena"],
    "source": { "status": "verified", "urls": [{ "url": "https://www.topstarnews.net/news/articleView.html?idxno=16305503", "label": "최고인기스타상 수상" }, 
        { "url": "https://m.imbc.com/VOD/VodView?broadcastID=1004711101389100004&progCode=1004711100000100000&type=Clip", "label": "iMBC · 놀면 뭐하니? 클립 '미나미 〈날 위한 이별〉' (2026-12-19)" },
        { "url": "https://enews.imbc.com/News/ViewAmp/528628", "label": "iMBC 연예 2026-12-19 · '95 서울가요제 특집 2부" }],
      "summary": "2026년 12월 19일 MBC '놀면 뭐하니?' '95 서울가요제 특집 2부에서 미나미가 김혜림의 '날 위한 이별'을 부르고 최고인기스타상을 받음(iMBC 공식 페이지·기사). 촬영일은 확인하지 못함. 숙소에서 방송을 보는 장면은 게임 창작이며 실제 음원은 쓰지 않음." },
    "bg": "dorm", "outfit": "casual", "bgm": "warm",
    "script": [
      { "t": "토요일 저녁. 텔레비전 앞에 네 명이 먼저 앉고, 미나미는 소파 뒤에 숨었다." },
      { "s": "minami", "e": "sad", "t": "내 무대를 내가 보는 건… 아직도 너무 부끄러워요." },
      { "s": "woni", "e": "smile", "t": "이리 와. 혼자 선 무대잖아. 우리가 제일 앞줄에서 봐야지." },
      { "s": "zena", "e": "surprise", "t": "쉿, 나온다 나온다! 다들 조용!" },
      { "t": "화면 속 미나미가 마이크를 잡았다. 거실이 조용해졌다." },
      { "s": "liv", "e": "sad", "t": "한국어 가사인데 한 글자도 안 흘리네… 얼마나 연습한 거야." },
      { "c": [
        { "t": "\"연습한 시간이 다 보였어\"", "fx": { "trust": { "minami": 4 }, "team": 2 }, "then": [{ "s": "minami", "e": "smile", "t": "매니저님이 그렇게 말해 주시면… 연습실에서 혼자 부르던 밤이 다 괜찮아져요." }] },
        { "t": "\"다음엔 다섯이서 같이 부르자\"", "fx": { "trustAll": 2 }, "then": [{ "s": "may", "e": "smile", "t": "화음 파트 나눠 볼게요. 미나미 언니가 메인이에요." }] } ] },
      { "s": "minami", "e": "smile", "t": "결과보다, 이 노래를 끝까지 부른 게 제일 기뻐요." },
      { "t": "화면에 '최고인기스타상'이라는 글자가 떴다. 미나미보다 네 명이 먼저 소리를 질렀다." }
    ],
    "rewards": { "items": ["미나미의 가사 연습 노트 (게임 기념품)"], "flag": "minamiSolo" }
  },
  {
    "id": "x26_cu_yearend", "gameDate": "2026-12-20", "slot": "am", "category": "ad", "series": "cu",
    "date": "2026-12-20", "dateType": "real", "publishDate": "2026-12-20", "filmingDate": null,
    "plannedReleaseDates": { "hoppang": "2026-12-23", "samgak": "2026-12-29", "snack": "2027-01-21" },
    "title": "연말 협업 발표, 호빵이 온다",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["brand"],
    "source": { "status": "crossChecked", "urls": [{ "url": "https://www.mt.co.kr/living/2026/12/20/2026122009580729595", "label": "머니투데이 2026-12-20 · 데뷔 1000일 기념 간편식 14종" }],
      "summary": "2026년 12월 20일 발표: 리센느 협업 먹거리 14종과 띠부씰 190종(여러 기사). 호빵 3종 12월 23일, 삼각김밥 6종 12월 29일, 스낵 5종 2027년 1월 21일부터는 발표된 '예정일'이며 실제 출시는 아직 확인 전. 진열을 돕는 장면과 호빵 이름·미니게임은 게임 창작이고, 실제 상품·띠부씰 디자인과 다름." },
    "bg": "convenience_store", "outfit": "casual", "bgm": "bright",
    "script": [
      { "s": "brand", "e": "smile", "t": "오늘 발표했습니다. 이번엔 호빵, 삼각김밥, 스낵까지 열네 가지예요." },
      { "s": "woni", "e": "surprise", "t": "열네 가지요?! 빵 다섯 개로 시작했는데…" },
      { "ifFlag": "cuBread", "yes": [{ "t": "🫧 회상 · 9월 아침, 모자를 눌러쓰고 진열대 앞에 섰던 다섯 명." }, { "s": "liv", "e": "sad", "t": "그날 빵 봉지에서 우리 이름 처음 봤잖아. 벌써 겨울이야." }], "no": [] },
      { "s": "brand", "e": "normal", "t": "호빵이 제일 먼저 나갈 예정이에요. 진열 연습용 모형이 있는데, 한번 놓아 보실래요?" },
      { "s": "zena", "e": "smile", "t": "진열은 과학입니더. 매니저님, 같이 해 보입시더." },
      { "ext": "hoppang" },
      { "s": "may", "e": "smile", "t": "출시 예정일은 달력에 적어 뒀어요. 호빵, 삼각김밥, 스낵 순서예요." },
      { "t": "(출시일은 발표된 예정일이에요. 실제 출시가 확인되면 기록을 고칩니다.)" }
    ],
    "rewards": { "items": ["호빵 진열 연습 모형 (게임 기념품)"], "flag": "cuYearend" }
  },
  {
    "id": "x26_1000days", "gameDate": "2026-12-20", "slot": "night", "category": "story", "series": "winter2026",
    "date": "2026-12-20", "dateType": "real", "filmingDate": null, "publishDate": null,
    "title": "데뷔 1,000일째 밤",
    "cast": ["woni", "liv", "minami", "may", "zena"],
    "source": { "status": "secondarySource", "urls": [{ "url": "https://www.mt.co.kr/living/2026/12/20/2026122009580729595", "label": "머니투데이 2026-12-20 · '데뷔 1000일 기념' 언급" }],
      "summary": "데뷔일 2024년 3월 26일을 1일째로 세면 2026년 12월 20일이 1,000일째(날짜 계산). 같은 날 기사에도 '데뷔 1000일 기념'이라는 표현이 나옴. 이날 밤의 대화는 모두 게임 창작이며 실제 발언이 아님." },
    "bg": "night", "outfit": "casual", "bgm": "night",
    "script": [
      { "t": "밤. 숙소 옥상. 다섯 명이 캔 음료 하나씩 들고 난간에 기대섰다." },
      { "s": "may", "e": "smile", "t": "세어 봤어요. 2024년 3월 26일이 첫날이면, 오늘이 딱 천 번째 날이에요." },
      { "s": "zena", "e": "surprise", "t": "천 일… 경주에서 올라온 날은 엊그제 같은데." },
      { "ifFlag": "firstMama", "yes": [{ "s": "liv", "e": "smile", "t": "며칠 전엔 담요 덮고 우리 본편 봤잖아. 천 일 동안 이런 날이 차곡차곡 쌓였네." }], "no": [] },
      { "ifFlag": "minamiSolo", "yes": [{ "s": "minami", "e": "smile", "t": "어제 혼자 선 무대도, 다섯 명이 있어서 설 수 있었어요." }], "no": [{ "s": "minami", "e": "smile", "t": "혼자 한국에 왔던 날의 나한테 말해 주고 싶어요. 천 일 뒤에도 같이 있다고." }] },
      { "c": [
        { "t": "\"천 일 동안 고마웠어. 다음 천 일도 같이 가자\"", "fx": { "trustAll": 3, "team": 5 }, "then": [{ "s": "woni", "e": "sad", "t": "매니저님이 그렇게 말하면… 리더가 먼저 울면 안 되는데." }] },
        { "t": "\"1,001일째인 내일도 평소처럼 연습이다\"", "fx": { "team": 3, "cond": 3 }, "then": [{ "s": "woni", "e": "smile", "t": "그게 우리답네요. 천 일을 만든 건 결국 평소 같은 하루들이니까." }] } ] },
      { "on": ["woni", "liv", "minami", "may", "zena"], "all": true, "e": "smile", "t": "\"다섯 개의 향기, 천 번째 밤. 내일도 리센느!\"" }
    ],
    "rewards": { "items": ["1,000일 기념 캔 뚜껑 다섯 개 (게임 기념품)"], "flag": "days1000", "fans": 1000 }
  }
]);
