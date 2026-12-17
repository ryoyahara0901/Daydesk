import type { AddTask, ConfirmTexts } from '../../../../types'
import { Panel } from '../Panel/Panel'
import { Part } from '../Part/Part'
import { TitleColorForm } from '../TitleColorForm/TitleColorForm'

interface Props {
  addTasks: AddTask[]
  setAddTasks(addTasks: AddTask[]): void
  colors: string[]
  confirm(texts: ConfirmTexts): Promise<boolean>
}

export const Task = ({ addTasks, setAddTasks, colors, confirm }: Props): React.JSX.Element => {
  const MIMEType = 'add/task'

  return (
    <Panel
      form={
        <TitleColorForm
          placeholder="タスクの名前"
          colors={colors}
          onAdd={(title, color) =>
            setAddTasks([...addTasks, { id: crypto.randomUUID(), title, color }])
          }
        />
      }
      MIMEType={MIMEType}
      emptyText="よく使うタスクを登録しましょう！"
      lists={addTasks}
      setter={setAddTasks}
      confirm={confirm}
    >
      {addTasks.map((task) => (
        <li key={task.id}>
          <Part title={task.title} color={task.color} MIMEType={MIMEType} data={task} />
        </li>
      ))}
    </Panel>
  )
}
