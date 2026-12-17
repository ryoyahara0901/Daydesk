import { useState } from 'react'
import type { ConfirmTexts, DspSchdl } from '../../../../../types'
import { createDisplayTimeStr, hasScheduleConflict, parseTimeInput } from '../../../../../util'
import { Icon } from '../../../../common/Icon/Icon'
import { ColorSwatches } from '../../../../common/ColorSwatches/ColorSwatches'
import { TimePicker } from '../../../../common/TimePicker/TimePicker'
import { Text } from '../../../SchdlForm/FormParts/Text'
import styles from './ItemDetail.module.css'

interface Props {
  trgtSchdl: DspSchdl
  colors: string[]
  setShowDetails(bool: boolean): void
  dspSchdls: DspSchdl[]
  setDspSchdls(dspSchdls: DspSchdl[]): void
  confirm(texts: ConfirmTexts): Promise<boolean>
}

export const ItemDetail = (props: Props): React.JSX.Element => {
  const { trgtSchdl, colors, setShowDetails, dspSchdls, setDspSchdls, confirm } = props

  // 前日から続く予定は、表示用に開始時刻が0:00へ変えられているため、保存されている元の予定を使う
  const original = dspSchdls.find((schdl) => schdl.id === trgtSchdl.id) ?? trgtSchdl

  const [title, setTitle] = useState(original.title)
  const [color, setColor] = useState(original.color)
  const [date, setDate] = useState(original.date)
  const [startDate, setStartDate] = useState(() => parseTimeInput(original.startAt)!)
  const [endDate, setEndDate] = useState(() => parseTimeInput(original.endAt)!)
  const [durationStr, setDurationStr] = useState(String(original.durationMin))
  const [noteValue, setNoteValue] = useState(original.note)
  const [error, setError] = useState('')

  const handleDelBtn = async (): Promise<void> => {
    if (
      !(await confirm({
        title: '削除',
        sentence: `「${trgtSchdl.title}」を削除しますか？`,
        note: ''
      }))
    )
      return
    const newDspSchdls = dspSchdls.filter((schdl) => schdl.id !== trgtSchdl.id)
    setDspSchdls(newDspSchdls)
    setShowDetails(false)
  }

  const handleSaveBtn = (): void => {
    const newSchdl = {
      ...original,
      title,
      color,
      date,
      startAt: createDisplayTimeStr(startDate),
      endAt: createDisplayTimeStr(endDate),
      durationMin: Number(durationStr),
      note: noteValue
    }

    if (!title.trim()) return setError('タイトルを入力してください。')
    if (!date) return setError('日付を入力してください。')
    if (!newSchdl.durationMin) return setError('開始と終了の時間を設定してください。')
    if (hasScheduleConflict(newSchdl, dspSchdls))
      return setError('ほかの予定と時間が重なっています。')

    setDspSchdls(dspSchdls.map((schdl) => (schdl.id === newSchdl.id ? newSchdl : schdl)))
    setShowDetails(false)
  }

  return (
    <div>
      <div className="mask" onClick={() => setShowDetails(false)}></div>
      <div className={`form ${styles.container}`}>
        <Text text={title} textSetter={setTitle} isRequired={true} isText={true}>
          タイトル
        </Text>
        <label className={styles.field}>
          <span className="formTitle">日付</span>
          <input type="date" value={date} onChange={(e) => setDate(e.currentTarget.value)} />
        </label>
        <section className={styles.field}>
          <p className="formTitle">時間</p>
          <TimePicker
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
            durationStr={durationStr}
            setDurationStr={setDurationStr}
          />
        </section>
        <section className={styles.field}>
          <p className="formTitle">色</p>
          <ColorSwatches
            name="schdlDetailColor"
            colors={colors}
            selected={color}
            onSelect={setColor}
          />
        </section>
        <Text text={noteValue} textSetter={setNoteValue} isRequired={false} isText={false}>
          メモ
        </Text>
        {error && <p className="error">{error}</p>}
        <footer className={styles.footer}>
          <button type="button" className="btn" onClick={handleDelBtn}>
            <Icon name="trash" />
            削除
          </button>
          <button type="button" className="btn" onClick={() => setShowDetails(false)}>
            キャンセル
          </button>
          <button type="button" className="btn btnPrimary" onClick={handleSaveBtn}>
            保存
          </button>
        </footer>
      </div>
    </div>
  )
}
