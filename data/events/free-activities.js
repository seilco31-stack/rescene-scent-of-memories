/* 자율 활동 목록. from/to = 열리는 기간, slots = 고를 수 있는 시간대, flags = 필요한 플래그
   fx = 활동 효과, trust = 함께한 멤버 신뢰 상승, group = '다 같이' 선택 가능
   자율 활동 장면은 모두 게임 창작이에요. */
RG_ACTS({
  "dorm":     { "name": "숙소 수다", "icon": "🛋", "bg": "dorm", "outfit": "pajama", "slots": ["eve", "night"], "fx": { "cond": 3 }, "trust": 3, "group": true, "desc": "컨디션 +3 · 신뢰 +3", "after": "별것 아닌 이야기로 한참 웃었다." },
  "practice": { "name": "연습실", "icon": "💃", "bg": "practice", "outfit": "practice", "slots": ["am", "pm", "eve"], "fx": { "skill": 3, "cond": -4 }, "trust": 2, "group": true, "desc": "실력 +3 · 컨디션 -4", "after": "거울 앞에서 같은 구간을 몇 번이고 맞췄다." },
  "night":    { "name": "밤 연습실", "icon": "🌙", "bg": "practice_night", "outfit": "practice", "slots": ["night"], "fx": { "skill": 4, "cond": -6 }, "trust": 3, "desc": "실력 +4 · 컨디션 -6", "after": "불 꺼진 복도에 발소리만 울렸다." },
  "cafe":     { "name": "카페", "icon": "☕", "bg": "cafe", "slots": ["pm", "eve"], "fx": { "cond": 4 }, "trust": 2, "desc": "컨디션 +4", "after": "따뜻한 잔을 사이에 두고 이야기가 길어졌다." },
  "conv":     { "name": "편의점", "icon": "🏪", "bg": "convenience_store", "slots": ["am", "pm", "eve", "night"], "fx": { "cond": 2 }, "trust": 2, "desc": "컨디션 +2", "after": "봉지 하나 가득 간식을 사서 돌아왔다." },
  "meal":     { "name": "외식", "icon": "🍲", "bg": "restaurant", "slots": ["eve"], "fx": { "cond": 6 }, "trust": 3, "group": true, "desc": "컨디션 +6 · 신뢰 +3", "after": "배부르게 먹고 천천히 걸어서 돌아왔다." },
  "karaoke":  { "name": "노래방", "icon": "🎤", "bg": "karaoke", "slots": ["eve", "night"], "fx": { "cond": 3, "skill": 1 }, "trust": 3, "group": true, "desc": "컨디션 +3 · 실력 +1", "after": "목이 쉴 때까지 불렀다." },
  "walk":     { "name": "산책", "icon": "🌳", "bg": "park", "slots": ["am", "pm"], "fx": { "cond": 5 }, "trust": 2, "desc": "컨디션 +5", "after": "바람이 좋았다." },
  "exercise": { "name": "운동", "icon": "🏃", "bg": "park", "outfit": "practice", "slots": ["am"], "fx": { "cond": 2, "skill": 1 }, "trust": 2, "desc": "체력 관리", "after": "숨이 찼지만 개운했다." },
  "baking":   { "name": "베이킹", "icon": "🧁", "bg": "dorm", "slots": ["pm", "eve"], "fx": { "cond": 3 }, "trust": 3, "desc": "컨디션 +3 · 신뢰 +3", "after": "부엌에 달콤한 냄새가 오래 남았다." },
  "game":     { "name": "게임", "icon": "🎮", "bg": "dorm", "outfit": "pajama", "slots": ["eve", "night"], "fx": { "cond": 3 }, "trust": 2, "group": true, "desc": "컨디션 +3", "after": "한 판만 하자던 게 다섯 판이 됐다." },
  "photo":    { "name": "사진 찍기", "icon": "📷", "bg": "park", "slots": ["am", "pm"], "fx": { "fans": 300 }, "trust": 2, "desc": "팬 +300", "after": "휴대폰 앨범에 사진이 한가득 늘었다." },
  "music":    { "name": "음악 감상", "icon": "🎧", "bg": "dorm", "slots": ["eve", "night"], "fx": { "cond": 3, "skill": 1 }, "trust": 2, "desc": "컨디션 +3 · 실력 +1", "after": "좋아하는 노래를 돌아가며 틀었다." },
  "reading":  { "name": "독서", "icon": "📚", "bg": "dorm", "slots": ["am", "night"], "fx": { "cond": 3 }, "trust": 2, "desc": "컨디션 +3", "after": "책장 넘기는 소리만 조용히 들렸다." },
  "vlive":    { "name": "개인 라이브", "icon": "📱", "bg": "dorm", "from": "2024-03-26", "slots": ["eve", "night"], "fx": { "fans": 900, "cond": -2 }, "trust": 3, "desc": "팬 +900 · 컨디션 -2", "after": "라이브가 끝나고도 댓글을 한참 읽었다." },
  "drive":    { "name": "드라이브", "icon": "🚗", "bg": "car", "from": "2026-01-10", "flags": ["driving1"], "lead": "woni", "slots": ["am", "pm"], "fx": { "cond": 4 }, "trust": 3, "desc": "컨디션 +4 · 운전 연습", "after": "안전운전으로 동네를 한 바퀴 돌았다." }
});
