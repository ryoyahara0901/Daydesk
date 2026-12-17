import styles from './Form.module.css'
import {
  modeValue,
  type AddSchedule,
  type AddMode,
  type AddTask,
  type AddTemplate,
  type AddTemplateSchdl,
  type AddTemplateTodo,
  type AddTodo,
  ConfirmTexts
} from '../../../../../types'
import { TODO_LIMIT } from '../../../../../util'
import { useState, useRef } from 'react'
import { Schedule } from './FormParts/Schedule/Schedule'
import { Title } from './FormParts/Title/Title'
import { Todo } from './FormParts/Todo/Todo'
import { AddList } from './FormParts/AddList/AddList'

interface Props {
  setIsTemplateAddable(bool: boolean): void
  addTodos: AddTodo[]
  addSchedules: AddSchedule[]
  addTasks: AddTask[]
  addTemplates: AddTemplate[]
  setAddTemplates(addTemplates: AddTemplate[]): void
  modifiedTemplate: AddTemplate | null
  setModifiedTemplate(addTemplateOrNull: AddTemplate | null): void
  confirm(texts: ConfirmTexts): Promise<boolean>
}

export const Form = (props: Props): React.JSX.Element => {
  const {
    setIsTemplateAddable,
    addTodos,
    addSchedules,
    addTasks,
    addTemplates,
    setAddTemplates,
    modifiedTemplate,
    setModifiedTemplate,
    confirm
  } = props

  const [titleValue, setTitleValue] = useState(modifiedTemplate ? modifiedTemplate.title : '')
  const [titleError, setTitleError] = useState(false)
  const [contentError, setContentError] = useState(false)
  const [durationError, setDurationError] = useState(false)
  const [timeConflictError, setTimeConflictError] = useState(false)
  const [todosLimitError, setTodosLimitError] = useState(false)
  const [timeStraddleError, setTimeStraddleError] = useState(false)
  const [modes, setModes] = useState<AddMode[]>(() => {
    const nameAttr = 'add-template-mode-btn'
    return [
      {
        id: crypto.randomUUID(),
        name: nameAttr,
        textContent: 'Todo',
        value: modeValue.todo,
        isChecked: true
      },
      {
        id: crypto.randomUUID(),
        name: nameAttr,
        textContent: '予定',
        value: modeValue.schedule,
        isChecked: false
      },
      {
        id: crypto.randomUUID(),
        name: nameAttr,
        textContent: 'タスク',
        value: modeValue.task,
        isChecked: false
      },
      {
        id: crypto.randomUUID(),
        name: nameAttr,
        textContent: 'テンプレート',
        value: modeValue.template,
        isChecked: false
      }
    ]
  })

  const [noteValue, setNoteValue] = useState('')
  const [startDate, setStartDate] = useState(new Date(Date.UTC(2004, 8, 1, 0, 0, 0, 0)))
  const [endDate, setEndDate] = useState(new Date(Date.UTC(2004, 8, 1, 0, 0, 0, 0)))
  const [durationStr, setDurationStr] = useState('')
  const [addTemplateTodos, setAddTemplateTodos] = useState<AddTemplateTodo[]>(() =>
    modifiedTemplate ? modifiedTemplate.todo : []
  )
  const [addTemplateSchdls, setAddTemplateSchdls] = useState<AddTemplateSchdl[]>(() =>
    modifiedTemplate ? modifiedTemplate.schdl : []
  )
  const inputRef = useRef<HTMLInputElement>(null)

  const resetAllErrorMessage = (): void => {
    setTitleError(false)
    setContentError(false)
    setDurationError(false)
    setTimeConflictError(false)
    setTodosLimitError(false)
    setTimeStraddleError(false)
  }

  const handleClickMask = (): void => {
    setIsTemplateAddable(false)
    setModifiedTemplate(null)
  }

  const resetInput = (): void => {
    setTitleValue('')
    inputRef.current!.focus()
  }
  const handleSubmitButton = (e: React.SubmitEvent<HTMLFormElement>): void => {
    e.preventDefault()

    const newTemplate = {
      id: modifiedTemplate ? modifiedTemplate.id : crypto.randomUUID(),
      title: titleValue,
      todo: addTemplateTodos,
      schdl: addTemplateSchdls,
      isTodoTemplate: addTemplateSchdls.length === 0 ? true : false,
      isSchdlTemplate: addTemplateTodos.length === 0 ? true : false
    }
    const contentHasError = newTemplate.isSchdlTemplate && newTemplate.isTodoTemplate
    const titleHasError = titleValue.trim() === ''
    setContentError(contentHasError)
    setTitleError(titleHasError)
    if (titleHasError || contentHasError) return

    const newAddTemplates = modifiedTemplate
      ? addTemplates.map((template) => (template.id === newTemplate.id ? newTemplate : template))
      : [...addTemplates, newTemplate]

    setAddTemplates(newAddTemplates)
    setIsTemplateAddable(false)
    setModifiedTemplate(null)
    resetInput()
  }

  return (
    <section>
      <div className="mask" onClick={handleClickMask}></div>
      <form className={`form ${styles.layout}`} onSubmit={handleSubmitButton}>
        <Title inputValue={titleValue} setInputValue={setTitleValue} inputRef={inputRef} />
        <section className={styles.contents}>
          <Schedule
            addTemplateTodos={addTemplateTodos}
            setAddTemplateTodos={setAddTemplateTodos}
            addTemplateSchdls={addTemplateSchdls}
            setAddTemplateSchdls={setAddTemplateSchdls}
            noteValue={noteValue}
            startDate={startDate}
            endDate={endDate}
            durationStr={durationStr}
            setDurationError={setDurationError}
            setTimeConflictError={setTimeConflictError}
            setTimeStraddleError={setTimeStraddleError}
            resetAllErrorMessage={resetAllErrorMessage}
            setTodosLimitError={setTodosLimitError}
            confirm={confirm}
          />
          <Todo
            addTemplateTodos={addTemplateTodos}
            setAddTemplateTodos={setAddTemplateTodos}
            addTemplateSchdls={addTemplateSchdls}
            setAddTemplateSchdls={setAddTemplateSchdls}
            noteValue={noteValue}
            startDate={startDate}
            endDate={endDate}
            durationStr={durationStr}
            setDurationError={setDurationError}
            setTimeConflictError={setTimeConflictError}
            setTodosLimitError={setTodosLimitError}
            setTimeStraddleError={setTimeStraddleError}
            resetAllErrorMessage={resetAllErrorMessage}
            confirm={confirm}
          />
          <AddList
            modes={modes}
            setModes={setModes}
            addTodos={addTodos}
            addSchedules={addSchedules}
            addTasks={addTasks}
            addTemplates={addTemplates}
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
            durationStr={durationStr}
            setDurationStr={setDurationStr}
            noteValue={noteValue}
            setNoteValue={setNoteValue}
          />
        </section>
        <footer className={styles.footer}>
          <div className={styles.errors}>
            {titleError && <p className="error">テンプレート名を入力してください。</p>}
            {contentError && <p className="error">予定かTodoを追加してください。</p>}
            {durationError && <p className="error">開始と終了の時間を設定してください。</p>}
            {timeConflictError && <p className="error">ほかの予定と時間が重なっています。</p>}
            {todosLimitError && <p className="error">Todoは{TODO_LIMIT}件までです。</p>}
            {timeStraddleError && <p className="error">日付をまたぐ予定は追加できません。</p>}
          </div>
          <button type="button" className="btn" onClick={handleClickMask}>
            キャンセル
          </button>
          <button className="btn btnPrimary">{modifiedTemplate ? '保存' : '作成'}</button>
        </footer>
      </form>
    </section>
  )
}
