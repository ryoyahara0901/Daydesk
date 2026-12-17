import type {
  AddSchedule,
  AddMode,
  AddTask,
  AddTemplate,
  AddTodo
} from '../../../../../../../../types'
import { Part } from '../../../../../Part/Part'
import styles from './ListContainer.module.css'

interface Props {
  modes: AddMode[]
  addTodos: AddTodo[]
  addSchedules: AddSchedule[]
  addTasks: AddTask[]
  addTemplates: AddTemplate[]
}

export const ListContainer = (props: Props): React.JSX.Element => {
  const { modes, addTodos, addSchedules, addTasks, addTemplates } = props

  const mode = modes.find((mode) => mode.isChecked)!.value
  const parts = {
    todo: addTodos,
    schedule: addSchedules,
    task: addTasks,
    template: addTemplates
  }[mode]

  return (
    <ul className={styles.items}>
      {parts.map((part) => (
        <li key={part.id}>
          <Part
            title={part.title}
            color={'color' in part ? part.color : undefined}
            MIMEType={`add-template/${mode}`}
            data={part}
          />
        </li>
      ))}
    </ul>
  )
}
