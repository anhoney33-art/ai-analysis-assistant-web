# 구현 기록

- 작성일: 2026-12-01
- 승인 내용: "추천으로 진행" → React + Vite, 규칙 MD 신규 작성, 다크·반응형은 합의안으로 처리

## 환경
- Node.js 26.14.0 LTS (winget 설치), npm 11.21
- 앱 위치: `app/` — React 19 + TypeScript + Vite 8 + react-router-dom 7
- 실행: 루트에서 `npm --prefix app run dev` → http://localhost:5173

## 배포
| 대상 | 주소 | 방식 |
|---|---|---|
| GitHub Pages (공개) | https://anhoney33-art.github.io/ai-analysis-assistant-web/ | `main` push 시 `.github/workflows/deploy.yml`이 `npm run build -- --base /ai-analysis-assistant-web/` (`VITE_ROUTER=hash`) 후 `app/dist` 게시. Pages 게시 방식 = GitHub Actions |
| claude.ai 비공개 페이지 | https://claude.ai/artifact/T4mzi4LKJSGYSh3AJHP3Ro | 해시 라우터 빌드를 단일 HTML로 합쳐 게시 |

- 두 배포 모두 화면 이동은 `#/search`, `#/chat`, `#/guide` 형식 (하위 경로·새로고침 404 방지)
- 로컬 개발·기본 빌드는 `BrowserRouter`(`/search`) 그대로

## 산출물
| 경로 | 내용 |
|---|---|
| `CLAUDE.md` | 프로젝트 규칙 (토큰·타이포·컴포넌트·인터랙션·반응형·에셋) |
| `app/src/styles/tokens.css` | Figma 변수 → CSS 변수 (Light) + 다크 임시값 + 레이아웃 예외값 |
| `app/src/assets/icons/` | Figma export SVG 21개 (아이콘·로고·토글) |
| `app/src/components/` | Icon, Button, Select(+MenuList), ThemeToggle, EngineStatus, Sidebar(+Logo), PromptCard, Composer, charts(Bar/Line/Pie/HBar), ChartCard |
| `app/src/pages/` | HomePage `/`, SearchPage `/search`, ChatPage `/chat` |
| `app/src/data/mock.ts` | 목업 데이터 |

## 검증 (1440×1024, 브라우저 측정)
| 화면 | Figma | 구현 |
|---|---|---|
| 홈 Content | x380 y245 756×490 | x380 y≈245 756×490 |
| 홈 카드 | 180×112 ×4 | 180×112 ×4 |
| 검색 Search Bar | 756×54 | 756×54 |
| 검색 결과 0건 | Empty State | 동일 구성 |
| 채팅 Chart Card | 373×234, y253 | 373×234, y253 |
| 채팅 말풍선 | x854 282×43 | x854 282×43 |
| System Controls | x1265 y20 | x1265 y20 |
- Asta Sans (Google Fonts) 400/500/700 한글 로드 확인
- 375px 모바일: 가로 스크롤 없음, 사이드바 → 상단 바
- `npm run build`, `npm run lint` 통과

## 동작
- 추천 카드 클릭/입력창 전송 → 채팅 화면으로 이동, 1.2초 분석 중 표시 후 응답
- '크레딧' 포함 질문 → 그래프 4종 제안, 보고서 선택 토글, 데이터 표 보기
- 검색: 키워드·카테고리·기간 필터(URL 쿼리 유지), 0건 시 Empty State + 필터 초기화
- 테마 토글: data-theme 전환, localStorage 저장

## 남은 사항 (Figma 미정의 → 임의 결정)
- 다크 모드 색상 **임시값** (Figma Dark 값 필요)
- hover/focus 상태, 반응형 breakpoint는 CLAUDE.md 합의안
- 검색 결과 1건 이상 화면 미정의 → 카드 그리드로 표시
- placeholder "무엇이든 물어보세요...." 원문 유지 (오탈자 여부 확인 필요)
- API 미연동 (목업)
