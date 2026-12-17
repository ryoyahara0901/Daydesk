import {
  createPrevMonthDates,
  createThisMonthDates,
  createNextMonthDates,
  createDateFormatStr
} from '../../../util'
import styles from './Calendar.module.css'
import { Icon } from '../../common/Icon/Icon'
import { DateEl } from './DateEl/DateEl'
import type { DspTodo, DspSchdl } from '../../../types'

interface Props {
  trgtMon: Date
  setTrgtMon(date: Date): void
  trgtDate: Date
  setTrgtDate(date: Date): void
  dspTodos: DspTodo[]
  dspSchdls: DspSchdl[]
}

export const Calendar = (props: Props): React.JSX.Element => {
  const { trgtMon, setTrgtMon, trgtDate, setTrgtDate, dspTodos, dspSchdls } = props

  const dateDataArr = [
    ...createPrevMonthDates(trgtMon),
    ...createThisMonthDates(trgtMon),
    ...createNextMonthDates(trgtMon)
  ]

  const handlePrev = (): void => {
    const newMonth = new Date(trgtMon.getFullYear(), trgtMon.getMonth() - 1)
    setTrgtMon(newMonth)
  }
  const handleNext = (): void => {
    const newMonth = new Date(trgtMon.getFullYear(), trgtMon.getMonth() + 1)
    setTrgtMon(newMonth)
  }

  const dates = dateDataArr.map((dateData) => {
    const trgtDateFormatStr = createDateFormatStr(dateData.year, dateData.month, dateData.date)

    const trgtSchdlLength = dspSchdls.filter((schdl) => schdl.date === trgtDateFormatStr).length
    const trgtTodoLength = dspTodos.filter((todo) => todo.date === trgtDateFormatStr).length

    return (
      <DateEl
        key={`${dateData.year}-${dateData.month}-${dateData.date}`}
        dateData={dateData}
        trgtDate={trgtDate}
        setTrgtDate={setTrgtDate}
        schdlLength={trgtSchdlLength}
        todoLength={trgtTodoLength}
      />
    )
  })

  return (
    <section aria-label="カレンダー">
      <header className={styles.head}>
        <h2 className={styles.yearMonth}>
          {trgtMon.getFullYear()}年{trgtMon.getMonth() + 1}月
        </h2>
        <button type="button" className="btnIcon" aria-label="前の月" onClick={handlePrev}>
          <Icon name="left" />
        </button>
        <button type="button" className="btnIcon" aria-label="次の月" onClick={handleNext}>
          <Icon name="right" />
        </button>
      </header>
      <ul className={styles.grid}>
        <li className={styles.sun}>日</li>
        <li>月</li>
        <li>火</li>
        <li>水</li>
        <li>木</li>
        <li>金</li>
        <li className={styles.sat}>土</li>
        {dates}
      </ul>
    </section>
  )
}
