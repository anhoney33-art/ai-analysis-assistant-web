import { Icon, type IconName } from '../Icon/Icon'
import styles from './PromptCard.module.css'

type PromptCardProps = {
  /** 줄바꿈 위치는 '\n' 으로 지정 */
  text: string
  icon: IconName
  onClick?: () => void
  disabled?: boolean
}

/** Figma Card/Prompt (3:686) — Default / Disabled */
export function PromptCard({ text, icon, onClick, disabled = false }: PromptCardProps) {
  return (
    <button type="button" className={styles.card} onClick={onClick} disabled={disabled}>
      <span className={`t-label-s ${styles.text}`}>{text}</span>
      <Icon name={icon} />
    </button>
  )
}
