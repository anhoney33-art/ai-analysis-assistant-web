import { useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { Button } from '../Button/Button'
import { Select } from '../Select/Select'
import styles from './Composer.module.css'

const MAX_LENGTH = 1000

const SCOPE_OPTIONS = [
  { value: 'all', label: '전체 도메인' },
  { value: 'equipment', label: '설비 데이터' },
  { value: 'material', label: '자재 데이터' },
]

type ComposerProps = {
  onSubmit: (text: string, scope: string) => void
  disabled?: boolean
  /** 외부에서 입력값을 채울 때 (추천 질문 등) */
  value?: string
  onValueChange?: (text: string) => void
}

/** Figma Field/Composer (3:700) — Default / Disabled */
export function Composer({ onSubmit, disabled = false, value, onValueChange }: ComposerProps) {
  const [inner, setInner] = useState('')
  const [scope, setScope] = useState('all')
  const [files, setFiles] = useState<string[]>([])
  const fileRef = useRef<HTMLInputElement>(null)
  const imageRef = useRef<HTMLInputElement>(null)

  const text = value ?? inner
  const setText = (t: string) => (onValueChange ? onValueChange(t) : setInner(t))
  const canSend = !disabled && text.trim().length > 0

  const submit = (e?: FormEvent) => {
    e?.preventDefault()
    if (!canSend) return
    onSubmit(text.trim(), scope)
    setText('')
    setFiles([])
  }

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault()
      submit()
    }
  }

  const addFiles = (list: FileList | null) => {
    if (list) setFiles((prev) => [...prev, ...Array.from(list, (f) => f.name)])
  }

  return (
    <form className={[styles.composer, disabled && styles.disabled].filter(Boolean).join(' ')} onSubmit={submit}>
      <div className={styles.topRow}>
        <label className="sr-only" htmlFor="composer-input">
          질문 입력
        </label>
        <textarea
          id="composer-input"
          className={`t-body-m ${styles.input}`}
          placeholder="무엇이든 물어보세요...."
          value={text}
          maxLength={MAX_LENGTH}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKeyDown}
          disabled={disabled}
        />
        <Select
          options={SCOPE_OPTIONS}
          value={scope}
          onChange={setScope}
          placeholder="전체 도메인"
          icon="layers"
          shape="full"
          align="right"
          disabled={disabled}
          aria-label="검색 범위"
        />
      </div>

      <div className={styles.bottomRow}>
        <div className={styles.actions}>
          <Button variant="ghost" size="small" iconLeft="circle-plus" disabled={disabled} onClick={() => fileRef.current?.click()}>
            파일 첨부
          </Button>
          <Button variant="ghost" size="small" iconLeft="image" disabled={disabled} onClick={() => imageRef.current?.click()}>
            이미지 첨부
          </Button>
          {files.length > 0 && (
            <span className={`t-label-s ${styles.files}`} title={files.join(', ')}>
              첨부 {files.length}개
            </span>
          )}
          <input ref={fileRef} type="file" multiple hidden onChange={(e) => addFiles(e.target.files)} />
          <input ref={imageRef} type="file" accept="image/*" multiple hidden onChange={(e) => addFiles(e.target.files)} />
        </div>

        <div className={styles.send}>
          <span className={`t-body-m ${styles.count}`} aria-live="polite">
            {text.length}/{MAX_LENGTH}
          </span>
          <Button
            variant="main"
            iconOnly
            // W-01 (승인됨): Figma 기본 상태처럼 항상 브랜드색. 빈 값이면 submit()에서 무시
            iconLeft={disabled ? 'arrow-right' : 'arrow-right-inverse'}
            htmlType="submit"
            disabled={disabled}
            aria-disabled={!canSend}
            aria-label="전송"
          />
        </div>
      </div>
    </form>
  )
}
