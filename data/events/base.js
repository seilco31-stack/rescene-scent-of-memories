/* 시즌·챕터 구성과 NPC 목록 (JSON 형식)
   역사 모드는 실제 날짜 순서를 따르므로, 요청 목록의 일부 소재는 실제 날짜에 맞는 시즌으로 옮겼어요.
   v17.11: 챕터를 모두 실제 날짜순으로 다시 배열. no = 화면에 보이는 번호(진행 순서), key = 처음 만들 때의 번호.
   저장 데이터는 key 를 기준으로 하므로 key 와 이벤트 id 는 바꾸지 말 것. */
RG_NPCS({
  "seonmin":  { "name": "이선민 삼촌", "role": "개그맨 · '나의 연수 아저씨' 출연", "color": "#5f8fb8", "icon": "선", "source": "fan" },
  "youngwoo": { "name": "유영우 삼촌", "role": "개그맨 · '나의 연수 아저씨' 출연", "color": "#7aa36a", "icon": "영", "source": "fan" },
  "dj":       { "name": "라디오 DJ", "role": "라디오 진행자 (실제 프로그램 이름은 이벤트 정보에 기록)", "color": "#c27a4a", "icon": "🎙", "source": "game" },
  "trainer":  { "name": "트레이너 선생님", "role": "보컬·댄스 트레이너 (게임 인물)", "color": "#8a7bb8", "icon": "T", "source": "game" },
  "pd":       { "name": "예능 PD", "role": "자체 예능·외부 예능 PD (게임 인물)", "color": "#4f7f86", "icon": "P", "source": "game" },
  "stylist":  { "name": "스타일리스트", "role": "의상·헤어 담당 (게임 인물)", "color": "#c46a8f", "icon": "S", "source": "game" },
  "fan":      { "name": "리마인", "role": "팬 대표 (게임 인물)", "color": "#e0839b", "icon": "♥", "source": "game" }
});
RG_SEASONS([
  { "no": 1, "title": "데뷔 전", "chapters": [
    { "no": 1, "key": 1, "title": "첫 출근, 첫 연습생", "sub": "2022년 · 미나미", "era": "trainee", "events": ["s1_minami"] },
    { "no": 2, "key": 2, "title": "거제와 경주에서 온 아이들", "sub": "2022.12 원이 · 2023.05 제나", "era": "trainee", "events": ["s1_woni_zena"], "free": 1, "places": ["practice", "dorm"] },
    { "no": 3, "key": 3, "title": "다섯 번째 문", "sub": "2023.06 리브 · 2023.07 메이", "era": "trainee", "events": ["s1_liv_may"] },
    { "no": 4, "key": 4, "title": "월말평가 준비", "sub": "연습생의 하루하루", "era": "trainee", "events": ["s1_monthly", "s1_monthly_sched"], "free": 2, "places": ["practice", "night", "dorm"] },
    { "no": 5, "key": 5, "title": "데뷔조 결성", "sub": "리센느라는 이름", "era": "trainee", "events": ["s1_evaluation"], "memory": "trainee" } ] },
  { "no": 2, "title": "데뷔", "chapters": [
    { "no": 6, "key": 6, "title": "YoYo 선공개", "sub": "2024.02.29", "era": "uhuh", "events": ["s2_yoyo"] },
    { "no": 7, "key": 7, "title": "UhUh 데뷔 쇼케이스", "sub": "2024.03.26 · Re:Scene", "era": "uhuh", "events": ["s2_showcase"], "release": "Re:Scene · UhUh" },
    { "no": 8, "key": 8, "title": "신인의 하루", "sub": "음악방송과 팬사인회", "era": "uhuh", "events": ["s2_debut_week"], "free": 2, "memory": "uhuh" },
    { "no": 9, "key": 9, "title": "LOVE ATTACK", "sub": "2024.08.27 · SCENEDROME", "era": "loveattack", "events": ["s2_loveattack"], "release": "SCENEDROME · LOVE ATTACK" },
    { "no": 10, "key": 10, "title": "우리끼리 예능", "sub": "첫 자체 콘텐츠 촬영", "era": "loveattack", "events": ["s2_selfvariety"], "free": 2, "memory": "loveattack" } ] },
  { "no": 3, "title": "새로운 색", "chapters": [
    { "no": 11, "key": 13, "title": "온에어", "sub": "2025.01.11 · 원이·리브·메이의 라디오", "era": "loveattack", "events": ["s3_radio"] },
    { "no": 12, "key": 11, "title": "Glow Up", "sub": "2025.02.05", "era": "glowup", "events": ["s3_glowup"], "release": "Glow Up" },
    { "no": 13, "key": 14, "title": "Dearest · Deja Vu", "sub": "2025.07.02", "era": "dejavu", "events": ["s3_dejavu"], "release": "Dearest · Deja Vu" },
    { "no": 14, "key": 15, "title": "PROJECT 326", "sub": "2025.08.09 · 팬콘서트", "era": "dejavu", "events": ["s3_project326"], "free": 1 } ] },
  { "no": 4, "title": "핸들을 잡다", "chapters": [
    { "no": 15, "key": 18, "title": "나의 연수 아저씨", "sub": "2025.08.15 · 삼촌들과 운전 연수", "era": "dejavu", "events": ["s4_driving1"] },
    { "no": 16, "key": 16, "title": "lip bomb", "sub": "2025.11 · Heart Drop", "era": "lipbomb", "events": ["s4_lipbomb"], "release": "lip bomb" },
    { "no": 17, "key": 17, "title": "배성재의 텐", "sub": "2025.12.05 · 원이의 라디오", "era": "lipbomb", "events": ["s4_ten"] },
    { "no": 18, "key": 21, "title": "원이의 레드레이", "sub": "2025.12.12 · 삼촌들과 고른 첫 차", "era": "lipbomb", "events": ["s5_redray"] },
    { "no": 19, "key": 22, "title": "거제까지 장거리 운전", "sub": "2026.01.02 · 종이 지도와 삼촌들", "era": "lipbomb", "events": ["s5_longdrive"] },
    { "no": 20, "key": 20, "title": "안원잘부, 시작", "sub": "2026.02.04 · 안녕하세요원이입니다잘부탁드립니다", "era": "lipbomb", "events": ["s4_anwon_start", "s4_bear"], "memory": "lipbomb" } ] },
  { "no": 5, "title": "달려 나가다", "chapters": [
    { "no": 21, "key": 12, "title": "마피아 게임의 밤", "sub": "2026.03.15 · 다섯 명의 라이브", "era": "lipbomb", "events": ["s3_mafia"], "free": 2 },
    { "no": 22, "key": 23, "title": "갸루 마인드", "sub": "2026.03.20 · 미나미의 갸루 특강", "era": "lipbomb", "events": ["s5_gyaru"], "free": 1 },
    { "no": 23, "key": 19, "title": "우이! 안전운전 미션", "sub": "2026.03.27 · 다섯 명과 한강까지", "era": "lipbomb", "events": ["s4_driving2"], "free": 2 },
    { "no": 24, "key": 24, "title": "Runaway", "sub": "2026.04.08", "era": "runaway", "events": ["s5_runaway"], "release": "Runaway" },
    { "no": 25, "key": 25, "title": "거제의 딸", "sub": "2026.05.22 · 거제 홍보대사", "era": "runaway", "events": ["s5_geoje"], "memory": "runaway" } ] },
  { "no": 6, "title": "다시 피어난 노래", "chapters": [
    { "no": 26, "key": 26, "title": "사투리 특집", "sub": "2026.05.29 · 성수동의 경상도 연합", "era": "runaway", "events": ["s6_dialect"], "free": 2 },
    { "no": 27, "key": 27, "title": "LOVE ATTACK 역주행", "sub": "2026.05~07 · 다시 차트로", "era": "runaway", "events": ["s6_reverse"] },
    { "no": 28, "key": 28, "title": "메이즈 러너", "sub": "2026.06.05 · 3.26km 공약", "era": "runaway", "events": ["s6_mazerunner"] },
    { "no": 29, "key": 29, "title": "리트와 메트", "sub": "2026.06.12 · 저희도 리센느입니다", "era": "runaway", "events": ["s6_litmet"], "picks": [{ "label": "6월 스케줄", "options": ["show", "cf", "live", "rest"] }] },
    { "no": 30, "key": 30, "title": "고향의 이름으로", "sub": "2026.06~07 · 수원·경주·고양 홍보대사", "era": "runaway", "events": ["s6_ambassador", "s6_silla"] } ] },
  { "no": 7, "title": "향기로 기억될 1위", "chapters": [
    { "no": 31, "key": 33, "title": "운전연수 졸업식", "sub": "2026.07.03 · 깜짝 졸업식", "era": "runaway", "events": ["s7_graduation"] },
    { "no": 32, "key": 31, "title": "Pretty Girl", "sub": "2026.07.08", "era": "prettygirl", "events": ["s7_pretty"], "release": "Pretty Girl" },
    { "no": 33, "key": 32, "title": "첫 1위", "sub": "2026.07.14", "era": "prettygirl", "events": ["s7_firstwin"], "memory": "prettygirl" },
    { "no": 34, "key": 34, "title": "바쁜 여름", "sub": "광고 · 라디오 · 명예시민", "era": "prettygirl", "events": ["s7_busy"], "picks": [{ "label": "여름 스케줄", "options": ["cf", "show", "sign", "rest"] }], "free": 1 },
    { "no": 35, "key": 35, "title": "PULSE", "sub": "2026.11.03 · With", "era": "pulse", "events": ["s7_pulse"], "release": "PULSE · With", "memory": "pulse" } ] },
  { "no": 8, "title": "NOTES", "chapters": [
    { "no": 36, "key": 36, "title": "첫 단독 콘서트 발표", "sub": "2026.11.11 발표 · 공연 2027.02 예정", "era": "pulse", "events": ["s8_announce"] },
    { "no": 37, "key": 37, "title": "세트리스트 회의", "sub": "✏️ 게임 창작", "era": "pulse", "events": ["s8_setlist"], "free": 2 },
    { "no": 38, "key": 38, "title": "리허설", "sub": "🔮 가상 미래", "era": "pulse", "events": ["s8_rehearsal"], "picks": [{ "label": "콘서트 준비", "options": ["practice", "rest", "meal", "live"] }] },
    { "no": 39, "key": 39, "title": "콘서트 당일", "sub": "🔮 가상 미래", "era": "pulse", "events": ["s8_concert"] },
    { "no": 40, "key": 40, "title": "SCENT OF MEMORIES", "sub": "🔮 가상 미래 · 엔딩", "era": "pulse", "events": ["s8_epilogue"] } ] }
]);
