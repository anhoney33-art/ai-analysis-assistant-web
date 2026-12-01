import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/Button/Button'
import { Composer } from '../components/Composer/Composer'
import { PromptCard } from '../components/PromptCard/PromptCard'
import { PROMPT_POOL, USER_NAME } from '../data/mock'
import { Disclaimer } from '../layouts/AppLayout'
import page from './page.module.css'
import styles from './HomePage.module.css'

const PAGE_SIZE = 4

/** Figma light/AImain (3:487) */
export function HomePage() {
  const navigate = useNavigate()
  const [offset, setOffset] = useState(0)
  const prompts = Array.from({ length: PAGE_SIZE }, (_, i) => PROMPT_POOL[(offset + i) % PROMPT_POOL.length])

  const ask = (question: string) => navigate('/chat', { state: { question } })

  return (
    <div className={page.page}>
      <section className={page.content} aria-labelledby="home-title">
        <h1 id="home-title" className={`t-h1 ${page.heading}`}>
          <span className={page.headingLine}>
            <span className={page.headingPrimary}>안녕하세요,</span>
            <span className="gradient-highlight">{USER_NAME}님</span>
          </span>
          <span className={`gradient-heading ${styles.question}`}>무엇이 궁금하신가요?</span>
        </h1>

        <p className={`t-body-m ${page.subtext} ${styles.subtext}`}>
          {'자주 쓰는 질문을 선택하거나\n직접 질문을 입력해 보세요'}
        </p>

        <div className={`${page.cardRow} ${styles.cards}`}>
          {prompts.map((p) => (
            <PromptCard key={p.text} text={p.text} icon={p.icon} onClick={() => ask(p.text.replace('\n', ' '))} />
          ))}
        </div>

        <div className={styles.refresh}>
          <Button
            variant="ghost"
            size="small"
            iconLeft="refresh-cw"
            onClick={() => setOffset((o) => (o + PAGE_SIZE) % PROMPT_POOL.length)}
          >
            추천 질문 새로고침
          </Button>
        </div>

        <div className={styles.input}>
          <Composer onSubmit={(text) => ask(text)} />
        </div>
      </section>

      <div className={page.disclaimerGap}>
        <Disclaimer />
      </div>
    </div>
  )
}
