import { useState } from 'react'
import type { Memo } from '../../../types'
import styles from './MemoArea.module.css'
import { createDateFormatStr } from '../../../util'

interface Props {
  trgtDate: Date
  memos: Memo[]
  setMemos(memos: Memo[]): void
}

export const MemoArea = ({ trgtDate, memos, setMemos }: Props): React.JSX.Element => {
  const trgtDateStr = createDateFormatStr(trgtDate)

  const [memo, setMemo] = useState(memos.find((el) => el.date === trgtDateStr)?.memo ?? '')

  const dateStr = `${trgtDate.getMonth() + 1}/${trgtDate.getDate()}`

  // 日付や画面を切り替えても消えないよう、入力のたびに保存する
  const handleInputMemo = (e: React.InputEvent<HTMLTextAreaElement>): void => {
    const inputValue = e.currentTarget.value
    setMemo(inputValue)

    const id = memos.find((el) => el.date === trgtDateStr)?.id ?? crypto.randomUUID()
    const newMemos = memos.filter((el) => el.date !== trgtDateStr)
    if (inputValue.trim() !== '') newMemos.push({ id, date: trgtDateStr, memo: inputValue })
    setMemos(newMemos)
  }

  return (
    <section className={styles.container}>
      <h2 className={styles.title}>{dateStr}</h2>
      <textarea
        className={styles.memo}
        name="dailyMemo"
        aria-label={`${dateStr}のメモ`}
        maxLength={500}
        value={memo}
        onInput={handleInputMemo}
        spellCheck={false}
      ></textarea>
    </section>
  )
}
