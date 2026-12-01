import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Button } from '../components/Button/Button'
import { Icon } from '../components/Icon/Icon'
import { PromptCard } from '../components/PromptCard/PromptCard'
import { Select } from '../components/Select/Select'
import {
  CATEGORY_OPTIONS,
  PERIOD_OPTIONS,
  POPULAR_KEYWORDS,
  RECENT_GRAPHS,
  SEARCH_ITEMS,
  type SearchItem,
} from '../data/mock'
import { Disclaimer } from '../layouts/AppLayout'
import page from './page.module.css'
import styles from './SearchPage.module.css'

const PERIOD_DAYS: Record<string, number> = { '7d': 7, '30d': 30, '90d': 90 }

function search(q: string, cat: string, period: string): SearchItem[] {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean)
  return SEARCH_ITEMS.filter((item) => {
    if (cat !== 'all' && item.category !== cat) return false
    if (PERIOD_DAYS[period] && item.daysAgo > PERIOD_DAYS[period]) return false
    const hay = `${item.title} ${item.keywords.join(' ')}`.toLowerCase()
    return words.every((w) => hay.includes(w))
  })
}

/** Figma light/Search (9:413), light/Search-NoResult (9:586) */
export function SearchPage() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const cat = params.get('cat') ?? 'all'
  const period = params.get('period') ?? 'all'
  const [input, setInput] = useState(q)
  // 뒤로/앞으로 이동 등으로 URL의 q가 바뀌면 입력창도 동기화
  const [syncedQ, setSyncedQ] = useState(q)
  if (q !== syncedQ) {
    setSyncedQ(q)
    setInput(q)
  }

  const update = (next: { q?: string; cat?: string; period?: string }) => {
    const merged = { q, cat, period, ...next }
    const p = new URLSearchParams()
    if (merged.q) p.set('q', merged.q)
    if (merged.cat !== 'all') p.set('cat', merged.cat)
    if (merged.period !== 'all') p.set('period', merged.period)
    setParams(p)
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    update({ q: input.trim() })
  }

  const pickKeyword = (k: string) => {
    setInput(k)
    update({ q: k })
  }

  const hasQuery = q.length > 0
  const results = hasQuery ? search(q, cat, period) : []

  return (
    <div className={page.page}>
      <section className={page.content} aria-labelledby="search-title">
        <h1 id="search-title" className={`t-h1 gradient-heading ${styles.title}`}>
          무엇을 찾고 계신가요?
        </h1>
        <p className={`t-body-m ${page.subtext} ${styles.subtext}`}>
          {'키워드나 카테고리로\n지난 대화와 그래프를 찾아보세요'}
        </p>

        <div className={styles.section}>
          <form className={styles.searchBar} onSubmit={submit} role="search">
            <div className={styles.query}>
              <Icon name="search" />
              <Select
                options={CATEGORY_OPTIONS}
                value={cat}
                onChange={(v) => update({ cat: v })}
                placeholder="전체 카테고리"
                icon="layers"
                aria-label="카테고리"
              />
              <label className="sr-only" htmlFor="search-input">
                검색어
              </label>
              <input
                id="search-input"
                className={`t-body-m ${styles.input}`}
                placeholder="검색어를 입력하세요"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                autoFocus
              />
            </div>
            <div className={styles.actions}>
              <Select
                options={PERIOD_OPTIONS}
                value={period === 'all' ? null : period}
                onChange={(v) => update({ period: v })}
                placeholder="전체 기간"
                align="right"
                aria-label="기간"
              />
              <Button variant="main" iconOnly iconLeft="search-inverse" htmlType="submit" aria-label="검색" />
            </div>
          </form>
        </div>

        {hasQuery && (
          <div className={styles.section}>
            <p className={`t-label-s ${page.sectionLabel}`} aria-live="polite">
              검색 결과 {results.length}건
            </p>
            {results.length === 0 ? (
              <div className={styles.empty}>
                <span className={styles.emptyIcon}>
                  <Icon name="search" />
                </span>
                <div className={styles.message}>
                  <p className={`t-body-m ${styles.emptyTitle}`}>'{q}'에 대한 검색 결과가 없어요</p>
                  <p className={`t-label-s ${styles.emptyDesc}`}>
                    {'검색어의 철자를 확인하거나\n카테고리·기간 필터를 바꿔 다시 검색해 보세요'}
                  </p>
                </div>
                <Button
                  variant="outlined"
                  size="small"
                  iconLeft="refresh-cw"
                  onClick={() => update({ cat: 'all', period: 'all' })}
                >
                  필터 초기화
                </Button>
              </div>
            ) : (
              <div className={styles.resultGrid}>
                {results.map((r) => (
                  <PromptCard key={r.id} text={r.title} icon={r.icon} />
                ))}
              </div>
            )}
          </div>
        )}

        <div className={styles.section}>
          <p className={`t-label-s ${page.sectionLabel}`}>
            {hasQuery && results.length === 0 ? '이런 키워드로 검색해 보세요' : '인기 키워드'}
          </p>
          <div className={styles.keywords}>
            {POPULAR_KEYWORDS.map((k) => (
              <Button key={k} variant="alternative" size="small" onClick={() => pickKeyword(k)}>
                {k}
              </Button>
            ))}
          </div>
        </div>

        {!hasQuery && (
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <p className={`t-label-s ${page.sectionLabel}`}>최근에 만든 그래프</p>
              <Button variant="ghost" size="small" onClick={() => pickKeyword('그래프')}>
                전체 보기
              </Button>
            </div>
            <div className={page.cardRow}>
              {RECENT_GRAPHS.map((g) => (
                <PromptCard key={g.id} text={g.title} icon={g.icon} />
              ))}
            </div>
          </div>
        )}
      </section>

      <div className={page.disclaimerGap}>
        <Disclaimer />
      </div>
    </div>
  )
}
