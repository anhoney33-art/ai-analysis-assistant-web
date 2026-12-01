import toggleDark from '../../assets/icons/toggle-dark.svg'
import toggleDarkDisabled from '../../assets/icons/toggle-dark-disabled.svg'
import toggleLight from '../../assets/icons/toggle-light.svg'
import toggleLightDisabled from '../../assets/icons/toggle-light-disabled.svg'
import styles from './ThemeToggle.module.css'

export type Theme = 'light' | 'dark'

type ThemeToggleProps = {
  theme: Theme
  onChange: (theme: Theme) => void
  disabled?: boolean
}

/** Figma Toggle (3:752) — Mode Light/Dark × State Default/Disabled */
export function ThemeToggle({ theme, onChange, disabled = false }: ThemeToggleProps) {
  const src =
    theme === 'dark'
      ? disabled
        ? toggleDarkDisabled
        : toggleDark
      : disabled
        ? toggleLightDisabled
        : toggleLight

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={() => onChange(theme === 'dark' ? 'light' : 'dark')}
      disabled={disabled}
      role="switch"
      aria-checked={theme === 'dark'}
      aria-label="다크 모드"
    >
      <img src={src} alt="" className={disabled ? styles.imgDisabled : styles.img} />
    </button>
  )
}
