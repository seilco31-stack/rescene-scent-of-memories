# RESCENE : SCENT OF MEMORIES v17 — Claude 업데이트 인계

기준: 2026-12-22 한국 시간. 이 문서는 검토용이며 아래 항목은 아직 게임에 반영했다고 가정하지 않는다. 기존 공개 저장소의 v17을 기준으로 삼고 이전 ZIP이나 데모로 덮어쓰지 않는다.

## 1. 확인된 자료와 반영 우선순위

| 우선순위 | 항목 | 확인된 사실 | 기존 게임에서 할 일 |
|---|---|---|---|
| 1 | CU 연말 협업 | [CU 공식 쇼츠](https://www.youtube.com/watch?v=SdjOHC0WJ6c)가 12월 18일 공개됐다. [12월 20일 발표 보도](https://www.yna.co.kr/view/AKR20261220013600030) 기준 신규 먹거리 14종과 띠부씰 디자인 190종이 발표됐다. 호빵 3종 12/23, 삼각김밥 6종 12/29, 스낵 5종 2027/1/21은 발표된 **예정일**이다. | `data/events/x-2026-cu.js`에서 기존 `series: "cu"`를 우선 확인. 기획 ID `EVT_20261218_CU_COLLAB`과 같은 후보가 있으면 출처와 사실만 갱신하고 중복 생성하지 않는다. 기존 빵·도시락 시리즈는 유지한다. |
| 2 | 미나미 〈날 위한 이별〉 | [iMBC 영상 페이지](https://m.imbc.com/VOD/VodView?broadcastID=1004711101389100004&progCode=1004711100000100000&type=Clip)와 [MBC 공식 영상](https://www.youtube.com/watch?v=fHrDDVz7dJE)으로 12월 19일 공개된 무대를 확인했다. [멜론 트랙](https://www.melon.com/song/detail.htm?songId=604375371)은 별도 음원 출처다. | 기존 미나미 서울가요제 후보가 있다면 공식 영상으로 검증 상태만 올린다. 없으면 임시 키 `RESCENE_20261219_MBC_MINAMI_FAREWELL`를 검토한다. 촬영일과 수상 결과는 이 자료로 확정하지 않는다. 실음원은 넣지 않는다. |
| 3 | MY FIRST MAMA | Mnet Plus가 리센느 본편을 12월 14일 공개했다. [공식 VOD 목록](https://www.mnetplus.world/contents/ko/shows/6b0fcc369a142df79dbb33fc/videos)과 [본편 1-1](https://mnetplus.world/media/en/videos/6b1f488c92dfe5f3d7456363), [본편 1-2](https://www.mnetplus.world/media/ko/videos/6b1f4c5d92dfe5f3d7456366)를 기준으로 삼는다. | `RESCENE_20261214_MY_FIRST_MAMA`는 기획 ID다. 본편 공개일과 실제 무대·촬영일을 분리한다. 짧은 회상 에피소드를 별도 선택형으로 검토하되 대사·세부 장면은 창작 표시. 미확인 에필로그와 이미지 후보는 구현으로 집계하지 않는다. |
| 4 | 큐립 캠페인 | [동화약품 공식 뉴스](https://dong-wha.co.kr/mediaCenter/dnews/list.asp)에서 12월 17일 리센느 광고 캠페인 발표를 확인했다. | 기존 큐립 후보가 있으면 출처를 보강한다. 발표를 촬영일이나 광고 영상 공개일로 쓰지 않는다. 출처 링크만 남기고 광고 영상·이미지는 복제하지 않는다. |
| 5 | 데뷔 1,000일 | [데뷔 싱글 Re:Scene](https://www.melon.com/album/detail.htm?albumId=11450232)은 2024-03-26 발매. 이를 1일째로 계산하면 2026-12-20이 1,000일째다. | 기존 1,000일 기획이 있으면 추억 앨범에 연결하는 방향만 검토. 실제 가수 음원·목소리 대신 오리지널 오르골이나 피아노가 어울린다. 이 브랜치에 오디오 파일은 없다. |

### 선택형 창작 아이디어
CU 후속편으로 편의점 진열대에서 세 가지 호빵의 배치를 고르는 짧은 장면을 붙일 수 있다. 기존 편의점 배경을 우선 사용하고, 선택 결과는 게임용 앨범 스티커 1장처럼 작게 준다. 실제 광고 장면, 멤버 발언, 재고, 구매 조건을 재현한 것으로 표현하지 않는다. 190종 전체를 수집 조건으로 걸지 않는다.

## 2. Claude 적용 지시

1. 이 문서와 현재 `main`의 [README](https://github.com/seilco31-stack/rescene-scent-of-memories/blob/main/README.md), [이벤트 매니페스트](https://github.com/seilco31-stack/rescene-scent-of-memories/blob/main/data/events/manifest.js), [기존 CU 이벤트](https://github.com/seilco31-stack/rescene-scent-of-memories/blob/main/data/events/x-2026-cu.js), [타임라인](https://github.com/seilco31-stack/rescene-scent-of-memories/blob/main/data/events/timeline.js)을 먼저 비교한다. 최근 게임 코드를 기준으로 같은 소재·이벤트 ID·선행 조건을 찾아, 추가/갱신/보류를 먼저 구분한다.
2. 실제로 구현할 때는 별도 작업 브랜치를 사용한다. 기존 `RG_ADD`/매니페스트 형식에 맞추고, 새 이벤트 파일을 만들 때만 목록을 수정한다. 기존 이벤트 ID, 해금 플래그, 브라우저 localStorage 저장 키, 기존 캐릭터·배경 경로는 유지한다. 이를 기획 ID로 일괄 치환하지 않는다.
3. 공개·방송일, 촬영일, 상품 예정일, 게임 날짜를 분리한다. 예정일이 지난 항목은 실제 출시 근거를 다시 확인한다. 기획안의 창작 대사, 에셋 파일명, 미확인 출연·성과 등을 실제 보도로 승격하지 않는다.
4. 에셋은 기존 `art/`에서 재사용 가능한 파일을 확인한다. 파일 실물이 없는 항목은 검증된 기존 대체 이미지 또는 명시적 미제작 상태로 남긴다. 광고 이미지, 방송 화면, 실제 음원 및 외부 원본은 가져오지 않는다.
5. 적용 후 검수: 새 게임으로 `index.html` 실행 → 기존 저장 불러오기 → 달력·기존 CU 이벤트 및 선택지 → 변경 이벤트가 1회만 표시되는지 확인 → 모바일 폭에서 텍스트와 버튼 확인. 없는 이미지 경로, 콘솔 오류, 미확인 검수는 결과에 적는다. 실제 적용 내용을 변경 파일과 함께 보고하고, 별도 지시 없이 `main`에 병합하거나 배포하지 않는다.

이 문서만 검토용으로 공유한다. 게임 코드·이미지·음원·저장 데이터 변경은 별도 작업이다.
