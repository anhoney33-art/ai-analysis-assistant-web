# Figma 조사 결과 — AI 분석 어시스턴트 (안지민)

- 조사일: 2026-12-01
- 출처: Figma MCP (`get_metadata`, `get_design_context`, `get_variable_defs`, `get_libraries`)
- 범위: Page 1 (`0:1`) 전체. 구현 코드는 작성하지 않음.

---

## 0. 화면 목록

| 프레임 | Node | 크기 | 내용 |
|---|---|---|---|
| light/AImain | 3:487 | 1440×1024 | 홈. 인사말 + 추천 질문 카드 4개 + 새로고침 + 입력창(Composer) |
| light/Search | 9:413 | 1440×1024 | 검색. 검색바(카테고리·기간 필터) + 인기 키워드 칩 + 최근 그래프 카드 4개 |
| light/Search-NoResult | 9:586 | 1440×1024 | 검색 결과 0건 Empty State + 필터 초기화 + 인기 키워드 |
| light/Chat-CreditReport | 12:462 | 1440×1024 | 채팅. 사용자 말풍선 → AI 답변 + 그래프 제안 카드 4종(막대/선/파이/가로막대) + 액션 + 입력창 |

캔버스 메모(node 6:1293, 디자이너 노트): "월별 크레딧 사용량 보고서를 요청하는 채팅화면, 파이·막대 등 3~4가지 그래프 제안, **꼭 MD파일을 읽고 규칙을 파악해서 작업**" → 프로젝트 MD 규칙 파일이 필요하다는 전제가 있으나 현재 로컬에 없음.

---

## 1. 레이아웃 · 그리드 · 컬러 · 폰트 · 간격 · 컴포넌트

### 1-1. 레이아웃
- 데스크톱 단일 기준 1440×1024. 배경 `surface-neutral-primary #f4f6f9`.
- **Sidebar**: 좌측 고정 76px, 흰 배경, 우측 1px `border-neutral-secondary`. 상단 패딩 25, 세로 간격 15. 로고(34px) + 아이콘 nav 3개(가이드/채팅 목록/검색, 28px 원형 Ghost 버튼). 활성 항목은 `surface-neutral-tertiary` 배경. 하단 아이콘·아바타는 **숨김(hidden)** 상태.
- **Content 컬럼**: 폭 **756px**, x=380 (1440 기준 사이드바 포함 화면 중앙 근사: (1440-756)/2=342 → 실제 380, 즉 사이드바 제외 영역(1364) 중앙 = 76+(1364-756)/2 = 380). 홈·검색은 세로 중앙 정렬, 채팅은 top 70 / 높이 891 의 하단 정렬(justify-end) 대화 영역 + 하단 입력창.
- **System Controls**: 우상단(right 12, top 20) 엔진 상태 + 테마 토글, 간격 8.
- **Disclaimer**: 콘텐츠 하단 중앙 "AI가 부정확한 정보를 제공할 수 있습니다." (12px, tertiary).

### 1-2. 그리드
- 별도 Layout Grid 정의 없음. Auto Layout 기반.
- 카드 행: 4열 flex(각 `flex:1`), 간격 홈 12px / 검색 10px → **불일치**(아래 위험요소).
- 그래프 제안: 2×2 그리드, 카드 373px, 간격 10.

### 1-3. 컬러 토큰 (Figma Variables, Light 값만 존재)
| 토큰 | 값 | 용도 |
|---|---|---|
| surface-neutral-primary | #f4f6f9 | 페이지 배경, disabled 배경 |
| surface-neutral-secondary | #ffffff | 카드·사이드바·입력창 |
| surface-neutral-tertiary | #f1f4f8 | 칩·Alternative 버튼·트랙·활성 nav |
| surface-neutral-strong | #6a6e72 | (토글 등) |
| surface-neutral-inverse | #1a1a1a | 로고 배경 |
| surface-brand-primary | #5b3fe8 | Main 버튼, 전송, 검색바 포커스 보더, 차트 |
| surface-success-primary | #2e7d51 | 엔진 연결 dot |
| foreground-neutral-primary | #1c1c1c | 본문 강조 |
| foreground-neutral-secondary | #6a6e72 | 일반 텍스트 |
| foreground-neutral-tertiary | #a2a4a7 | 보조·placeholder·disabled |
| foreground-neutral-inverse | #ffffff | Main 버튼 라벨 (fallback으로만 확인) |
| foreground-primary-gradation-heading-from/via/to | #121212 → #241c52 → #5733eb | H1 그라데이션 텍스트 |
| foreground-primary-gradation-highlight-from/to | #a13d99 → #7042db | 사용자 이름 하이라이트, AI 이름, 차트 수치 |
| border-neutral-primary | #dae3ef | 카드·입력창 보더 |
| border-neutral-secondary | #eaeaea | 사이드바 보더, disabled 보더 |
| border-neutral-strong | #c2cddd | — |
| icon-neutral-secondary | #6a6e72 | 아이콘 기본 |
| icon-neutral-inverse | #ffffff | 브랜드 버튼 위 아이콘 |
| icon-neutral-on-strong | #f1f4f8 | 토글 아이콘 |

### 1-4. 폰트 (Text Styles)
- 패밀리: **Asta Sans** (단일). Bold 700 / Medium 500 / Regular 400.

| 스타일 | size | weight | line-height | letter-spacing |
|---|---|---|---|---|
| Heading/H1 | 28 | 700 | 1 | 0 |
| Body/Medium | 14 | 400 | 1.5 | -0.28px (-2%) |
| Body/Small | 13 | 400 | 1.4 | 0 |
| Label/Small | 12 | 500 | 1.5 | 0 |

### 1-5. 간격 · 반경 · 그림자
- Spacing scale: `05=5`, `10=10`, `15=15`, `20=20`, `25=25` (5 단위).
- 토큰 밖 raw 값: 16, 18, 26, 34 (섹션 상단 패딩), 12 (홈 카드 gap), 8 (System Controls gap), 10 (H1 단어 gap).
- Radius: `radius-container-medium=12`, `radius-control-large=14`, `radius-control-full=9999`.
- Effect: `Elevation/Raised/Small` = drop-shadow 0 1 3 #00000038 (토글 knob).

### 1-6. 컴포넌트 (Component Set)
| 컴포넌트 | Node | Variants / 스펙 |
|---|---|---|
| Button | 3:557 | Type: Main / Alternative / Outlined / Ghost × Size: Medium(32)/Small(28) × State: Default/Disabled × Icon only. 패딩 좌우 10, gap 5, pill. Main=brand 배경+흰 라벨, Alternative=tertiary 배경, Outlined=흰 배경+primary 보더, Ghost=투명. Disabled=neutral-primary 배경 + tertiary 텍스트. 라벨 M=14/1.5, S=13/1.4. leading/trailing 아이콘 슬롯 |
| Card/Prompt | 3:686 | Default/Disabled. 180×112(flex), 패딩 15, 보더 primary, r12, 텍스트(Label/Small 2줄)+하단 아이콘 |
| Field/Composer | 3:700 | Default/Disabled. 756×158, 패딩 20/20/20/25, r12. 상단: placeholder + Scope 드롭다운(전체 도메인). 하단: 파일 첨부·이미지 첨부(Ghost S) + 글자수 0/1000 + 전송(Main icon-only 32) |
| Field/Select | 3:765 | Size M/S × State Default/Open/Disabled × Value Placeholder/Selected. tertiary 배경, r14, 아이콘+라벨+chevron |
| Menu/List | 3:738 | Medium(항목 32)/Small(28). 흰 배경, 보더, r12, 패딩 5. 선택 항목 tertiary 배경 + primary 텍스트 |
| Toggle (Theme) | 3:752 | Mode Light/Dark × Default/Disabled, 60×28, sun/moon 아이콘 |
| Status/Engine | 3:693 | Connected / Disconnected. 7px dot + Label/Small |
| Sidebar | 3:732 | 76×1024 (마스터는 hidden) |
| Logo | 3:723 | 34px, inverse 배경 r12 + 벡터 마크 |
| 화면 내 미등록 패턴 | — | Chat Bubble(사용자), AI Message Header, Thinking Step, Chart Card(4종), Search Bar, Keyword Chip(=Alternative S), Empty State, Graph Card(=Card/Prompt 재사용) |

---

## 2. 이미지 · 아이콘 · 인터랙션 · 반응형

### 2-1. 이미지
- 래스터 이미지 **없음**. 모든 그래픽은 SVG 벡터(로고, 아이콘, 토글, 차트 슬라이스/라인/영역/포인트, 범례 dot).
- 차트 그래픽은 Figma에서 SVG로 export되지만, 실제 데이터 기반이므로 **코드로 렌더링(동적)** 해야 함(정적 SVG 사용 시 데이터 변경 불가).

### 2-2. 아이콘 (모두 14×14, stroke 1, Lucide 계열 명명)
arrow-right, chevron-down, refresh-cw, circle-plus, image, layers, search, book-open, message-square, activity, file-text, trending-up, shield-check (+ sun, moon 16×16).
- 설명에 "시안 4:xxx 에서 추출, 14x14 정규화" → 이름이 Lucide와 일치하므로 `lucide` 패키지로 대체 가능성 있음(디자인과 동일 여부는 확인 필요). 원칙상 Figma export SVG 사용이 기본.
- 사이드바 nav·데이터 표 아이콘 등 일부는 인스턴스명이 `Icon L` 로만 노출되어 정확한 심볼 매핑 확인 필요.

### 2-3. 인터랙션 (디자인에서 추론 — 프로토타입 연결은 미확인)
| 요소 | 추론되는 동작 |
|---|---|
| Sidebar nav | 가이드 / 채팅 목록 / 검색 화면 전환, 활성 상태 배경 |
| 추천 질문 카드 | 클릭 시 해당 질문 전송 또는 입력창 채움. Disabled 상태 존재 |
| 추천 질문 새로고침 | 카드 목록 교체 |
| Composer | 텍스트 입력, 0/1000 글자수 카운트, 빈 값일 때 전송 비활성(Disabled variant 존재), Scope 드롭다운(Menu/List: 전체 도메인/설비 데이터/자재 데이터), 파일·이미지 첨부 |
| 검색바 | 포커스 시 brand 보더(시안에 표시), 카테고리·기간 Select, 검색 버튼, 결과 0건 시 Empty State |
| 인기 키워드 칩 | 클릭 시 검색어 입력 |
| 필터 초기화 | 카테고리·기간 리셋 |
| 그래프 제안 카드 | "이 그래프로 보고서 만들기" 클릭 |
| AI 답변 액션 | 다시 답변 받기, 데이터 표로 보기 |
| 테마 토글 | Light ↔ Dark 전환 |
| 엔진 상태 | 연결/끊김 표시 |
- Hover / Focus / Pressed 상태는 **정의되지 않음**(Default·Disabled·Open만 존재).

### 2-4. 반응형
- **1440 데스크톱 시안만 존재**. 태블릿/모바일 프레임, breakpoint, 최소 폭 정의 없음.
- Auto Layout 구조상 컨텐츠 756 고정 폭 + 중앙 정렬, 카드는 flex 균등 분할 → 축소 시 규칙(2열/1열 전환, 사이드바 처리) 결정 필요.

---

## 3. 기술 · 스택 · 폴더구조 · 기존 MD 규칙 · 재사용 코드

| 항목 | 확인 결과 |
|---|---|
| 작업 폴더 | `C:\Users\YUHAN\Downloads\web` — **비어 있음** (이 조사 문서 외 파일 없음) |
| Git | 저장소 아님 |
| 기술 스택 | 미정 (package.json 등 없음) |
| 폴더 구조 | 없음 |
| 기존 MD 규칙 (CLAUDE.md / README / 규칙 MD) | **없음**. Figma 노트는 MD 규칙 준수를 요구하나 파일이 제공되지 않음 |
| 재사용 코드 / 컴포넌트 / 토큰 파일 | 없음 |
| Figma Code Connect | 매핑 없음 |
| Figma 라이브러리 | 파일에 연결된 라이브러리 없음 (로컬 변수·컴포넌트만 사용) |
| Figma MCP 출력 형식 | React + Tailwind 참조 코드 (프로젝트 스택에 맞게 변환 필요) |

---

## 4. 요약표

### 4-1. 확인된 시스템
| 영역 | 상태 | 내용 |
|---|---|---|
| 화면 | ✅ | 4개 (홈, 검색, 검색 0건, 채팅-크레딧 보고서), Light 모드 |
| 컬러 토큰 | ✅ | Semantic 변수 ~25개 (surface/foreground/border/icon), Light 값 |
| 타이포 | ✅ | Asta Sans, 4개 스타일 (H1 28 / Body M 14 / Body S 13 / Label S 12) |
| 간격 | ✅ | 5 단위 스케일 05~25 |
| 반경 | ✅ | 12 / 14 / full |
| 그림자 | ✅ | Raised/Small 1종 |
| 컴포넌트 | ✅ | Button(32 variants), Card/Prompt, Field/Composer, Field/Select, Menu/List, Toggle, Status/Engine, Sidebar, Logo |
| 아이콘 | ✅ | 15종 SVG (14px stroke 1, Lucide 명명) |
| 레이아웃 | ✅ | 사이드바 76 + 중앙 756 컬럼 |

### 4-2. 누락 정보
| 항목 | 영향 | 필요 조치 |
|---|---|---|
| 프로젝트 MD 규칙 파일 | 높음 — Figma 노트가 준수를 명시 | 규칙 MD 제공 또는 신규 작성 승인 |
| 기술 스택 / 폴더 구조 | 높음 — 구현 방식 결정 불가 | 스택 선택 (예: HTML/CSS/JS, React+Vite 등) |
| Dark 모드 토큰 값 | 높음 — 토글은 있으나 Dark 값·Dark 화면 없음 | Dark 변수 모드 값 제공 |
| 반응형 시안 / breakpoint | 중간 | 기준 정의 (또는 데스크톱 전용 합의) |
| Hover/Focus/Pressed 상태 | 중간 | 상태 정의 or 기본 규칙 합의 |
| 프로토타입 플로우 | 중간 | 화면 간 이동·카드 클릭 동작 확정 |
| 사이드바 숨김 요소(하단 아이콘·아바타) | 낮음 | 노출 여부 확정 |
| Asta Sans 웹폰트 라이선스·소스 | 중간 | 폰트 파일/CDN 출처 확인 |
| 데이터/API 명세 (채팅·검색·차트) | 중간 | 목업 데이터로 진행 여부 |
| Disconnected 상태 · Disabled Composer 사용 시점 | 낮음 | 동작 조건 확정 |
| 텍스트 white 토큰 | 낮음 | 버튼 설명상 "흰색 토큰 미연결(raw #FFFFFF)" |

### 4-3. 위험요소
| 위험 | 설명 | 완화 |
|---|---|---|
| MD 규칙 부재 | 규칙 미준수로 재작업 가능성 | 구현 전 규칙 확정 |
| Asta Sans 폰트 | 한글 글리프 지원·웹 배포 가능 여부 불확실. 미지원 시 fallback(Pretendard 등)으로 렌더 차이 | 폰트 확보 후 한글 렌더 확인 |
| 차트 구현 | Figma는 정적 벡터. 그라데이션 막대(opacity 30%, via 45%), 영역 차트 그라데이션 재현 필요 | SVG 직접 렌더 or 차트 라이브러리 선택 |
| 임시 에셋 URL | Figma MCP 에셋 URL 7일 만료 | 구현 시 즉시 로컬 다운로드 |
| 토큰 밖 raw 값 | 16/18/26/34/12/8 등 하드코딩 값 | 토큰 추가 or 예외 목록 관리 |
| 카드 gap 불일치 | 홈 12px vs 검색·차트 10px | 의도 확인 |
| 컴포넌트 설명 불일치 | Button 설명 "3종"·"Radius/Control/XLarge" vs 실제 4종·full | 실제 값 기준으로 구현 |
| 오탈자 | 홈 placeholder "무엇이든 물어보세요...." (마침표 4개) | 문구 확인 |
| 반응형 미정의 | 756 고정 폭이 좁은 화면에서 깨짐 | breakpoint 합의 |
| 접근성 | tertiary(#a2a4a7) on #f4f6f9 대비 약 2.3:1 — WCAG AA 미달 (Disclaimer·Subtext) | 대비 개선 여부 협의 |
| 아이콘 매핑 모호 | 일부 인스턴스 `Icon L` 로만 표기 | export 시 심볼 확인 |

---

## 5. 다음 단계 (승인 필요)
1. 기술 스택·폴더 구조 결정
2. MD 규칙 파일 제공 또는 신규 작성 승인
3. Dark 모드·반응형·상태 정의 처리 방침 결정
4. 승인 후: 토큰 파일 → 공통 컴포넌트 → 화면 4종 순서로 구현
