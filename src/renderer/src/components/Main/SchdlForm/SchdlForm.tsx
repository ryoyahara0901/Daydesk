import type { AddSchedule, AddTask, DspSchdl } from '../../../types'
import {
  createDateFormatStr,
  createDisplayTimeStr,
  createLongDateStr,
  hasScheduleConflict
} from '../../../util'
import styles from './SchdlForm.module.css'
import { Text } from './FormParts/Text'
import { ColorSwatches } from '../../common/ColorSwatches/ColorSwatches'
import { TimePicker } from '../../common/TimePicker/TimePicker'
import { useState } from 'react'

interface Props {
  trgtDate: Date
  setIsSchdlAddable(bool: boolean): void
  dropedData: AddSchedule | AddTask | null
  colors: string[]
  dspSchdls: DspSchdl[]
  setDspSchdls(schdls: DspSchdl[]): void
  /** 予定の追加が確定したときに呼ばれる */
  onAdded?(): void
}

export const SchdlForm = (props: Props): React.JSX.Element => {
  const { trgtDate, setIsSchdlAddable, dropedData, colors, dspSchdls, setDspSchdls, onAdded } =
    props

  const [title, setTitle] = useState<string>(dropedData!.title)
  const [note, setNote] = useState<string>('')
  const [color, setColor] = useState(dropedData!.color)
  const [startDate, setStartDate] = useState(new Date(Date.UTC(2004, 8, 1, 0, 0, 0, 0)))
  const [endDate, setEndDate] = useState(new Date(Date.UTC(2004, 8, 1, 0, 0, 0, 0)))
  const [durationStr, setDurationStr] = useState<string>('')
  const [titleError, setTitleError] = useState(false)
  const [durationError, setDurationError] = useState(false)
  const [timeError, setTimeError] = useState(false)

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>): void => {
    e.preventDefault()

    const durationMin = Number(durationStr)
    const titleHasError = !title.trim()
    const durationHasError = !durationMin

    setTitleError(titleHasError)
    setDurationError(durationHasError)

    if (titleHasError || durationHasError) return

    const newSchdl = {
      id: crypto.randomUUID(),
      title: title,
      note: note,
      color: color,
      date: createDateFormatStr(trgtDate),
      startAt: createDisplayTimeStr(startDate),
      endAt: createDisplayTimeStr(endDate),
      durationMin: durationMin,
      isStraddle: false
    }

    const timeHasError = hasScheduleConflict(newSchdl, dspSchdls)
    if (timeHasError) {
      setTimeError(timeHasError)
      return
    }

    // 条件ここまで

    const newSchdls = [...dspSchdls, newSchdl]
    setDspSchdls(newSchdls)
    onAdded?.()
    setIsSchdlAddable(false)
  }

  return (
    <section>
      <div className="mask" onClick={() => setIsSchdlAddable(false)}></div>
      <form className={`form ${styles.layout}`} onSubmit={handleSubmit}>
        <h2 className={styles.title}>{createLongDateStr(trgtDate)}に予定を追加</h2>
        <Text text={title} textSetter={setTitle} isRequired={true} isText={true}>
          タイトル
        </Text>
        <Text text={note} textSetter={setNote} isRequired={false} isText={false}>
          メモ
        </Text>
        <section className={styles.field}>
          <p className="formTitle">色</p>
          <ColorSwatches
            name="schdlFormColor"
            colors={colors}
            selected={color}
            onSelect={setColor}
          />
        </section>
        <section className={styles.field}>
          <p className="formTitle requiredAlert">時間</p>
          <TimePicker
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
            durationStr={durationStr}
            setDurationStr={setDurationStr}
          />
        </section>
        <footer className={styles.footer}>
          <div className={styles.errors}>
            {titleError && <p className="error">タイトルを入力してください。</p>}
            {durationError && <p className="error">開始と終了の時間を設定してください。</p>}
            {timeError && <p className="error">ほかの予定と時間が重なっています。</p>}
          </div>
          <button type="button" className="btn" onClick={() => setIsSchdlAddable(false)}>
            キャンセル
          </button>
          <button className="btn btnPrimary">追加</button>
        </footer>
      </form>
    </section>
  )
}
