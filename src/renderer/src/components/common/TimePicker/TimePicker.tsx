import { useEffect, useState } from 'react'
import type { OperatedTime } from '../../../types'
import {
  calcFormDurationMinStr,
  createDurationStr,
  updateFormHour,
  updateFormMin
} from '../../../util'
import { TimeInput } from './TimeInput'
import styles from './TimePicker.module.css'

interface Props {
  startDate: Date
  setStartDate(date: Date | ((old: Date) => Date)): void
  endDate: Date
  setEndDate(date: Date | ((old: Date) => Date)): void
  durationStr: string
  setDurationStr(durStr: string | ((durStr: string) => string)): void
}

const steps = [
  { label: '−5h', update: updateFormHour, amount: -5 },
  { label: '−1h', update: updateFormHour, amount: -1 },
  { label: '−5m', update: updateFormMin, amount: -5 },
  { label: '+5m', update: updateFormMin, amount: 5 },
  { label: '+1h', update: updateFormHour, amount: 1 },
  { label: '+5h', update: updateFormHour, amount: 5 }
]

export const TimePicker = (props: Props): React.JSX.Element => {
  const { startDate, setStartDate, endDate, setEndDate, durationStr, setDurationStr } = props

  const [operatedTime, setOperatedTime] = useState<OperatedTime>('start')

  useEffect(() => {
    calcFormDurationMinStr(startDate, endDate, setDurationStr)
  }, [startDate, endDate, setDurationStr])

  const setOperatedDate = operatedTime === 'start' ? setStartDate : setEndDate

  return (
    <section className={styles.container}>
      <div className={styles.times}>
        <TimeInput
          label="開始"
          date={startDate}
          setDate={setStartDate}
          isOperated={operatedTime === 'start'}
          onFocus={() => setOperatedTime('start')}
        />
        <TimeInput
          label="終了"
          date={endDate}
          setDate={setEndDate}
          isOperated={operatedTime === 'end'}
          onFocus={() => setOperatedTime('end')}
        />
        <p className={styles.duration}>{createDurationStr(Number(durationStr))}</p>
      </div>
      <div className={styles.steps}>
        {steps.map(({ label, update, amount }) => (
          <button
            key={label}
            type="button"
            className={`${styles.step} ${amount > 0 ? styles.plus : styles.minus}`}
            onClick={(e) => update(e, amount, setOperatedDate)}
          >
            {label}
          </button>
        ))}
      </div>
    </section>
  )
}
