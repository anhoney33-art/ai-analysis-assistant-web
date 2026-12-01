import { useNavigate } from 'react-router-dom'
import { Button } from '../components/Button/Button'
import { Disclaimer } from '../layouts/AppLayout'
import page from './page.module.css'
import styles from './GuidePage.module.css'

/**
 * 가이드 — Figma 시안 없음(W-03 승인으로 경로만 분리).
 * 시안 확정 전까지 기존 토큰·컴포넌트만으로 구성한 임시 화면.
 */
export function GuidePage() {
  const navigate = useNavigate()
  return (
    <div className={page.page}>
      <section className={page.content} aria-labelledby="guide-title">
        <h1 id="guide-title" className={`t-h1 gradient-heading ${styles.title}`}>
          가이드
        </h1>
        <p className={`t-body-m ${page.subtext} ${styles.subtext}`}>
          {'사용 가이드는 준비 중이에요\n홈에서 바로 질문을 시작해 보세요'}
        </p>
        <div className={styles.action}>
          <Button variant="outlined" size="small" iconRight="arrow-right" onClick={() => navigate('/')}>
            홈으로 가기
          </Button>
        </div>
      </section>
      <div className={page.disclaimerGap}>
        <Disclaimer />
      </div>
    </div>
  )
}
