# 프로젝트 규칙 — AI 분석 어시스턴트 웹

Figma `안지민` (fileKey `QGLnHuDpPoDBIPbEQBfegz`) 시안을 구현하는 프로젝트입니다. 이 파일은 작업 전에 반드시 읽고 따릅니다.
조사 기록: `docs/01-prompt.md`, `docs/02-research.md`

## 1. 스택 · 폴더
- React 19 + TypeScript + Vite (`app/`). 라우팅은 `react-router-dom`.
- 스타일: **CSS Modules + CSS 변수 토큰**. Tailwind·CSS-in-JS·UI 라이브러리 추가 금지.
- 신규 의존성 추가는 사용자 승인 후에만.

```
app/src/
  styles/tokens.css     Figma Variables → CSS 변수 (이름 동일 유지)
  styles/global.css     리셋, 폰트, 타이포 유틸
  assets/icons/         Figma에서 export한 SVG (수정·재작성 금지)
  components/<Name>/    Name.tsx + Name.module.css (공통 컴포넌트)
  components/charts/    데이터 기반 SVG 차트
  layouts/              AppLayout (사이드바 + 시스템 컨트롤)
  pages/                화면 단위 (Home, Search, Chat)
  data/                 목업 데이터 (API 연동 전까지)
```

## 2. 디자인 토큰
- 색·간격·반경·그림자는 **반드시 `var(--token)` 사용**. hex/px 하드코딩 금지.
- 토큰 이름은 Figma 변수명 그대로: `--surface-*`, `--foreground-*`, `--border-*`, `--icon-*`, `--spacing-scale-NN`, `--radius-*`.
- 토큰에 없는 Figma raw 값(16·18·26·34·12·8px 등)은 `tokens.css`의 `--layout-*` 예외 변수로만 사용하고 주석으로 출처를 남긴다.
- 다크 모드: Figma에 Dark 값이 없으므로 `[data-theme="dark"]` 블록은 **임시값**. Figma 값 확정 시 교체.

## 3. 타이포그래피
- 폰트: `Asta Sans` (Google Fonts) → fallback `Pretendard, system-ui, sans-serif`.
- 텍스트 스타일 4종만 사용 (`global.css` 유틸 클래스):
  | 클래스 | 스타일 |
  |---|---|
  | `.t-h1` | 28 / 700 / lh 1 |
  | `.t-body-m` | 14 / 400 / lh 1.5 / ls -0.28px |
  | `.t-body-s` | 13 / 400 / lh 1.4 |
  | `.t-label-s` | 12 / 500 / lh 1.5 |

## 4. 컴포넌트
- Figma 컴포넌트와 1:1 대응. 새 UI는 기존 컴포넌트 조합을 먼저 검토.
  - `Button` — type `main|alternative|outlined|ghost`, size `medium(32)|small(28)`, `disabled`, `iconOnly`, `iconLeft/iconRight`
  - `Select` + `MenuList` — size `medium|small`, open/selected/disabled
  - `PromptCard`, `Composer`, `ThemeToggle`, `EngineStatus`, `Sidebar`, `Logo`, `ChartCard`
- 아이콘은 `components/Icon` 하나로만 렌더 (14px 기본).

## 5. 인터랙션 · 상태
- Figma에 hover/focus/pressed 정의가 없으므로 공통 규칙 적용:
  - hover: ghost·outlined → `--surface-neutral-tertiary` 배경 / main → `filter: brightness(0.92)` / 카드 → `--border-neutral-strong` 보더
  - focus-visible: `2px solid var(--surface-brand-primary)` outline, offset 2px
  - disabled: Figma Disabled variant 그대로, `cursor: not-allowed`
- 승인된 예외 (2026-12-01, docs/05 §10):
  - 전송 버튼은 빈 입력에서도 브랜드색 유지 → `aria-disabled` + submit 무시 (Composer Disabled일 때만 회색)
  - 검색바 보더는 항상 `--surface-brand-primary`
  - 홈 `/`는 사이드바 활성 없음, 가이드는 `/guide`(시안 대기 중 임시 화면)
  - 채팅 대화는 sessionStorage `chat-turns`에 저장 (API 연동 시 교체)
- 모든 클릭 요소는 `<button>`/`<a>` 사용, 아이콘 전용 버튼은 `aria-label` 필수.

## 6. 레이아웃 · 반응형
- 기준 1440. 사이드바 76px 고정 + 남은 영역 중앙 콘텐츠 `max-width: 756px`.
- breakpoint (Figma 미정의 → 합의안):
  - `≤1024px`: 콘텐츠 폭 유동 (좌우 여백 `--spacing-scale-20`)
  - `≤768px`: 카드 4열 → 2열, 차트 2열 → 1열
  - `≤640px`: 사이드바 → 상단 가로 바

## 7. 에셋
- Figma MCP 에셋 URL은 7일 후 만료 → 항상 `assets/`로 다운로드 후 import.
- 차트는 데이터 기반이므로 SVG를 코드로 렌더 (Figma export 정적 이미지 사용 금지). 색은 브랜드 컬러 + opacity(1 / .6 / .35 / .15).

## 8. 작업 절차
1. 이 파일과 `docs/02-research.md` 확인
2. 구현 전 계획 보고, 승인 후 진행
3. 구현 후 `npm run build` 통과 + 브라우저에서 Figma 스크린샷과 대조
