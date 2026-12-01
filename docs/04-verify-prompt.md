# 검증 요청 프롬프트 기록

- 기록일: 2026-12-01
- 대상: Figma `안지민` (fileKey `QGLnHuDpPoDBIPbEQBfegz`) ↔ `app/` 웹 구현

## 원문

> 승인된 요구사항과 실제 웹 구현결과를 비교검증해줘.
>
> 1. 피그마 원본과 브라우저 스크린샷을 비고해서 검증해줘.
> 2. 위치, 크기, 간격, 폰트, 컬러, 이미지, 컴포넌트를 확인해줘.
> 3. PC, 모바일에서 잘림, 링크 입력, 상태를 테스트해줘.
> 4. Pass/Fall/Waring/Note tested/ N/A 근거를 기록해줘.
> 5. 오류 수정 후 재검증하고 결정 변경은 승인을 받아.
>
> 프롬프트와 검증 결과를 로컬 MD에 저장해. 미검증항목은 Pass 처리하지 마.

## 진행 규칙 (요청에서 도출)

- 판정 등급: **Pass / Fail / Warning / Not tested / N/A** (원문 "Fall"=Fail, "Waring"=Warning, "Note tested"=Not tested 로 해석)
- 모든 판정에 근거(측정값·스크린샷·테스트 절차) 기록
- 실제로 확인하지 못한 항목은 Pass 금지 → Not tested
- 버그성 오류는 수정 후 재검증, **기존 결정(CLAUDE.md 합의안 등)을 바꾸는 수정은 사용자 승인 후 진행**
- 결과 저장: `docs/05-verify-report.md`
