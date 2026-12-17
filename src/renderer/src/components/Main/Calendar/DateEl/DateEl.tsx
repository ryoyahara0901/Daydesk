import type { DateData } from '../../../../types'
import styles from './DateEl.module.css'

interface Props {
  dateData: DateData
  trgtDate: Date
  setTrgtDate(date: Date): void
  schdlLength: number
  todoLength: number
}

export const DateEl = ({
  dateData,
  trgtDate,
  setTrgtDate,
  schdlLength,
  todoLength
}: Props): React.JSX.Element => {
  const { year, month, date, isToday, isSun, isSat, isThisMonth } = dateData

  const dateObj = new Date(year, month, date)

  const isTrgtDate = dateObj.getTime() === trgtDate.getTime()
  const counts = [
    schdlLength > 0 && `予定${schdlLength}件`,
    todoLength > 0 && `Todo${todoLength}件`
  ].filter(Boolean)

  const className = [
    styles.date,
    isToday && styles.isToday,
    isSun && styles.isSun,
    isSat && styles.isSat,
    !isThisMonth && styles.isOtherMonth,
    isTrgtDate && styles.isTrgtDate
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <li>
      <button
        type="button"
        className={className}
        aria-label={[`${month + 1}月${date}日`, ...counts].join('、')}
        aria-pressed={isTrgtDate}
        title={counts.join('、')}
        onClick={() => setTrgtDate(dateObj)}
      >
        {date}
        <span className={styles.counts}>
          {schdlLength > 0 && <span className={styles.schdlCount}>{schdlLength}</span>}
          {todoLength > 0 && <span className={styles.todoCount}>{todoLength}</span>}
        </span>
      </button>
    </li>
  )
}
