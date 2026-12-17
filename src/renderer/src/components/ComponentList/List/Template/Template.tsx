import { useState } from 'react'
import type { AddSchedule, AddTask, AddTemplate, AddTodo, ConfirmTexts } from '../../../../types'
import { Icon } from '../../../common/Icon/Icon'
import { Panel } from '../Panel/Panel'
import { Form } from './Form/Form'
import { ListItem } from './ListItem/ListItem'

interface Props {
  addTemplates: AddTemplate[]
  setAddTemplates(addTemplates: AddTemplate[]): void
  colors: string[]
  addTodos: AddTodo[]
  addSchedules: AddSchedule[]
  addTasks: AddTask[]
  confirm(texts: ConfirmTexts): Promise<boolean>
}

export const Template = (props: Props): React.JSX.Element => {
  const { addTemplates, setAddTemplates, addTodos, addSchedules, addTasks, confirm } = props

  const MIMEType = 'add/template'

  const [isTemplateAddable, setIsTemplateAddable] = useState(false)
  const [modifiedTemplate, setModifiedTemplate] = useState<AddTemplate | null>(null)

  const templateItems = addTemplates.map((template) => (
    <ListItem
      key={template.id}
      MIMEType={MIMEType}
      template={template}
      setModifiedTemplate={setModifiedTemplate}
      setIsTemplateAddable={setIsTemplateAddable}
    />
  ))

  return (
    <>
      <Panel
        form={
          <button
            type="button"
            className="btn btnPrimary"
            onClick={() => setIsTemplateAddable(true)}
          >
            <Icon name="plus" />
            テンプレートを作る
          </button>
        }
        MIMEType={MIMEType}
        emptyText="一日の型を作っておきましょう！"
        lists={addTemplates}
        setter={setAddTemplates}
        confirm={confirm}
      >
        {templateItems}
      </Panel>
      {isTemplateAddable && (
        <Form
          key={modifiedTemplate ? modifiedTemplate.id : 'new'}
          setIsTemplateAddable={setIsTemplateAddable}
          addTodos={addTodos}
          addSchedules={addSchedules}
          addTasks={addTasks}
          addTemplates={addTemplates}
          setAddTemplates={setAddTemplates}
          modifiedTemplate={modifiedTemplate}
          setModifiedTemplate={setModifiedTemplate}
          confirm={confirm}
        />
      )}
    </>
  )
}
