import styles from './Header.module.css'
import { leftMainStates, type LeftMainState } from '../../types'
import { createLongDateStr } from '../../util'
import { Icon } from '../common/Icon/Icon'

const views = [
  { value: leftMainStates.schedule, icon: 'calendar', label: '予定' },
  { value: leftMainStates.todo, icon: 'list', label: 'Todo' },
  { value: leftMainStates.memo, icon: 'pen', label: 'メモ' }
] as const

interface Props {
  setTrgtMon(date: Date): void
  trgtDate: Date
  setTrgtDate(date: Date): void
  today: Date
  leftMainState: LeftMainState
  setLeftMainState(state: LeftMainState): void
  isAddOpen: boolean
  setIsAddOpen(bool: boolean): void
}

export const Header = (props: Props): React.JSX.Element => {
  const {
    setTrgtMon,
    trgtDate,
    setTrgtDate,
    today,
    leftMainState,
    setLeftMainState,
    isAddOpen,
    setIsAddOpen
  } = props

  const handlePrevDateBtn = (): void => {
    const newTrgtDate = new Date(
      trgtDate.getFullYear(),
      trgtDate.getMonth(),
      trgtDate.getDate() - 1
    )
    setTrgtDate(newTrgtDate)
    setTrgtMon(newTrgtDate)
  }

  const handleTodayBtn = (): void => {
    setTrgtMon(new Date(today.getFullYear(), today.getMonth(), 1))
    setTrgtDate(today)
  }

  const handleNextDateBtn = (): void => {
    const newTrgtDate = new Date(
      trgtDate.getFullYear(),
      trgtDate.getMonth(),
      trgtDate.getDate() + 1
    )
    setTrgtDate(newTrgtDate)
    setTrgtMon(newTrgtDate)
  }

  return (
    <header className={styles.header}>
      <h1 className={styles.title}>
        {createLongDateStr(trgtDate)}
        <span className={styles.year}>{trgtDate.getFullYear()}年</span>
      </h1>
      <div className={styles.views}>
        {views.map(({ value, icon, label }) => (
          <button
            key={value}
            type="button"
            className={styles.view}
            aria-pressed={leftMainState === value}
            onClick={() => setLeftMainState(value)}
          >
            <span className={`${styles.viewIcon} ${styles[value]}`}>
              <Icon name={icon} size={14} />
            </span>
            {label}
          </button>
        ))}
      </div>
      <div className={styles.dates}>
        <button type="button" className="btn" aria-label="前の日" onClick={handlePrevDateBtn}>
          <Icon name="left" />
        </button>
        <button type="button" className="btn" onClick={handleTodayBtn}>
          今日
        </button>
        <button type="button" className="btn" aria-label="次の日" onClick={handleNextDateBtn}>
          <Icon name="right" />
        </button>
      </div>
      <button
        type="button"
        className={styles.listToggle}
        aria-label="部品一覧を表示"
        title={isAddOpen ? '部品一覧を閉じる' : '部品一覧を開く'}
        aria-pressed={isAddOpen}
        onClick={() => setIsAddOpen(!isAddOpen)}
      >
        <Icon name="tray" />
      </button>
    </header>
  )
}
