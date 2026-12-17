import { useState } from 'react'
import { createDisplayTimeStr, parseTimeInput } from '../../../util'
import styles from './TimePicker.module.css'

interface Props {
  label: string
  date: Date
  setDate(date: Date): void
  /** ±ボタンの操作対象かどうか */
  isOperated: boolean
  onFocus(): void
}

export const TimeInput = ({
  label,
  date,
  setDate,
  isOperated,
  onFocus
}: Props): React.JSX.Element => {
  // 入力中の文字列と、入力を始める前の時刻。入力中でなければnull
  const [draft, setDraft] = useState<{ text: string; original: Date } | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const text = e.currentTarget.value
    setDraft({ text, original: draft?.original ?? date })

    const parsed = parseTimeInput(text)
    if (parsed) setDate(parsed)
  }

  const handleBlur = (): void => {
    // 時刻として読み取れないまま離れたら、入力前に戻す
    if (draft && !parseTimeInput(draft.text)) setDate(draft.original)
    setDraft(null)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key !== 'Enter' || e.nativeEvent.isComposing) return
    // フォームを送信せず、入力の確定だけを行う
    e.preventDefault()
    e.currentTarget.blur()
  }

  return (
    <label className={`${styles.time} ${isOperated ? styles.isOperated : ''}`}>
      {label}
      <input
        type="text"
        value={draft?.text ?? createDisplayTimeStr(date)}
        maxLength={5}
        spellCheck={false}
        onFocus={(e) => {
          onFocus()
          e.currentTarget.select()
        }}
        onClick={(e) => !draft && e.currentTarget.select()}
        onChange={handleChange}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
      />
    </label>
  )
}
