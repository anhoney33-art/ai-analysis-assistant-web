import type { IconName } from '../components/Icon/Icon'
import type { Datum } from '../components/charts/charts'

/** API 연동 전 목업 데이터 */

export const USER_NAME = '이승연'

export type Prompt = { text: string; icon: IconName }

/** 홈 추천 질문 — 4개씩 노출, 새로고침 시 다음 묶음 */
export const PROMPT_POOL: Prompt[] = [
  { text: '설비 이상 징후 원인과\n조치 이력 찾아줘', icon: 'activity' },
  { text: '이번 주 현장 작업일지\n요약해줘', icon: 'file-text' },
  { text: '자재 입출고 데이터에서\n이상 패턴 분석해줘', icon: 'trending-up' },
  { text: '안전 점검 체크리스트\n초안 작성해줘', icon: 'shield-check' },
  { text: '지난 6개월 월별 크레딧\n사용량 보고서 만들어줘', icon: 'trending-up' },
  { text: '라인별 불량률 추이를\n그래프로 보여줘', icon: 'activity' },
  { text: '이번 달 에너지 사용량\n전월과 비교해줘', icon: 'file-text' },
  { text: '설비 정기 점검 일정\n정리해줘', icon: 'shield-check' },
]

export const CATEGORY_OPTIONS = [
  { value: 'all', label: '전체 카테고리' },
  { value: 'equipment', label: '설비' },
  { value: 'quality', label: '품질' },
  { value: 'material', label: '자재' },
  { value: 'safety', label: '안전' },
]

export const PERIOD_OPTIONS = [
  { value: 'all', label: '전체 기간' },
  { value: '7d', label: '최근 7일' },
  { value: '30d', label: '최근 30일' },
  { value: '90d', label: '최근 90일' },
]

export const POPULAR_KEYWORDS = ['설비 가동률', '불량률 추이', '자재 재고', '작업일지 요약', '안전 점검', '에너지 사용량']

export type SearchItem = {
  id: string
  title: string
  icon: IconName
  category: string
  /** 오늘 기준 며칠 전 */
  daysAgo: number
  keywords: string[]
}

export const SEARCH_ITEMS: SearchItem[] = [
  { id: 'g1', title: '설비 이상 징후\n발생 추이 그래프', icon: 'activity', category: 'equipment', daysAgo: 2, keywords: ['설비', '이상', '징후', '가동률'] },
  { id: 'g2', title: '작업일지 기반\n생산량 비교 그래프', icon: 'file-text', category: 'equipment', daysAgo: 5, keywords: ['작업일지', '생산량', '요약'] },
  { id: 'g3', title: '설비별 월간\n가동률 추이 그래프', icon: 'trending-up', category: 'equipment', daysAgo: 12, keywords: ['설비', '가동률', '월간'] },
  { id: 'g4', title: '안전 점검 결과\n분포 그래프', icon: 'shield-check', category: 'safety', daysAgo: 20, keywords: ['안전', '점검'] },
  { id: 'g5', title: '라인별 불량률\n추이 그래프', icon: 'activity', category: 'quality', daysAgo: 35, keywords: ['불량률', '추이', '품질'] },
  { id: 'g6', title: '자재 재고 회전율\n비교 그래프', icon: 'trending-up', category: 'material', daysAgo: 60, keywords: ['자재', '재고'] },
  { id: 'g7', title: '월별 에너지\n사용량 그래프', icon: 'file-text', category: 'equipment', daysAgo: 80, keywords: ['에너지', '사용량'] },
]

export const RECENT_GRAPHS = SEARCH_ITEMS.slice(0, 4)

/** 채팅 — 크레딧 보고서 (Figma light/Chat-CreditReport) */
export const CREDIT_MONTHLY: Datum[] = [
  { label: '6월', value: 1620 },
  { label: '7월', value: 1840 },
  { label: '8월', value: 1990 },
  { label: '9월', value: 2260 },
  { label: '10월', value: 2630 },
  { label: '11월', value: 2140 },
]

export const CREDIT_BY_FEATURE: Datum[] = [
  { label: '데이터 분석', value: 45 },
  { label: '보고서 생성', value: 30 },
  { label: '그래프 생성', value: 15 },
  { label: '기타', value: 10 },
]

export const CREDIT_BY_TEAM: Datum[] = [
  { label: '생산팀', value: 4120 },
  { label: '품질팀', value: 3370 },
  { label: '설비팀', value: 2740 },
  { label: '안전팀', value: 2250 },
]

export const CREDIT_QUESTION = '지난 6개월 월별 크레딧 사용량 보고서 만들어줘'
