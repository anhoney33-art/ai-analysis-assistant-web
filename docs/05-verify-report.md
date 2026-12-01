# 검증 보고서 — Figma 시안 ↔ 웹 구현

- 검증일: 2026-12-01
- 요청 기록: [04-verify-prompt.md](04-verify-prompt.md)
- 대상: Figma `안지민` 4개 프레임 ↔ `app/` (React + Vite, dev 서버 http://localhost:5173)
- 판정: **Pass / Fail / Warning / Not tested / N/A**. 직접 측정·조작하지 않은 항목은 Pass로 기록하지 않음.

## 0. 방법

| 구분 | 방법 |
|---|---|
| 원본 | Figma MCP `get_screenshot` 1440×1024 PNG 4장 → `docs/verify/figma/` |
| 구현 | Edge headless 1440×1024 캡처 → `docs/verify/web/` |
| 픽셀 비교 | 자체 PNG diff(채널차 > 40 = 불일치) → `docs/verify/diff/` (빨간색 = 불일치) |
| 확대 비교 | 같은 영역을 좌(Figma)·우(Web)로 잘라 확대 → `docs/verify/crops/` |
| 수치 비교 | 브라우저(1440×1024)에서 DOM `getBoundingClientRect` + `getComputedStyle` 실측 ↔ Figma 메타데이터 좌표·변수값 |
| 허용 오차 | 위치·크기 ±2px, 텍스트 폭 ±4px (글꼴 렌더러 차이) |
| 반응형 | 320×640 / 375×812 / 768×1024 / 1024×768 / 1440×1024 / 1920×1080 에서 가로 넘침·화면 밖 요소·overflow 잘림 자동 검사 + 스크린샷 |
| 동작 | 실제 클릭·키 입력(마우스/키보드) 및 JS로 상태 확인, URL 직접 입력, 뒤로/앞으로 |

## 1. 요약

| 등급 | 개수 |
|---|---|
| Pass | 100 (그중 11건은 최초 Fail → 수정 후 Pass(§6), 4건은 승인 후 적용 → 재검증 Pass(§10)) |
| Fail (미해결) | 0 |
| Warning | 5 (W-05~W-09, §7) |
| Not tested | 11 (§8) |
| N/A | 3 (§8) |

픽셀 불일치율(1440×1024, 승인 사항 적용 후 최종): 홈 1.01% · 검색 0.27% · 검색 0건 0.87% · 채팅 1.07%.
불일치 대부분은 텍스트 가장자리 안티앨리어싱과 1~2px 서브픽셀 위치 차이. 남은 구조적 차이는 W-05(선 그래프 점 위치)뿐.

---

## 2. Figma 원본 ↔ 브라우저 스크린샷

| ID | 화면 | 최초 불일치율 | 최종 | 판정 | 근거 |
|---|---|---|---|---|---|
| V-01 | 홈 | 0.52% | 1.05% | Pass | `diff/home.png`: 텍스트 외곽선만 표시됨. 세로 중앙정렬 보정으로 콘텐츠 전체가 +1.5px 이동해 비율이 늘었으나 허용 오차 이내. 구조 차이는 전송 버튼 상태(W-01)뿐 |
| V-02 | 검색 | 1.06% | 0.27% | Pass | 버튼 폭(F-02)·세로 위치(F-01) 수정 후 감소 |
| V-03 | 검색 0건 | 1.16% | 0.87% | Pass | 최초 캡처는 캡처 스크립트 한글 인코딩 문제(앱 결함 아님)로 재캡처 |
| V-04 | 채팅 | 1.14% | 1.11% | Pass | 선 그래프 점 위치 차(W-05)를 빼면 텍스트 외곽선 수준 |
| V-05 | 아이콘 형태 | — | — | Pass | `crops/sidebar-logo`, `home-heading-cards`, `home-composer`, `search-bar-keywords`, `chat-actions`: 모든 아이콘 모양 동일 |

---

## 3. 위치 · 크기 · 간격 (1440×1024 실측, 단위 px, 편차 = 실측 − Figma)

### 홈 (light/AImain 3:487)
| ID | 요소 | Figma (x,y,w,h) | 실측 | 판정 |
|---|---|---|---|---|
| P-01 | Sidebar | 0,0,76,1024 | 0,0,76,1024 | Pass |
| P-02 | Logo | 21,25,34,34 | 20.5,25,34,34 | Pass |
| P-03 | Nav 3개 (28px) | x24, y74/117/160 | x23.5, y74/117/160 | Pass |
| P-04 | H1 "안녕하세요," / "이승연님" / 2행 | 380,245 / 519,245 / 380,273 | 380,246.5 / 518.3,246.5 / 380,274.5 | Pass (≤1.5) |
| P-05 | Subtext (Figma frame y301, 텍스트 +16) | 380,317 | 380,317 | Pass |
| P-06 | Prompt Card ×4 | x380/572/764/956, y385, 180×112, gap 12 | 동일, y386.5 | Pass |
| P-07 | 카드 내부 아이콘 | 하단·좌측 16 (패딩15+stroke1) | 16 | Pass |
| P-08 | 추천 질문 새로고침 | 380,515,135×28 | 380,516.5,134.4×28 | Pass (수정 후) |
| P-09 | Composer | 380,577,756×158 | 380,578.5,756×158 | Pass |
| P-10 | Composer 내부 여백 (범위선택·전송 버튼) | 우·상·하 20, 좌 25 | 20 / 20 / 25 | Pass (F-08 수정 후) |
| P-11 | Disclaimer | 661,790,196×18 | 660.2,791.5,195.5×18 | Pass |
| P-12 | Engine Status / Toggle | 1265,25,95×18 / 1368,20,60×28 | 1265.2,25,94.8×18 / 1368,20,60×28 | Pass |

### 검색 (light/Search 9:413)
| ID | 요소 | Figma | 실측(수정 후) | 판정 |
|---|---|---|---|---|
| P-13 | Title | 380,282 | 380,281.5 | Pass (수정 전 −2.5 Fail) |
| P-14 | Search Bar | 380,392,756×54 | 380,391.5,756×54 | Pass |
| P-15 | Category / Filter / 검색 버튼 | 425,403,132 / 993,403,90 / 1093,403,32 | 425,402.5,131.4 / 994,402.5,89 / 1093,402.5,32 | Pass (수정 전 폭 +1.4 및 위치 −2.5) |
| P-16 | 인기 키워드 칩 6개 | x 380/469/558/636/737/815 | 380/468.8/557.7/635.4/735.4/813.1 | Pass (수정 전 누적 +8.1 Fail) |
| P-17 | 전체 보기 | 1068,552,68×28 | 1068.3,551.5,67.7×28 | Pass |
| P-18 | Graph Card ×4 | x380/571.5/763/954.5, y590, 181.5×112 | 동일, y589.5 | Pass |
| P-19 | Disclaimer | 661,757 | 660.2,756.5 | Pass |

### 검색 0건 (light/Search-NoResult 9:586)
| ID | 요소 | Figma | 실측 | 판정 |
|---|---|---|---|---|
| P-20 | Title / Search Bar | 380,239 / 380,349 | 380,238 / 380,348 | Pass |
| P-21 | 결과 수 "검색 결과 0건" | 380,428,65 | 380,427,64.6 | Pass |
| P-22 | Empty State | 380,456,756×209 | 380,455,756×209 | Pass |
| P-23 | Empty 아이콘 / 제목 / 설명 | 742,482 / 640,529,236 / 649.5,560,217 | 742,481 / 640.2,528,235.5 / 650,559,215.9 | Pass |
| P-24 | 필터 초기화 | 708,611,100×28 | 708.1,610,99.8×28 | Pass |
| P-25 | "이런 키워드로 검색해 보세요" / 칩 행 | 380,690,133 / y718 | 380,689,132.1 / y717 | Pass |
| P-26 | 최근 그래프 숨김 | 없음 | 없음 | Pass |

### 채팅 (light/Chat-CreditReport 12:462)
| ID | 요소 | Figma | 실측 | 판정 |
|---|---|---|---|---|
| P-27 | 사용자 말풍선 | 854,75,282×43 | 854.5,75,281.5×43 | Pass |
| P-28 | AI 이름 / 메타 / 진행 단계 | 380,138 / 465,138 / 397,166 | 380,138 / 464.9,138 / 397,166 | Pass |
| P-29 | 답변 / 제안 라벨 | 380,194,756 / 380,225 | 동일 | Pass |
| P-30 | Chart Card ×4 | (380,253)(763,253)(380,497)(763,497) 373×234 | 동일 | Pass |
| P-31 | 카드 제목 / 차트 영역 / 버튼 | 396,269 / 396,323,341×110 / 396,443,172 | 396,269 / 396,323,341×110 / 396,443,171 | Pass |
| P-32 | 막대 트랙 x / 막대 높이 | 14·71·128·185·242·299, 높이 43·49·53·60·70·57 | 동일 | Pass |
| P-33 | 최대값 "2,630" | 중심 651.75, y323 | 651.75, y322 | Pass (수정 전 −2) |
| P-34 | 선 그래프 점 | y 71.9·62.2·51.6·39.7·25.8·14.5 | 75.4·65.1·53.9·41.3·26.5·14.5 | **Warning** (W-05) |
| P-35 | 누적 "12,480" | 1058.4,319 | 1057.5,319 | Pass |
| P-36 | 파이 / 범례 | 416,572,100 / 546,579,107×102 | 416,572,100 / 546,579,106.3×102 | Pass |
| P-37 | 가로 막대 트랙 / 채움 폭 | 829,578,241 / 241·197·160·132 | 동일 | Pass |
| P-38 | 액션 버튼 2개 | 380,741,113 / 503,741,124 | 380,741,112.2 / 502.2,741,123.3 | Pass |
| P-39 | Composer / Disclaimer | 380,803 / 661,981 | 380,803 / 660.2,981 | Pass |

---

## 4. 폰트 · 컬러 · 이미지 · 컴포넌트

| ID | 항목 | 기대 | 실측 | 판정 |
|---|---|---|---|---|
| T-01 | Asta Sans 로드 | 400/500/700 한글 | `document.fonts.check` true (400, 700) | Pass |
| T-02 | Heading/H1 | 28/700/lh 28 | 28px/700/28px | Pass |
| T-03 | Body/Medium | 14/400/21/−0.28 | 일치 (부제·0/1000·카테고리 라벨) | Pass |
| T-04 | Body/Small | 13/400 | 일치 (칩·버튼 라벨) | Pass |
| T-05 | Label/Small | 12/500/18 | 일치 (카드·Disclaimer·라벨) | Pass |
| T-06 | 그라데이션 텍스트 (제목·이름) | heading / highlight 그라데이션 | `crops/home-heading-cards` 육안 일치 | Pass |
| C-01 | 배경·표면 | #f4f6f9 / #ffffff / #f1f4f8 / #1a1a1a | 일치 | Pass |
| C-02 | 보더 | #dae3ef / #eaeaea | 일치 | Pass |
| C-03 | 텍스트 | #1c1c1c / #6a6e72 / #a2a4a7 / #7042db | 일치 (말풍선·라벨·Disclaimer·AI 이름·최대값) | Pass |
| C-04 | 브랜드·성공 | #5b3fe8 (전송·검색 버튼), #2e7d51 (엔진 상태 점) | 일치 | Pass |
| C-05 | 검색바 보더 | Figma 기본 상태 #5b3fe8 | 포커스 시에만 #5b3fe8, 평소 #dae3ef | **Warning** (W-02) |
| C-06 | 다크 모드 색 | Figma 정의 없음 | 임시값 | N/A |
| I-01 | 에셋 로컬화 | Figma 임시 URL 0건 | `app/src`에서 `figma.com` 0건 (grep) | Pass |
| I-02 | 아이콘 배치·모양 | Figma 슬롯 | crops 육안 일치 (사이드바·카드·Composer·검색바·채팅 액션) | Pass |
| I-03 | 토글 SVG / 로고 | 60×28 / 34px | 일치 | Pass |
| I-04 | 차트 | 데이터 기반 렌더 | 막대·가로막대 수치 정확히 일치, 파이 일치, 선 그래프 W-05 | Pass |
| K-01 | Button 4종 크기 | 32/28, 좌우 패딩 10 | 칩·버튼 폭 일치 (F-02 수정 후) | Pass |
| K-02 | Button Disabled (Main) | neutral-primary 배경 | 빈 입력 시 #f4f6f9 | Pass |
| K-03 | Button Disabled (Alternative/Outlined/Ghost) | Figma variant | 페이지에서 사용 안 함, 화면 대조 안 함 | Not tested |
| K-04 | Select 열기/선택 | Menu/List 표시, 선택 항목 강조 | 옵션 3개, 선택 표시(*), 라벨 변경 | Pass |
| K-05 | Menu/List 시각 대조 | Figma 3:738 | 열린 상태 스크린샷만 확인, 수치 대조 안 함 | Not tested |
| K-06 | Select Disabled / PromptCard Disabled / Composer Disabled / Toggle Disabled | Figma variant | 페이지에서 사용 안 함 | Not tested |
| K-07 | EngineStatus Disconnected | Figma variant | UI에서 바꿀 방법 없음 | Not tested |
| K-08 | 사이드바 활성 표시 | 홈 프레임: 활성 항목 없음 / 검색·채팅: 해당 항목 활성 | 홈에서 "가이드" 활성 | **Warning** (W-03) |

---

## 5. 반응형 · 잘림 · 링크 · 입력 · 상태

### 5-1. 반응형·잘림
| ID | 뷰포트 | 결과 | 판정 |
|---|---|---|---|
| R-01 | 1920×1080 | 가로 넘침 0, 콘텐츠 756 중앙(편차 0) | Pass |
| R-02 | 1440×1024 | §3 | Pass |
| R-03 | 1024×768 | 홈 문서 높이 768 (스크롤 없음), 채팅 대화 영역 443px 스크롤, Disclaimer 743 | Pass |
| R-04 | 768×1024 (태블릿) | 3개 화면 넘침 0, 잘림 0, 시스템 컨트롤과 콘텐츠 겹침 없음, 카드 2열·차트 1열 | Pass |
| R-05 | 375×812 (모바일) | 넘침 0, 잘림 0, 상단 바와 컨트롤 겹침 없음 | Pass (F-04·F-05·F-06 수정 후) |
| R-06 | 320×640 | 넘침 0, 잘림 0 | Pass (F-09 수정 후) |
| R-07 | 320px 검색 입력 폭 | 카테고리·입력이 한 줄에 있어 입력창 약 80px | **Warning** (W-08) |
| R-08 | 실기기·iOS Safari·터치 | — | Not tested (Chromium 에뮬레이션만) |

### 5-2. 링크·라우팅
| ID | 테스트 | 결과 | 판정 |
|---|---|---|---|
| L-01 | 사이드바 가이드/채팅 목록/검색 클릭 | `/`, `/chat`, `/search` 이동, aria-current 정확 | Pass (F-07 수정 후) |
| L-02 | 로고 클릭 | `/` 이동 | Pass |
| L-03 | URL 직접 입력 `/search?q=설비&cat=safety` | 입력·카테고리 복원, 0건 | Pass |
| L-04 | URL 직접 입력 `/search?q=가동률&period=30d` | 기간 "최근 30일", 2건 | Pass |
| L-05 | 없는 경로 `/does-not-exist` | `/`로 이동 | Pass |
| L-06 | `/search?q=` (빈 값) | 기본 화면 (최근 그래프 표시) | Pass |
| L-07 | 검색 뒤로/앞으로 | URL·결과·입력창 동기화 | Pass (F-03 수정 후) |
| L-08 | 홈 카드 → 채팅 → 뒤로 → 앞으로 | 질문 중복 전송 없음 | Pass |
| L-09 | 위 흐름에서 대화 유지 | 앞으로 가면 진행하던 대화가 사라지고 기본 대화가 표시됨 | **Warning** (W-04) |
| L-10 | 전체 보기 | `?q=그래프`, 7건 | Pass |

### 5-3. 입력
| ID | 테스트 | 결과 | 판정 |
|---|---|---|---|
| N-01 | 빈 값 / 공백만 입력 | 전송 비활성 (공백 3자는 카운터 3/1000) | Pass |
| N-02 | 입력 시 카운터·전송 활성 | 15/1000, 전송 배경 #5b3fe8 + 흰 아이콘 | Pass |
| N-03 | Shift+Enter 줄바꿈 | 값에 `\n` 포함 | Pass |
| N-04 | 줄바꿈 메시지 표시 | 말풍선 2줄 (43→64px) | Pass (F-10 수정 후) |
| N-05 | Enter 전송 | 사용자 말풍선 추가, 입력 비움, 0/1000, "데이터 분석 중" → 1.2초 후 응답, 맨 아래로 자동 스크롤 | Pass |
| N-06 | 최대 1000자 | 1005자 입력 → 1000자로 제한 | Pass |
| N-07 | 한글 IME 조합 중 Enter | 실제 IME 조합 이벤트 재현 불가 (코드에 `isComposing` 처리는 있음) | Not tested |
| N-08 | 파일·이미지 첨부 | change 이벤트 처리 → "첨부 2개", image accept=`image/*` | Pass |
| N-09 | OS 파일 선택 대화상자 | 자동화로 조작 불가 | Not tested |
| N-10 | 검색 입력 + 실제 Enter | `?q=에너지`, 1건 | Pass |
| N-11 | 키워드 칩 클릭 | 검색어 채움, 결과 표시 | Pass |
| N-12 | 필터 초기화 | 카테고리·기간 리셋, q 유지 (0건 → 2건) | Pass |
| N-13 | Select 키보드 (Tab 포커스 → Enter 열기 → Esc 닫기, 바깥 클릭 닫기) | 동작, 닫은 뒤 포커스가 트리거에 유지 | Pass |
| N-14 | Select 방향키 탐색 | 미구현 (Tab으로만 이동) | **Warning** (W-07) |

### 5-4. 상태
| ID | 테스트 | 결과 | 판정 |
|---|---|---|---|
| S-01 | 카드 hover | 보더 #c2cddd | Pass |
| S-02 | Ghost 버튼 hover | 배경 #f1f4f8 | Pass |
| S-03 | 키보드 focus-visible | 2px solid #5b3fe8, offset 2px. Composer는 테두리가 #5b3fe8로 바뀜 | Pass |
| S-04 | AI 응답 중 → 완료 | "데이터 분석 중…" + 점 깜박임 → "분석 완료" | Pass |
| S-05 | 다시 답변 받기 | 다시 분석 중 → 완료 | Pass |
| S-06 | 보고서 선택 토글 | "보고서에 추가됨", aria-pressed, 카드 보더 #5b3fe8, 해제 시 복귀 | Pass |
| S-07 | 데이터 표 보기/닫기 | 7행 (6개월 + 합계 12,480) | Pass |
| S-08 | 테마 토글 + 새로고침 | dark 저장·복원, 다시 light | Pass |
| S-09 | 다크 모드 로고 대비 | #1a1a1a 로고 on #121316 배경, 거의 안 보임 | **Warning** (W-06, 임시 다크값) |
| S-10 | 검색 결과 1건 이상 화면 | Figma 시안 없음 → 카드 그리드로 표시 | N/A (W-09 참고) |
| S-11 | 런타임 콘솔 오류 | 전 화면 순회 중 error 0건 | Pass |
| S-12 | `npm run build` / `npm run lint` | 통과 / 경고 0 | Pass |
| S-13 | 스크린리더 실제 낭독 | — | Not tested (접근 가능한 이름은 DOM으로만 확인) |
| S-14 | 다크 모드 Figma 대조 | 시안 없음 | N/A |

---

## 6. 발견 오류 → 수정 → 재검증

| ID | 오류 | 원인 | 수정 | 재검증 |
|---|---|---|---|---|
| F-01 | 검색 화면 전체가 Figma보다 2.5px 위 | 세로 중앙정렬 기준값 | `page.module.css` padding-top 68→72 (3개 화면 묶음 중심 y528) | 홈 +1.5 / 검색 −0.5 / 0건 −1 → Pass |
| F-02 | 칩·버튼·Select 폭이 2px 넓음 (칩 누적 +8px) | 투명 1px border | Button: Outlined만 border, 나머지 0 (hover는 inset shadow). Select: border 0 | 칩 x 편차 ≤1.9 → Pass |
| F-03 | 뒤로/앞으로 시 검색 입력창이 이전 값 유지 | input 상태가 URL과 미동기화 | URL q 변경 시 입력값 동기화 | back/forward 모두 일치 → Pass |
| F-04 | 모바일 채팅: 문서가 56px 넘쳐 Disclaimer가 화면 밖 | 100vh + 상단 바 padding 중복 | `height: calc(100dvh - 56px)` | 문서 높이 = 812 → Pass |
| F-05 | 모바일 검색: 카테고리 필터 숨김 (기능 누락) | ≤560px `display:none` | 검색바 2줄 배치로 변경 | 카테고리 표시·동작 → Pass |
| F-06 | 모바일 첨부 버튼의 접근 가능한 이름 없음 | 라벨 `display:none` | 시각적으로만 숨김 (clip) | 이름 "파일 첨부", "이미지 첨부" 확인 → Pass |
| F-07 | 로고 링크가 모든 페이지에서 aria-current="page" | NavLink에 `end` 없음 | `Link`로 교체 | 현재 페이지 항목만 current → Pass |
| F-08 | Composer 내부 요소가 1px 안쪽 | Figma는 stroke 미포함 패딩 | padding −1px 보정 | 20/20/25 → Pass |
| F-09 | 320px에서 한글 어절 중간 줄바꿈 ("데이터에/서") | 기본 word-break | body `word-break: keep-all` + `overflow-wrap: break-word` | 어절 단위 줄바꿈, 넘침 0 → Pass |
| F-10 | Shift+Enter 줄바꿈이 말풍선에서 사라짐 | white-space normal | 말풍선 `pre-wrap` | 2줄 표시 → Pass |
| — | 최대값 "2,630" 2px 위 | top −2px | top −1px | Pass (P-33) |

※ 모두 Figma 시안·기존 규칙에 맞추는 버그 수정이며, 기존 결정은 바꾸지 않았음.

## 7. Warning · 승인 필요 (결정 변경 사항, 미적용)

| ID | 내용 | 현재 | 제안 | 승인 |
|---|---|---|---|---|
| W-01 | 빈 입력 상태의 전송 버튼 | ~~비활성(회색)~~ | Figma처럼 항상 브랜드색 + 빈 값이면 클릭 무시 | **승인·적용 완료 (§10)** |
| W-02 | 검색바 보더 | ~~포커스 시에만 #5b3fe8~~ | Figma처럼 항상 #5b3fe8 | **승인·적용 완료 (§10)** |
| W-03 | 홈에서 사이드바 "가이드" 활성 | ~~`/` = 가이드~~ | 홈은 활성 없음 + 가이드는 `/guide` | **승인·적용 완료 (§10)** |
| W-04 | 뒤로/앞으로 시 대화 내용 사라짐 | ~~저장 없음~~ | sessionStorage에 대화 저장 | **승인·적용 완료 (§10)** |
| W-05 | 선 그래프 점 위치 최대 3.5px 차이 | 실제 데이터(0~합계) 선형 축척 | 데이터 기반이 맞으므로 유지 권장 | 선택 |
| W-06 | 다크 모드 로고 대비 부족 | 임시 다크값 | Figma 다크 값 확정 시 함께 해결 | Figma 대기 |
| W-07 | Select 방향키 탐색 없음 | Tab/Enter/Esc만 | listbox 방향키 지원 추가 | 선택 |
| W-08 | 320px 검색 입력창 폭 약 80px | 카테고리와 같은 줄 | 320px 이하에서 입력창을 한 줄 더 내림 | 선택 |
| W-09 | 검색 결과 1건 이상 화면 미정의 | 카드 그리드 | Figma 시안 필요 | Figma 대기 |

## 8. Not tested / N/A 목록

| 구분 | 항목 | 사유 |
|---|---|---|
| Not tested | K-03 Button Disabled(Alt/Outlined/Ghost) 화면 대조 | 페이지에서 사용 안 함 |
| Not tested | K-05 Menu/List 수치 대조 | 열린 상태 스크린샷만 확인 |
| Not tested | K-06 Select·PromptCard·Composer·Toggle Disabled | 페이지에서 사용 안 함 |
| Not tested | K-07 EngineStatus Disconnected | UI에서 바꿀 방법 없음 |
| Not tested | N-07 한글 IME 조합 중 Enter | 자동화로 IME 조합 재현 불가 |
| Not tested | N-09 OS 파일 선택 대화상자 | 자동화로 조작 불가 |
| Not tested | R-08 실기기·iOS Safari·터치 | Chromium 에뮬레이션만 사용 |
| Not tested | S-13 스크린리더 실제 낭독 | 보조기기 미사용 |
| Not tested | 다크 모드 전체 화면 시각 품질 | 기준(Figma) 없음, 대비 1건만 확인 |
| Not tested | 성능·로딩 속도 | 범위 외 |
| Not tested | 브라우저 호환 (Firefox·Safari) | Chromium/Edge만 사용 |
| N/A | C-06 / S-14 다크 모드 Figma 대조 | 시안 없음 |
| N/A | S-10 검색 결과 1건 이상 Figma 대조 | 시안 없음 |

## 10. 승인 사항 적용 및 재검증 (사용자 승인: "Apply all 4")

| ID | 변경 | 파일 | 재검증 결과 | 판정 |
|---|---|---|---|---|
| W-01 | 전송 버튼 항상 브랜드색. 빈 값이면 `aria-disabled="true"` + submit 무시. Composer 자체가 Disabled일 때만 `disabled` | `components/Composer/Composer.tsx` | 빈 입력: 배경 #5b3fe8, 흰 아이콘, disabled=false, aria-disabled=true. 빈 상태 클릭·Enter 시 대화 추가 0건, 페이지 이동 없음. `crops/home-composer.png` Figma와 동일 | Pass |
| W-02 | 검색바 보더 항상 `--surface-brand-primary` | `pages/SearchPage.module.css` | 포커스 해제 상태에서 #5b3fe8 (1440·375) | Pass |
| W-03 | 가이드 → `/guide` (임시 화면, 시안 없음). 홈 `/`는 활성 항목 없음 | `components/Sidebar/Sidebar.tsx`, `pages/GuidePage.tsx`, `App.tsx` | 홈: aria-current 없음, nav 배경 모두 투명 (`crops/sidebar-logo.png` Figma와 동일). `/guide`: 가이드 활성. 375px 넘침 0 | Pass |
| W-04 | 대화를 sessionStorage(`chat-turns`)에 저장·복원 (탭 닫으면 삭제) | `pages/ChatPage.tsx` | 홈 카드 → 채팅 → 뒤로 → 앞으로: 대화 2턴 유지, 중복 0. 새로고침 후 유지, id 1~4 중복 없음 | Pass |
| — | 회귀 | 전체 | `npm run build`·`lint` 통과, 픽셀 비교 §1 수치, 콘솔 오류 0 | Pass |

### 10-1. 배포 중 추가 발견 (2026-12-01, claude.ai 비공개 페이지 게시 과정)

| ID | 오류 | 원인 | 수정 | 재검증 |
|---|---|---|---|---|
| F-11 | **프로덕션 빌드**에서 ≤768px일 때 홈·검색 카드가 2열로 바뀌지 않고 4열로 눌림 (dev 서버에서는 정상이라 기존 검증에서 놓침) | `.cardRow > *`와 PromptCard `.card`의 특이도가 같아, 번들에서 CSS 순서가 바뀌면 카드 규칙이 이김 | `.cardRow.cardRow > *`로 특이도 상향 | 프로덕션 번들 375px: 카드 162px×2열, 768px: 320px×2열, 1440px 수치는 dev와 동일 → Pass |
| — | 배포용 라우터 | claude.ai 페이지는 경로 기반 주소(`/search`)를 쓸 수 없음 | `VITE_ROUTER=hash`로 빌드하면 `HashRouter` 사용 (기본 빌드는 그대로 `BrowserRouter`) | `#/search`, `#/chat`, `#/guide` 이동·검색 동작 확인 → Pass |

※ `/guide` 화면은 Figma 시안이 없어 기존 토큰·컴포넌트로 만든 **임시 화면**이며 Figma 대조 대상이 아님(N/A). 시안이 나오면 교체 필요.

## 9. 증거 파일

```
docs/verify/figma/   Figma 원본 1440×1024 (home, search, search-noresult, chat)
docs/verify/web/     구현 캡처 1440×1024 (최종)
docs/verify/diff/    픽셀 차이 (빨강 = 불일치)
docs/verify/crops/   좌 Figma / 우 Web 확대 비교 11장
```
