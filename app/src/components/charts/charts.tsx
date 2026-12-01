import { useLayoutEffect, useRef, useState } from 'react'
import styles from './charts.module.css'

export type Datum = { label: string; value: number }

const fmt = (n: number) => n.toLocaleString('ko-KR')
const CHART_OPACITY = [1, 0.6, 0.35, 0.15]

function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [width, setWidth] = useState(0)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    ro.observe(el)
    setWidth(el.getBoundingClientRect().width)
    return () => ro.disconnect()
  }, [])
  return [ref, width] as const
}

/** 세로 막대 — Figma Chart 12:547. 최대값 막대만 진하게 + 수치 표시 */
export function BarChart({ data }: { data: Datum[] }) {
  const max = Math.max(...data.map((d) => d.value))
  const n = data.length
  return (
    <div className={styles.chart} role="img" aria-label={data.map((d) => `${d.label} ${fmt(d.value)}`).join(', ')}>
      {data.map((d, i) => {
        const isMax = d.value === max
        const left = `${((i + 0.5) / n) * 100}%`
        return (
          <div key={d.label}>
            {isMax && (
              <span className={`t-label-s ${styles.peak}`} style={{ left }}>
                {fmt(d.value)}
              </span>
            )}
            <span className={styles.vTrack} style={{ left, top: 18, height: 70 }} />
            <span
              className={[styles.vBar, isMax && styles.vBarMax].filter(Boolean).join(' ')}
              style={{ left, height: (d.value / max) * 70 }}
            />
            <span className={`t-label-s ${styles.axis}`} style={{ left }}>
              {d.label}
            </span>
          </div>
        )
      })}
    </div>
  )
}

/** 누적 선 그래프 — Figma Chart 12:576 */
export function LineChart({ data }: { data: Datum[] }) {
  const [ref, w] = useWidth<HTMLDivElement>()
  const cumulative = data.reduce<number[]>((acc, d) => [...acc, (acc.at(-1) ?? 0) + d.value], [])
  const total = cumulative.at(-1) ?? 0
  const n = data.length
  const pts = cumulative.map((v, i) => ({ x: ((i + 0.5) / n) * w, y: 18 + 70 * (1 - v / total) }))
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' ')
  const area = pts.length ? `${line} L${pts.at(-1)!.x} 88 L${pts[0].x} 88 Z` : ''
  const last = pts.at(-1)

  return (
    <div ref={ref} className={styles.chart} role="img" aria-label={`누적 ${fmt(total)}`}>
      {data.map((d, i) => (
        <div key={d.label}>
          <span className={styles.vTrack} style={{ left: `${((i + 0.5) / n) * 100}%`, top: 14, height: 74 }} />
          <span className={`t-label-s ${styles.axis}`} style={{ left: `${((i + 0.5) / n) * 100}%` }}>
            {d.label}
          </span>
        </div>
      ))}
      {w > 0 && (
        <svg className={styles.svg} width={w} height={110} aria-hidden="true">
          <defs>
            <linearGradient id="line-area" x1="0" y1="18" x2="0" y2="88" gradientUnits="userSpaceOnUse">
              <stop stopColor="var(--surface-brand-primary)" />
              <stop offset="1" stopColor="var(--surface-neutral-secondary)" />
            </linearGradient>
          </defs>
          <path d={area} fill="url(#line-area)" opacity={0.25} />
          <path d={line} fill="none" stroke="var(--surface-brand-primary)" strokeWidth={1.5} />
          {pts.map((p, i) => (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r={3.5}
              fill="var(--surface-brand-primary)"
              opacity={i === pts.length - 1 ? 1 : 0.4}
            />
          ))}
        </svg>
      )}
      {last && (
        <span className={`t-label-s ${styles.total}`} style={{ left: last.x + 4 }}>
          {fmt(total)}
        </span>
      )}
    </div>
  )
}

/** 파이 그래프 + 범례 — Figma Chart 12:605 */
export function PieChart({ data }: { data: Datum[] }) {
  const sum = data.reduce((s, d) => s + d.value, 0)
  const r = 50
  const ends = data.reduce<number[]>((acc, d) => [...acc, (acc.at(-1) ?? 0) + (d.value / sum) * Math.PI * 2], [])
  const slices = data.map((_, i) => {
    const start = i ? ends[i - 1] : 0
    const angle = ends[i]
    const [x1, y1] = [r + r * Math.sin(start), r - r * Math.cos(start)]
    const [x2, y2] = [r + r * Math.sin(angle), r - r * Math.cos(angle)]
    const large = angle - start > Math.PI ? 1 : 0
    return {
      d: `M${r} ${r} L${x1} ${y1} A${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`,
      opacity: CHART_OPACITY[i % CHART_OPACITY.length],
    }
  })

  return (
    <div className={styles.chart} role="img" aria-label={data.map((d) => `${d.label} ${d.value}%`).join(', ')}>
      <svg className={styles.pie} width={100} height={100} viewBox="0 0 100 100" aria-hidden="true">
        {slices.map((s, i) => (
          <path key={i} d={s.d} fill="var(--surface-brand-primary)" opacity={s.opacity} />
        ))}
      </svg>
      <ul className={styles.legend}>
        {data.map((d, i) => (
          <li key={d.label} className={styles.legendItem}>
            <span className={styles.legendDot} style={{ opacity: CHART_OPACITY[i % CHART_OPACITY.length] }} />
            <span className={`t-label-s ${styles.legendLabel}`}>{d.label}</span>
            <span className={`t-label-s ${styles.legendValue}`}>{Math.round((d.value / sum) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** 가로 막대 — Figma Chart 12:640 */
export function HBarChart({ data }: { data: Datum[] }) {
  const max = Math.max(...data.map((d) => d.value))
  return (
    <ul className={`${styles.chart} ${styles.hbars}`}>
      {data.map((d) => (
        <li key={d.label} className={styles.hRow}>
          <span className={`t-label-s ${styles.hLabel}`}>{d.label}</span>
          <span className={styles.hTrack}>
            <span
              className={[styles.hFill, d.value === max && styles.hFillMax].filter(Boolean).join(' ')}
              style={{ width: `${(d.value / max) * 100}%` }}
            />
          </span>
          <span className={`t-label-s ${styles.hValue}`}>{fmt(d.value)}</span>
        </li>
      ))}
    </ul>
  )
}
