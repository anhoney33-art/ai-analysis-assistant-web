import styles from './EngineStatus.module.css'

type EngineStatusProps = {
  connected: boolean
}

/** Figma Status/Engine (3:693) — Connected / Disconnected */
export function EngineStatus({ connected }: EngineStatusProps) {
  return (
    <div className={styles.status} role="status">
      <span className={[styles.dot, connected ? styles.on : styles.off].join(' ')} aria-hidden="true" />
      <span className="t-label-s">{connected ? '분석 엔진 연결됨' : '분석 엔진 연결 끊김'}</span>
    </div>
  )
}
