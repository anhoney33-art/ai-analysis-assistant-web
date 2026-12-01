import type { ReactNode } from 'react'
import { Button } from '../Button/Button'
import styles from './ChartCard.module.css'

type ChartCardProps = {
  title: string
  subtitle: string
  children: ReactNode
  onCreateReport?: () => void
  selected?: boolean
}

/** Figma Chart Card (12:543) — 제목/부제 + 차트(110px) + 보고서 만들기 Ghost 버튼 */
export function ChartCard({ title, subtitle, children, onCreateReport, selected = false }: ChartCardProps) {
  return (
    <article className={[styles.card, selected && styles.selected].filter(Boolean).join(' ')}>
      <header className={styles.title}>
        <h3 className={`t-body-m ${styles.heading}`}>{title}</h3>
        <p className={`t-label-s ${styles.sub}`}>{subtitle}</p>
      </header>
      {children}
      <Button variant="ghost" size="small" iconRight="arrow-right" onClick={onCreateReport} aria-pressed={selected}>
        {selected ? '보고서에 추가됨' : '이 그래프로 보고서 만들기'}
      </Button>
    </article>
  )
}
