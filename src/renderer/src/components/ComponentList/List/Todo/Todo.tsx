import type { AddTodo, ConfirmTexts } from '../../../../types'
import { Panel } from '../Panel/Panel'
import { Part } from '../Part/Part'
import { TitleColorForm } from '../TitleColorForm/TitleColorForm'

interface Props {
  addTodos: AddTodo[]
  setAddTodos(addTodos: AddTodo[]): void
  confirm(texts: ConfirmTexts): Promise<boolean>
}

export const Todo = ({ addTodos, setAddTodos, confirm }: Props): React.JSX.Element => {
  const MIMEType = 'add/todo'

  return (
    <Panel
      form={
        <TitleColorForm
          placeholder="Todoの名前"
          onAdd={(title) => setAddTodos([...addTodos, { id: crypto.randomUUID(), title }])}
        />
      }
      MIMEType={MIMEType}
      emptyText="部品を追加しましょう！"
      lists={addTodos}
      setter={setAddTodos}
      confirm={confirm}
    >
      {addTodos.map((todo) => (
        <li key={todo.id}>
          <Part title={todo.title} MIMEType={MIMEType} data={todo} />
        </li>
      ))}
    </Panel>
  )
}
