/* 2026년 11~12월 · 음악방송, 시상식, 연말 무대 (v17.11)
   달력 모드 전용. 날짜·상 이름·장소는 아래 기사로 확인한 것만 적었고, 무대 뒤 장면과 대사는 모두 게임 창작.
   실제 수상 소감, 방송 화면, 음원, 로고는 옮기지 않음. 확인하지 못한 날짜는 null. */
RG_ADD([
  {
    "id": "x26_with_win", "cg": "withwin", "gameDate": "2026-11-10", "slot": "eve", "category": "album", "series": "awards2026",
    "date": "2026-11-10", "dateType": "real", "broadcastDate": "2026-11-10", "filmingDate": null,
    "title": "With, 다시 1위",
    "cast": ["woni", "liv", "minami", "may", "zena"],
    "source": { "status": "crossChecked", "urls": [{ "url": "https://sports.khan.co.kr/en/article/202611110813007", "label": "스포츠경향 2026-11-11 · 더쇼 1위" }, { "url": "https://www.heraldmuse.com/article/10937365", "label": "헤럴드뮤즈 · 음악방송 3관왕" }],
      "summary": "2026년 11월 10일 SBS Life '더쇼'에서 'With'로 컴백 후 첫 1위(기사). 이어서 '쇼챔피언'과 '쇼! 음악중심'에서도 1위를 함(기사, 각각의 날짜는 확인하지 못해 적지 않음). 대기실 장면과 대사는 게임 창작." },
    "bg": "backstage", "outfit": "stage", "bgm": "tense",
    "script": [
      { "t": "화요일 저녁, 음악방송 대기실. 다섯 명이 거울 앞에 나란히 앉았다." },
      { "s": "may", "e": "think", "t": "7월에도 화요일이었어요. 우연이겠지만, 적어 둘게요." },
      { "s": "zena", "e": "normal", "t": "손이 와 이리 차갑노. 두 번째면 덜 떨릴 줄 알았는데." },
      { "s": "liv", "e": "smile", "t": "너도 차가워? 나도. 그럼 다 같이 잡고 있자." },
      { "c": [
        { "t": "\"결과보다 오늘 무대가 먼저야\"", "fx": { "skill": 3, "trustAll": 1 }, "then": [{ "s": "woni", "e": "smile", "t": "네. 첫 소절부터 마지막 포즈까지, 딱 연습한 만큼만 하고 올게요." }] },
        { "t": "\"지난번처럼 울어도 괜찮아\"", "fx": { "trustAll": 2, "team": 2 }, "then": [{ "s": "woni", "e": "surprise", "t": "이번엔 안 웁니다! …휴지는 챙겨 갈게요." }] } ] },
      { "bg": "stage", "t": "무대가 끝나고, 리센느의 이름이 불렸다. 객석에서 커다란 환호가 터졌다." },
      { "s": "minami", "e": "surprise", "t": "우리예요? 진짜 우리예요?!" },
      { "s": "woni", "e": "sad", "t": "안 운다고 했는데… 매니저님, 휴지요." },
      { "all": true, "e": "smile", "t": "\"리마인, 고마워요!\"" }
    ],
    "rewards": { "items": ["두 번째 1위 대기실 번호표 (게임 기념품)"], "flag": "withWin", "fans": 3000 }
  },
  {
    "id": "x26_mma", "cg": "mma", "gameDate": "2026-11-14", "slot": "eve", "category": "content", "series": "awards2026",
    "date": "2026-11-14", "dateType": "real", "actualEventDate": "2026-11-14",
    "title": "세 번 불린 이름, MMA",
    "cast": ["woni", "liv", "minami", "may", "zena"],
    "source": { "status": "secondarySource", "urls": [{ "url": "https://www.heraldmuse.com/article/10937365", "label": "헤럴드뮤즈 · MMA2026 3관왕" }],
      "summary": "2026년 11월 14일 서울 고척스카이돔에서 열린 2026 멜론뮤직어워드에서 글로벌 톱10, 카카오뱅크 모두의 스타, 핫트렌드 세 부문을 받음(기사). 좌석과 무대 뒤 장면은 게임 창작이며 실제 수상 소감이 아님." },
    "bg": "concert", "outfit": "stage", "bgm": "stage",
    "script": [
      { "t": "고척스카이돔. 셀 수 없이 많은 불빛이 천장까지 이어져 있다." },
      { "s": "minami", "e": "surprise", "t": "천장이 하늘 같아요. 여기서 야호 하면 몇 번 돌아올까요?" },
      { "s": "may", "e": "normal", "t": "계산은 나중에 할게요. 지금은 숨 쉬는 게 먼저예요." },
      { "t": "그날 밤 리센느의 이름은 세 번 불렸다. 세 번째에는 다섯 명 모두 일어나는 것도 잊었다." },
      { "s": "liv", "e": "surprise", "t": "잠깐, 또 우리야? 너도 들었어? 나도 들었는데 못 믿겠어!" },
      { "c": [
        { "t": "\"트로피 들고 다 같이 한 장 찍자\"", "fx": { "fans": 2500, "team": 3 }, "then": [{ "t": "트로피 세 개, 사람 다섯 명. 누가 들지 정하다가 결국 다 같이 손을 얹고 사진을 찍었다." }, { "s": "zena", "e": "smile", "t": "무겁네. 이 무게 평생 안 까묵을 거다." }] },
        { "t": "\"제일 먼저 떠오르는 사람한테 전화해\"", "fx": { "trustAll": 3 }, "then": [{ "s": "woni", "e": "sad", "t": "…여보세요? 네, 저예요. 아니, 우는 거 아니고요. 밥은 먹었어요." }] } ] },
      { "s": "woni", "e": "smile", "t": "노래가 오래 살아 있으면 이런 날도 오네요. 내일도 연습 갑시다!" }
    ],
    "rewards": { "items": ["고척에서 주운 은색 꽃가루 (게임 기념품)"], "flag": "mma2026", "fans": 4000 }
  },
  {
    "id": "x26_mama_stage", "gameDate": "2026-11-20", "slot": "eve", "category": "overseas", "series": "awards2026",
    "date": "2026-11-20", "dateType": "real", "actualEventDate": "2026-11-20",
    "title": "오사카의 첫 MAMA",
    "cast": ["woni", "liv", "minami", "may", "zena"],
    "source": { "status": "crossChecked", "urls": [{ "url": "https://www.stardailynews.co.kr/news/articleView.html?idxno=602768", "label": "스타데일리뉴스 2026-11-21 · 베스트 오브 넥스트" }, { "url": "https://kr.acrofan.com/detail.php?number=462420", "label": "아크로팬 · MAMA 수상" }],
      "summary": "2026년 11월 20일 일본 교세라 돔 오사카에서 열린 2026 MAMA AWARDS에서 '베스트 오브 넥스트'를 받고 'With'와 'LOVE ATTACK'을 부름(기사). 대기실과 숙소 장면은 게임 창작." },
    "bg": "backstage", "outfit": "stage", "cg": "mama", "bgm": "tense",
    "script": [
      { "t": "오사카. 돔 무대 뒤 긴 복도를 다섯 명이 나란히 걸었다." },
      { "s": "minami", "e": "sad", "t": "일본에서 이 무대 텔레비전으로 보던 때가 있었어요. 오늘은 제가 복도를 걷고 있네요." },
      { "s": "woni", "e": "smile", "t": "그럼 오늘은 그때의 미나미한테 보여 주자. 제일 잘 보이는 데서." },
      { "c": [
        { "t": "\"미나미, 일본어 인사는 네가 맡아 줘\"", "fx": { "trust": { "minami": 5 }, "fans": 1500 }, "then": [{ "s": "minami", "e": "smile", "t": "네! 한 글자도 안 떨게요. 떨면 갸루 정신으로 버틸게요!" }] },
        { "t": "\"다섯 명이 같이 외워서 인사하자\"", "fx": { "team": 4, "trustAll": 1 }, "then": [{ "s": "zena", "e": "think", "t": "언니, 내 발음 좀 봐도. …와, 미나미 언니 표정 보니까 틀렸네." }] } ] },
      { "bg": "concert", "t": "LOVE ATTACK 전주가 흐르자 돔이 커다란 떼창으로 가득 찼다." },
      { "s": "liv", "e": "surprise", "t": "여기서도 따라 불러 줘! 너도 들려? 나도!" },
      { "s": "may", "e": "smile", "t": "'다음'이 기대되는 팀이래요. 그럼 다음 계획, 오늘 밤에 세워야겠어요." }
    ],
    "rewards": { "items": ["오사카 무대 뒤 출입 목걸이 (게임 기념품)"], "flag": "mamaStage", "fans": 3500 }
  },
  {
    "id": "x26_aaa", "gameDate": "2026-12-05", "slot": "eve", "category": "overseas", "series": "awards2026",
    "date": "2026-12-05", "dateType": "real", "actualEventDate": "2026-12-05",
    "title": "가오슝의 밤, AAA",
    "cast": ["woni", "liv", "minami", "may", "zena"],
    "source": { "status": "secondarySource", "urls": [{ "url": "https://www.pmknews.kr/news/articleView.html?idxno=3678", "label": "포토뮤직코리아 2026-12-06 · AAA 아이코닉 아티스트" }],
      "summary": "2026년 12월 5일 대만 가오슝 내셔널 스타디움에서 열린 AAA 2026에서 'AAA 아이코닉 아티스트'를 받음(기사). 거리와 숙소 장면은 게임 창작." },
    "bg": "overseas_city", "outfit": "casual", "cg": "aaa", "bgm": "trip",
    "script": [
      { "t": "12월인데 저녁 바람이 따뜻하다. 가오슝의 거리를 다섯 명이 천천히 걸었다." },
      { "ifFlag": "taipei2025", "yes": [{ "s": "zena", "e": "smile", "t": "작년에는 타이베이, 올해는 가오슝. 대만은 올 때마다 마음이 편하다." }], "no": [{ "s": "zena", "e": "smile", "t": "겨울에 반팔이라니. 대만 겨울은 우리 고향 봄이네." }] },
      { "s": "may", "e": "smile", "t": "공항 버블티 키트는 이번에도 계획에 있어." },
      { "bg": "concert", "outfit": "stage", "t": "경기장 가득 응원봉이 켜졌다. 상을 받고 내려온 다섯 명은 한동안 말이 없었다." },
      { "s": "woni", "e": "sad", "t": "우리 이름이 이렇게 먼 데서도 불리네요." },
      { "c": [
        { "t": "\"대만 리마인에게 영상 인사 남기자\"", "fx": { "fans": 2500, "trustAll": 1 }, "then": [{ "s": "liv", "e": "smile", "t": "기다려 준 사람 손! 너도? 나도! 우리도 기다렸어!" }] },
        { "t": "\"오늘은 야시장 가서 푹 쉬자\"", "fx": { "cond": 6, "team": 3 }, "then": [{ "s": "minami", "e": "smile", "t": "야시장! 야호~ 야시장! 트로피는 숙소에서 쉬라고 할게요!" }] } ] }
    ],
    "rewards": { "items": ["가오슝 야시장 지도 (게임 기념품)"], "flag": "aaa2026", "fans": 3000 }
  },
  {
    "id": "x26_soldout", "gameDate": "2026-12-14", "slot": "pm", "category": "concert", "series": "awards2026",
    "date": "2026-12-14", "dateType": "real", "publishDate": "2026-12-14", "actualEventDate": null,
    "title": "5분, 전석 매진",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["ceo"],
    "source": { "status": "secondarySource", "urls": [{ "url": "https://enews.imbc.com/News/RetrieveNewsInfo/528047", "label": "iMBC 연예 2026-12-14 · 콘서트 전석 매진, 추가 공연" }],
      "summary": "첫 단독 콘서트 3회차 전석이 5분 만에 매진되고 대전·광주·부산 추가 공연이 정해졌다는 기사(2026년 12월 14일). 추가 공연 날짜는 아직 공개되지 않아 적지 않음. 사무실 장면은 게임 창작." },
    "bg": "office", "outfit": "casual", "cg": "soldout", "bgm": "bright",
    "script": [
      { "s": "ceo", "e": "smile", "t": "좌석표 봤어요? 사흘 치가 5분 만에 다 나갔어요." },
      { "s": "may", "e": "surprise", "t": "5분이면… 라면 하나 끓이는 시간이에요." },
      { "s": "woni", "e": "sad", "t": "고맙고, 또 미안하네요. 처음부터 와 주던 분들도 자리 잡으셨을까요?" },
      { "s": "ceo", "e": "normal", "t": "그래서 더 가기로 했어요. 대전, 광주, 부산. 날짜는 정해지면 바로 알려 줄게요." },
      { "s": "zena", "e": "smile", "t": "부산이면 집에서 한달음이다! 고향 친구들 다 불러야지." },
      { "c": [
        { "t": "\"못 온 리마인을 위한 라이브도 준비하자\"", "fx": { "fans": 2500, "trust": { "liv": 3 } }, "then": [{ "s": "liv", "e": "smile", "t": "좋아요! 자리는 못 늘려도 마음은 늘릴 수 있잖아요. 너도? 나도!" }] },
        { "t": "\"기다린 만큼 좋은 무대로 갚자\"", "fx": { "skill": 4, "team": 2 }, "then": [{ "s": "minami", "e": "smile", "t": "네! 오늘부터 체력 훈련, 두 배로 할게요!" }] } ] }
    ],
    "rewards": { "items": ["빈칸 없는 좌석표 (게임 기념품)"], "flag": "soldOut", "fans": 2000 }
  },
  {
    "id": "x26_gayo", "cg": "gayo", "gameDate": "2026-12-24", "slot": "eve", "category": "content", "series": "awards2026",
    "date": "2026-12-24", "dateType": "real", "broadcastDate": "2026-12-24", "actualEventDate": "2026-12-24",
    "title": "크리스마스이브의 네 무대",
    "cast": ["woni", "liv", "minami", "may", "zena"],
    "source": { "status": "secondarySource", "urls": [{ "url": "https://www.newsen.com/news_view.php?uid=202612251340290410", "label": "뉴스엔 2026-12-25 · SBS 가요대전" }],
      "summary": "2026년 12월 24일 일산 킨텍스에서 열린 2026 SBS 가요대전에서 'LOVE ATTACK', 'With', 미나미의 특별 커버 무대, 다섯 명의 선배 가수 커버 무대를 함(기사). 대기실 장면은 게임 창작이며 실제 음원은 쓰지 않음." },
    "bg": "backstage", "outfit": "stage", "bgm": "tense",
    "script": [
      { "t": "크리스마스이브. 대기실 옷걸이에 의상이 네 벌씩 걸려 있다." },
      { "s": "may", "e": "normal", "t": "갈아입는 시간은 가장 짧은 게 2분이에요. 순서표는 거울에 붙여 뒀어요." },
      { "s": "zena", "e": "surprise", "t": "2분이면 단추도 다 못 잠근다. 언니, 내 좀 도와도!" },
      { "s": "minami", "e": "normal", "t": "저는 중간에 혼자 다른 분들이랑 서는 무대도 있어요. …동선, 꿈에서도 외웠어요." },
      { "c": [
        { "t": "옆에서 단추와 이어폰을 챙겨 준다", "fx": { "cond": 4, "trustAll": 2 }, "then": [{ "t": "옷을 갈아입는 동안 여섯 명의 손이 쉬지 않고 움직였다. 1분 50초." }, { "s": "may", "e": "smile", "t": "10초 남았어요. 신기록이에요." }] },
        { "t": "\"미나미, 평소처럼 당당하게\"", "fx": { "trust": { "minami": 5 }, "skill": 2 }, "then": [{ "s": "minami", "e": "smile", "t": "네! 당당함은 갸루의 기본이니까요!" }] } ] },
      { "bg": "concert", "t": "통통 튀는 무대가 끝나자 조명이 낮아지고, 처음 보는 표정의 다섯 명이 나타났다. 객석에서 함성이 길게 이어졌다." },
      { "s": "woni", "e": "smile", "t": "메리 크리스마스! 선물은 오늘 무대예요!" }
    ],
    "rewards": { "items": ["거울에 붙인 의상 순서표 (게임 기념품)"], "flag": "gayo2026", "fans": 2500 }
  },
  {
    "id": "x26_mbc_ent", "gameDate": "2026-12-29", "slot": "eve", "category": "variety", "series": "awards2026",
    "date": "2026-12-29", "dateType": "real", "broadcastDate": "2026-12-29", "actualEventDate": "2026-12-29",
    "title": "예능에서도 신인상",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["seonmin", "youngwoo"],
    "source": { "status": "crossChecked", "urls": [{ "url": "https://www.starnewskorea.com/star/2026/12/30/2026123007021910241", "label": "스타뉴스 2026-12-30 · 2관왕" }, { "url": "https://enews.imbc.com/News/RetrieveNewsInfo/529891", "label": "iMBC 연예 · 여자 신인상" }],
      "summary": "2026년 12월 29일 MBC 방송연예대상에서 리센느가 여자 신인상을, 원이가 이선민·유영우와 함께 베스트 커플상(운전연수 삼촌들과의 호흡)을 받음. 미나미는 진행을 맡음(기사). 대기실 장면과 모든 대사는 게임 창작이며 실제 소감이 아님." },
    "bg": "backstage", "outfit": "casual", "cg": "mbcent", "bgm": "fun",
    "script": [
      { "t": "연말 시상식 대기실. 미나미는 진행 대본을 품에 안고 벽을 보며 중얼거리고 있다." },
      { "on": ["minami", "liv", "may"], "s": "minami", "e": "think", "t": "'다음 수상자는'에서 숨 쉬고, 웃고, 카메라 보고…" },
      { "s": "liv", "e": "smile", "t": "미나미, 숨부터 쉬어! 진행자가 쓰러지면 상은 누가 줘?" },
      { "on": ["woni", "seonmin", "youngwoo"], "s": "seonmin", "e": "smile", "t": "(게임 속 대사) 원이야, 오늘은 운전 안 하고 걸어왔냐?" },
      { "s": "woni", "e": "smile", "t": "주차할 자신이 없어서요! …농담이에요. 삼촌들, 오늘 저 떨려요." },
      { "s": "youngwoo", "e": "smile", "t": "(게임 속 대사) 떨릴 땐 기본부터. 안전벨트 매고, 사이드미러 보고." },
      { "on": ["woni", "liv", "minami", "may", "zena"], "t": "신인상에 리센느의 이름이 불렸다. 그리고 얼마 뒤, 원이와 두 삼촌의 이름도 나란히 불렸다." },
      { "s": "zena", "e": "surprise", "t": "언니랑 삼촌들이 커플상이라꼬? 셋인데 커플이면 계산이 우예 되노!" },
      { "s": "may", "e": "smile", "t": "호흡이 잘 맞으면 세 명도 한 팀이에요. 기록해 둘게요." },
      { "c": [
        { "t": "\"무대에서도 예능에서도, 너희답게 했어\"", "fx": { "trustAll": 3 }, "then": [{ "s": "woni", "e": "sad", "t": "차 안에서 떠들던 게 상이 될 줄은 몰랐어요. 운전도 계속 열심히 할게요." }] },
        { "t": "\"미나미 진행도 만점이었어\"", "fx": { "trust": { "minami": 5 }, "team": 2 }, "then": [{ "s": "minami", "e": "sad", "t": "우리 이름 나왔을 때 대본 글자가 안 보였어요. 눈물 때문에요. 그래도 안 틀렸어요!" }] } ] }
    ],
    "rewards": { "items": ["미나미의 진행 연습 대본 (게임 기념품)"], "flag": "entAward", "fans": 3000 }
  },
  {
    "id": "x26_lastnight", "gameDate": "2026-12-31", "slot": "night", "category": "content", "series": "awards2026",
    "date": "2026-12-31", "dateType": "real", "broadcastDate": "2026-12-31", "filmingDate": null,
    "title": "2026년 마지막 무대",
    "cast": ["woni", "liv", "minami", "may", "zena"],
    "source": { "status": "secondarySource", "urls": [{ "url": "https://www.bntnews.co.kr/article/view/bnt202701010063", "label": "bnt뉴스 2027-01-01 · MBC 가요대제전" }],
      "summary": "2026년 12월 31일 MBC 가요대제전에서 데뷔곡 'UhUh'와 '백화요란(Inside Out)' 무대, 멤버별 커버 무대를 함(기사). 무대 뒤 장면과 새해 인사는 게임 창작." },
    "bg": "backstage", "outfit": "stage", "cg": "lastnight", "bgm": "memory",
    "script": [
      { "t": "올해의 마지막 밤. 오늘의 첫 곡은 데뷔곡 UhUh다." },
      { "s": "zena", "e": "sad", "t": "이 노래로 처음 무대 섰을 때, 나 마이크를 두 손으로 꽉 잡고 있었다." },
      { "s": "liv", "e": "smile", "t": "너도? 나도! 오늘은 한 손으로 잡자. 한 손은 흔들어야 하니까." },
      { "ifFlag": "entAward", "yes": [{ "s": "minami", "e": "smile", "t": "그저께는 진행, 오늘은 노래! 올해는 끝까지 바쁘다!" }], "no": [] },
      { "bg": "concert", "t": "무대가 끝나고, 새해를 세는 숫자가 커다란 화면에 떠올랐다." },
      { "all": true, "e": "surprise", "t": "\"셋, 둘, 하나…!\"" },
      { "c": [
        { "t": "\"올해 제일 좋았던 장면 하나씩 말해 보자\"", "fx": { "trustAll": 3 }, "then": [{ "s": "may", "e": "smile", "t": "하나만 고르면 나머지가 서운해해요. 전부로 할게요." }] },
        { "t": "\"새해 첫 연습은 내일 오후부터\"", "fx": { "team": 3, "cond": 4 }, "then": [{ "s": "woni", "e": "smile", "t": "오전은 떡국이라는 뜻이죠? 접수했습니다!" }] } ] },
      { "s": "woni", "e": "smile", "t": "매니저님, 새해 복 많이 받으세요. 2월에 첫 콘서트, 같이 가요." }
    ],
    "rewards": { "items": ["마지막 무대의 금색 리본 (게임 기념품)"], "flag": "year2026", "fans": 2000 }
  }
]);
