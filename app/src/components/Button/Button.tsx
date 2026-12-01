import type { ButtonHTMLAttributes } from 'react'
import { Icon, type IconName } from '../Icon/Icon'
import styles from './Button.module.css'

export type ButtonType = 'main' | 'alternative' | 'outlined' | 'ghost'
export type ButtonSize = 'medium' | 'small'

type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> & {
  variant?: ButtonType
  size?: ButtonSize
  iconLeft?: IconName
  iconRight?: IconName
  /** 아이콘 전용 버튼 — aria-label 필수 */
  iconOnly?: boolean
  htmlType?: 'button' | 'submit' | 'reset'
}

/** Figma Button (3:557) — Type × Size × State × Icon only */
export function Button({
  variant = 'main',
  size = 'medium',
  iconLeft,
  iconRight,
  iconOnly = false,
  htmlType = 'button',
  className,
  children,
  ...rest
}: ButtonProps) {
  const cls = [styles.button, styles[variant], styles[size], iconOnly && styles.iconOnly, className]
    .filter(Boolean)
    .join(' ')

  return (
    <button type={htmlType} className={cls} {...rest}>
      {iconLeft && <Icon name={iconLeft} />}
      {!iconOnly && children != null && (
        <span className={size === 'medium' ? 't-body-m' : 't-body-s'}>{children}</span>
      )}
      {iconRight && <Icon name={iconRight} />}
    </button>
  )
}
