import { useEffect, useId, useRef, useState } from 'react'
import { Icon, type IconName } from '../Icon/Icon'
import styles from './Select.module.css'

export type SelectOption = { value: string; label: string }

type SelectProps = {
  options: SelectOption[]
  /** 선택값. null 이면 placeholder 표시 */
  value: string | null
  onChange: (value: string) => void
  placeholder: string
  size?: 'medium' | 'small'
  icon?: IconName
  disabled?: boolean
  /** 트리거 모양: 'large' = Radius/Control/Large(14), 'full' = pill */
  shape?: 'large' | 'full'
  align?: 'left' | 'right'
  'aria-label'?: string
}

/** Figma Field/Select (3:765) + Menu/List (3:738) */
export function Select({
  options,
  value,
  onChange,
  placeholder,
  size = 'medium',
  icon,
  disabled = false,
  shape = 'large',
  align = 'left',
  'aria-label': ariaLabel,
}: SelectProps) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const listId = useId()
  const selected = options.find((o) => o.value === value)
  const textCls = size === 'medium' ? 't-body-m' : 't-body-s'

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className={styles.root} ref={rootRef}>
      <button
        type="button"
        className={[styles.trigger, styles[size], styles[shape], open && styles.open].filter(Boolean).join(' ')}
        onClick={() => setOpen((o) => !o)}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={ariaLabel}
      >
        {icon && <Icon name={icon} />}
        <span className={[textCls, selected ? styles.valueText : styles.placeholder].join(' ')}>
          {selected ? selected.label : placeholder}
        </span>
        <Icon name="chevron-down" className={open ? styles.chevronOpen : styles.chevron} />
      </button>

      {open && (
        <ul id={listId} role="listbox" className={[styles.menu, styles[`align-${align}`]].join(' ')}>
          {options.map((o) => {
            const isSel = o.value === (selected?.value ?? options[0]?.value)
            return (
              <li key={o.value} role="option" aria-selected={isSel}>
                <button
                  type="button"
                  className={[styles.item, styles[`item-${size}`], isSel && styles.itemSelected, textCls]
                    .filter(Boolean)
                    .join(' ')}
                  onClick={() => {
                    onChange(o.value)
                    setOpen(false)
                  }}
                >
                  {o.label}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
