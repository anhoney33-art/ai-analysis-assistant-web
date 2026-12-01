import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Button } from '../components/Button/Button'
import { Composer } from '../components/Composer/Composer'
import { ChartCard } from '../components/charts/ChartCard'
import { BarChart, HBarChart, LineChart, PieChart } from '../components/charts/charts'
import { CREDIT_BY_FEATURE, CREDIT_BY_TEAM, CREDIT_MONTHLY, CREDIT_QUESTION } from '../data/mock'
import { Disclaimer } from '../layouts/AppLayout'
import styles from './ChatPage.module.css'

type AiTurn = { role: 'ai'; id: number; question: string; status: 'thinking' | 'done'; time: string }
type UserTurn = { role: 'user'; id: number; text: string }
type Turn = AiTurn | UserTurn

const THINK_MS = 1200
const fmt = (n: number) => n.toLocaleString('ko-KR')
const now = () =>
  new Date().toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit' })

let seq = 0
const makeTurns = (question: string, status: AiTurn['status'], time = now()): Turn[] => [
  { role: 'user', id: ++seq, text: question },
  { role: 'ai', id: ++seq, question, status, time },
]

// W-04 (승인됨): 대화를 sessionStorage에 저장해 뒤로/앞으로·새로고침 시 유지 (탭 닫으면 삭제)
const STORAGE_KEY = 'chat-turns'

function loadTurns(): Turn[] | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    const parsed = raw ? (JSON.parse(raw) as Turn[]) : null
    if (!Array.isArray(parsed) || !parsed.length) return null
    seq = Math.max(seq, ...parsed.map((t) => t.id))
    return parsed
  } catch {
    return null
  }
}

function saveTurns(turns: Turn[]) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(turns))
  } catch {
    /* 저장 불가 환경 무시 */
  }
}

/** Figma light/Chat-CreditReport (12:462) */
export function ChatPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const incoming = (location.state as { question?: string } | null)?.question
  const [turns, setTurns] = useState<Turn[]>(() => {
    const saved = loadTurns() ?? makeTurns(CREDIT_QUESTION, 'done', '오후 6:42')
    return incoming ? [...saved, ...makeTurns(incoming, 'thinking')] : saved
  })
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => saveTurns(turns), [turns])

  // 홈에서 넘어온 질문은 한 번만 처리 (뒤로가기 시 중복 방지)
  useEffect(() => {
    if (incoming) navigate('.', { replace: true, state: null })
  }, [incoming, navigate])

  // 목업 응답: thinking → done
  useEffect(() => {
    const pending = turns.filter((t): t is AiTurn => t.role === 'ai' && t.status === 'thinking')
    if (!pending.length) return
    const timer = setTimeout(() => {
      setTurns((ts) => ts.map((t) => (t.role === 'ai' && t.status === 'thinking' ? { ...t, status: 'done', time: now() } : t)))
    }, THINK_MS)
    return () => clearTimeout(timer)
  }, [turns])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [turns])

  const ask = (text: string) => setTurns((ts) => [...ts, ...makeTurns(text, 'thinking')])
  const retry = (id: number) =>
    setTurns((ts) => ts.map((t) => (t.id === id && t.role === 'ai' ? { ...t, status: 'thinking' } : t)))

  return (
    <div className={styles.page}>
      <div className={styles.conversation} ref={scrollRef} aria-live="polite">
        <div className={styles.turns}>
          {turns.map((t) =>
            t.role === 'user' ? (
              <div key={t.id} className={styles.userTurn}>
                <p className={`t-body-m ${styles.bubble}`}>{t.text}</p>
              </div>
            ) : (
              <AiMessage key={t.id} turn={t} onRetry={() => retry(t.id)} />
            ),
          )}
        </div>
      </div>

      <div className={styles.input}>
        <Composer onSubmit={ask} />
      </div>
      <div className={styles.disclaimer}>
        <Disclaimer />
      </div>
    </div>
  )
}

function AiMessage({ turn, onRetry }: { turn: AiTurn; onRetry: () => void }) {
  const [selected, setSelected] = useState<string | null>(null)
  const [showTable, setShowTable] = useState(false)
  const thinking = turn.status === 'thinking'
  const isCredit = turn.question.includes('크레딧')
  const total = CREDIT_MONTHLY.reduce((s, d) => s + d.value, 0)
  const peak = CREDIT_MONTHLY.reduce((a, b) => (b.value > a.value ? b : a))

  const card = (key: string, title: string, subtitle: string, chart: ReactNode) => (
    <ChartCard
      key={key}
      title={title}
      subtitle={subtitle}
      selected={selected === key}
      onCreateReport={() => setSelected((s) => (s === key ? null : key))}
    >
      {chart}
    </ChartCard>
  )

  return (
    <article className={styles.aiTurn}>
      <header className={`t-label-s ${styles.aiHeader}`}>
        <span className={styles.aiName}>분석 어시스턴트</span>
        <span className={styles.aiMeta}>{thinking ? '답변 작성 중' : `답변 완료 · ${turn.time}`}</span>
      </header>

      <div className={styles.thinking}>
        <span className={[styles.dot, thinking && styles.dotPulse].filter(Boolean).join(' ')} aria-hidden="true" />
        <span className="t-label-s">{thinking ? '데이터 분석 중…' : isCredit ? '분석 완료 · 4단계 · 6초' : '분석 완료'}</span>
      </div>

      {!thinking && (
        <>
          <p className={`t-body-m ${styles.answer}`}>
            {isCredit
              ? `6개월 동안 총 ${fmt(total)} 크레딧을 사용했고, ${peak.label}(${fmt(peak.value)})에 가장 많이 사용했어요. 보고서에 넣을 그래프를 골라 주세요.`
              : `'${turn.question}' 요청을 확인했어요. 아직 목업 단계라 실제 데이터 분석 결과는 API 연동 후 제공돼요.`}
          </p>

          {isCredit && (
          <div className={styles.suggestions}>
            <p className={`t-label-s ${styles.suggestLabel}`}>이런 그래프로 보고서를 만들 수 있어요</p>
            <div className={styles.grid}>
              {card('bar', '월별 크레딧 사용량', '막대 그래프 · 단위 크레딧', <BarChart data={CREDIT_MONTHLY} />)}
              {card('line', '누적 크레딧 사용량 추이', '선 그래프 · 단위 크레딧', <LineChart data={CREDIT_MONTHLY} />)}
              {card('pie', '기능별 크레딧 사용 비중', '파이 그래프 · 6개월 합계', <PieChart data={CREDIT_BY_FEATURE} />)}
              {card('hbar', '팀별 크레딧 사용량', '가로 막대 그래프 · 6개월 합계', <HBarChart data={CREDIT_BY_TEAM} />)}
            </div>
          </div>
          )}

          {isCredit && showTable && (
            <table className={`t-label-s ${styles.table}`}>
              <caption className="sr-only">월별 크레딧 사용량</caption>
              <thead>
                <tr>
                  <th scope="col">월</th>
                  <th scope="col">사용량</th>
                </tr>
              </thead>
              <tbody>
                {CREDIT_MONTHLY.map((d) => (
                  <tr key={d.label}>
                    <th scope="row">{d.label}</th>
                    <td>{fmt(d.value)}</td>
                  </tr>
                ))}
                <tr>
                  <th scope="row">합계</th>
                  <td>{fmt(total)}</td>
                </tr>
              </tbody>
            </table>
          )}

          <div className={styles.actions}>
            <Button variant="ghost" size="small" iconLeft="refresh-cw" onClick={onRetry}>
              다시 답변 받기
            </Button>
            {isCredit && (
            <Button
              variant="ghost"
              size="small"
              iconLeft="file-text"
              onClick={() => setShowTable((v) => !v)}
              aria-pressed={showTable}
            >
              {showTable ? '데이터 표 닫기' : '데이터 표로 보기'}
            </Button>
            )}
          </div>
        </>
      )}
    </article>
  )
}
