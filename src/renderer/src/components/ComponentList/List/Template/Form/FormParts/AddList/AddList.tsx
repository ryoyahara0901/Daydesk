import styles from './AddList.module.css'
import type {
  AddSchedule,
  AddMode,
  AddTask,
  AddTemplate,
  AddTodo
} from '../../../../../../../types'
import { ListContainer } from './ListContainer/ListContainer'
import { Mode } from './Mode/Mode'
import { TimePicker } from '../../../../../../common/TimePicker/TimePicker'

interface Props {
  modes: AddMode[]
  setModes(modes: AddMode[]): void
  addTodos: AddTodo[]
  addSchedules: AddSchedule[]
  addTasks: AddTask[]
  addTemplates: AddTemplate[]
  startDate: Date
  setStartDate(date: Date | ((old: Date) => Date)): void
  endDate: Date
  setEndDate(date: Date | ((old: Date) => Date)): void
  durationStr: string
  setDurationStr(durStr: string | ((durStr: string) => string)): void
  noteValue: string
  setNoteValue(note: string): void
}

export const AddList = (props: Props): React.JSX.Element => {
  const {
    modes,
    setModes,
    addTodos,
    addSchedules,
    addTasks,
    addTemplates,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    durationStr,
    setDurationStr,
    noteValue,
    setNoteValue
  } = props

  return (
    <section>
      <Mode modes={modes} setModes={setModes} />
      <ListContainer
        modes={modes}
        addTodos={addTodos}
        addSchedules={addSchedules}
        addTasks={addTasks}
        addTemplates={addTemplates}
      />
      <section className={styles.settings}>
        <p className={styles.hint}>追加する予定の時間とメモ</p>
        <TimePicker
          startDate={startDate}
          setStartDate={setStartDate}
          endDate={endDate}
          setEndDate={setEndDate}
          durationStr={durationStr}
          setDurationStr={setDurationStr}
        />
        <textarea
          name="temlate-addList-note"
          aria-label="メモ"
          placeholder="メモ"
          value={noteValue}
          onChange={(e) => setNoteValue(e.currentTarget.value)}
          maxLength={120}
          spellCheck={false}
        ></textarea>
      </section>
    </section>
  )
}
