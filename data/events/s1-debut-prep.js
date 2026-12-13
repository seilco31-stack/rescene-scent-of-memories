/* 시즌 1 · 데뷔 전
   이벤트 항목 설명
   id 고유 ID · date 실제 공개일/가상 날짜 · dateType real|virtual|future · title 제목
   cast 출연 멤버 · npcs NPC · source.status verified|fan|pending|fiction|future
   source.urls [{url, t(타임스탬프), label}] · source.summary 실제 사건 요약 (확인된 것만)
   script 게임용 창작 대사 (q:"real" 이 붙은 줄만 실제 발언) · legacy 기존 대본 재사용 범위
   bg 배경 · outfit 의상 · bgm 분위기 · sfx 효과음 · requires 선행 조건 · next 다음 이벤트 · rewards 보상 */
RG_ADD([
  {
    "id": "s1_minami", "date": "2022", "dateType": "real", "title": "첫 출근, 첫 연습생",
    "cast": ["minami"], "npcs": ["ceo"],
    "source": { "status": "fan", "urls": [{ "url": "https://www.namu.moe/w/RESCENE/여담", "label": "합류 순서 (나무위키 미러, 이즘 인터뷰 인용)" }],
      "summary": "미나미와 원이가 2022년에 먼저 연습생이 되었고, 미나미가 더 먼저였다는 팬 자료 정리. 정확한 달은 미확인." },
    "legacy": { "scene": "prologue", "from": 1, "to": "2022년 12월" },
    "bg": "office", "outfit": "trainee", "bgm": "warm",
    "next": ["s1_woni_zena"], "rewards": { "items": ["연습생 출입증"] }
  },
  {
    "id": "s1_woni_zena", "date": "2022-12 / 2023-05", "dateType": "real", "title": "거제와 경주에서 온 아이들",
    "cast": ["minami", "woni", "zena"],
    "source": { "status": "fan", "urls": [{ "url": "https://www.namu.moe/w/RESCENE/여담", "label": "원이 2022.12, 제나 2023.05 합류" }],
      "summary": "원이 2022년 12월, 제나 2023년 5월 합류 (2024년 10월 인터뷰 인용, 팬 자료)." },
    "legacy": { "scene": "prologue", "from": "2022년 12월", "to": "2023년 6월 말" },
    "requires": { "events": ["s1_minami"] }, "next": ["s1_liv_may"], "rewards": { "items": ["경상도 동지 배지"] }
  },
  {
    "id": "s1_liv_may", "date": "2023-06 / 2023-07", "dateType": "real", "title": "다섯 번째 문",
    "cast": ["minami", "woni", "zena", "liv", "may"],
    "source": { "status": "fan", "urls": [{ "url": "https://www.namu.moe/w/RESCENE/여담", "label": "리브 2023.06 말, 메이 2023.07 합류" }],
      "summary": "리브 2023년 6월 말, 메이 2023년 7월 합류 (팬 자료)." },
    "legacy": { "scene": "prologue", "from": "2023년 6월 말" },
    "next": ["s1_monthly"], "rewards": { "items": ["다섯 명 첫 단체 사진"] }
  },
  {
    "id": "s1_monthly", "date": "2023", "dateType": "virtual", "title": "월말평가 준비",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["ceo", "trainer"],
    "source": { "status": "fiction", "urls": [], "summary": "" },
    "script": [
      { "bg": "practice", "on": ["trainer", "woni", "may"], "t": "트레이너 선생님이 평가 곡 목록을 칠판에 붙였다." },
      { "s": "trainer", "e": "normal", "t": "이번 달은 팀 안무 하나, 개인 보컬 하나. 다섯 명 합이 제일 중요해요." },
      { "s": "may", "e": "think", "t": "선생님, 동선은 제가 표로 정리해 와도 될까요?" },
      { "s": "woni", "e": "smile", "t": "역시 메이. 그럼 나는 다 같이 밥 먹는 시간을 정리할게." },
      { "c": [
        { "t": "\"메이 표 기준으로 동선부터 맞추자.\"", "fx": { "skill": 4, "trust": { "may": 4 } }, "then": [{ "s": "may", "e": "smile", "t": "기회는 그립감이 좋다. 꽉 잡고 맞춰 볼게요." }] },
        { "t": "\"밥 먹고 하자. 배고프면 안무도 안 외워져.\"", "fx": { "cond": 6, "trust": { "woni": 3, "liv": 2 } }, "then": [{ "s": "woni", "e": "smile", "t": "역시 매니저님! 오늘 메뉴는 제가 정할게요." }] } ] }
    ],
    "legacyAfter": true,
    "next": ["s1_evaluation"]
  },
  {
    "id": "s1_evaluation", "date": "2023~2024", "dateType": "virtual", "title": "데뷔조 결성",
    "cast": ["woni", "liv", "minami", "may", "zena"], "npcs": ["ceo"],
    "source": { "status": "fiction", "urls": [], "summary": "월말평가와 리더 선정 과정은 게임 창작. 원이가 리더라는 점은 팬 자료 기준." },
    "legacy": { "scene": "evaluation" },
    "next": ["s2_yoyo"], "rewards": { "items": ["데뷔조 확정 통지서"], "flag": "debutTeam" }
  }
]);
/* 월말평가 준비는 창작 장면 뒤에 기존 스케줄 2주(legacy trainee)를 이어 붙여요 */
RG_ADD([{ "id": "s1_monthly_sched", "date": "2023", "dateType": "virtual", "title": "월말평가 2주 스케줄", "source": { "status": "fiction" }, "legacy": { "scene": "trainee" } }]);
