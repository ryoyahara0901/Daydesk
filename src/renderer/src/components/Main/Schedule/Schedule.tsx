import React, { useState } from 'react'
import type {
  AddSchedule,
  AddTask,
  DspSchdl,
  DspTodo,
  AddTemplateTodo,
  AddTemplateSchdl,
  ConfirmTexts
} from '../../../types'
import {
  TODO_LIMIT,
  checkTimeConflict,
  convertTimeStrIntoDurationMin,
  createDateFormatStr,
  createWeekdayStr
} from '../../../util'
import styles from './Schedule.module.css'
import { SchdlForm } from '../SchdlForm/SchdlForm'
import { Icon } from '../../common/Icon/Icon'
import { ScheduleItem } from './ScheduleItem/ScheduleItem'

interface Props {
  /** 選択中の日付の列かどうか */
  isSelected?: boolean
  trgtDate: Date
  trgtSchdls: DspSchdl[]
  dspTodos: DspTodo[]
  setDspTodos(dspTodos: DspTodo[]): void
  dspSchdls: DspSchdl[]
  setDspSchdls(schdls: DspSchdl[]): void
  colors: string[]
  confirm(texts: ConfirmTexts): Promise<boolean>
}

export const Schedule = (props: Props): React.JSX.Element => {
  const {
    isSelected,
    trgtDate,
    trgtSchdls,
    dspTodos,
    setDspTodos,
    dspSchdls,
    setDspSchdls,
    colors,
    confirm
  } = props

  const [isSchdlAddable, setIsSchdlAddable] = useState(false)
  const [dropedData, setDropedData] = useState<AddSchedule | AddTask | null>(null)
  const [isTaskDroped, setIsTaskDroped] = useState(false)
  const [todoError, setTodoError] = useState(false)
  const [conflictError, setConflictError] = useState(false)

  const dateStr = `${trgtDate.getMonth() + 1}/${trgtDate.getDate()}`

  const handleClickAllDel = async (): Promise<void> => {
    if (
      !(await confirm({
        title: '削除',
        sentence: `${createDateFormatStr(trgtDate)}のすべてのスケジュールを削除しますか？`,
        note: ''
      }))
    )
      return

    const newDspSchdls = dspSchdls.filter((schdl) => schdl.date !== createDateFormatStr(trgtDate))
    setDspSchdls(newDspSchdls)
  }

  const sortTrgtSchdls = [...trgtSchdls].sort((a, b) => {
    return convertTimeStrIntoDurationMin(a.startAt) - convertTimeStrIntoDurationMin(b.startAt)
  })
  const scheduleItems = sortTrgtSchdls.map((schedule) => {
    return (
      <ScheduleItem
        key={schedule.id}
        schedule={schedule}
        colors={colors}
        dspSchdls={dspSchdls}
        setDspSchdls={setDspSchdls}
        confirm={confirm}
      />
    )
  })

  // タスクのTodoは、予定の追加が確定してから登録する(キャンセル時に残さないため)
  const addTodoOfTask = (): void => {
    setDspTodos([
      ...dspTodos,
      {
        id: crypto.randomUUID(),
        date: createDateFormatStr(trgtDate),
        title: dropedData!.title,
        isComplete: false
      }
    ])
  }

  const handleDropSchdl = async (e: React.DragEvent<HTMLElement>): Promise<void> => {
    setTodoError(false)
    setConflictError(false)
    const types = Array.from(e.dataTransfer.types)
    const addType = types.find((type) => type.startsWith('add/'))
    if (!addType) return

    const kind = addType.slice(4)
    if (kind === 'todo') return
    const data = JSON.parse(e.dataTransfer.getData(addType))

    if (kind === 'task') {
      const trgtTodos = dspTodos.filter((todo) => todo.date === createDateFormatStr(trgtDate))
      if (trgtTodos.length >= TODO_LIMIT) {
        setTodoError(true)
        return
      }
    }
    if (['schedule', 'task'].includes(kind)) {
      setDropedData(data)
      setIsTaskDroped(kind === 'task')
      setIsSchdlAddable(true)
    }
    if (kind === 'template') {
      const dspTodosFromTemplate = data.todo.map((el: AddTemplateTodo) => ({
        ...el,
        id: crypto.randomUUID(),
        date: createDateFormatStr(trgtDate),
        isComplete: false
      }))
      const dspSchdlsFromTemplate = data.schdl.map((el: AddTemplateSchdl) => ({
        ...el,
        id: crypto.randomUUID(),
        date: createDateFormatStr(trgtDate),
        isStraddle: false
      }))
      const dspTodosExceptTrgtDate = dspTodos.filter(
        (el: DspTodo) => el.date !== createDateFormatStr(trgtDate)
      )
      const dspSchdlsExceptTrgtDate = dspSchdls.filter(
        (el: DspSchdl) => el.date !== createDateFormatStr(trgtDate)
      )

      const newDspTodos = [...dspTodosFromTemplate, ...dspTodosExceptTrgtDate]
      const newDspSchdls = [...dspSchdlsExceptTrgtDate, ...dspSchdlsFromTemplate]

      const straddleSchdl = trgtSchdls.find((schdl) => schdl.isStraddle === true)
      const conflict = straddleSchdl
        ? checkTimeConflict(straddleSchdl, dspSchdlsFromTemplate, [])
        : false

      if (conflict) {
        setConflictError(true)
        return
      } else if (data.isTodoTemplate) {
        if (
          !(await confirm({
            title: '上書き',
            sentence: `${createDateFormatStr(trgtDate)}のTodoリストを上書きしますか？`,
            note: '(スケジュールは上書きされません。)'
          }))
        )
          return
        setDspTodos(newDspTodos)
        return
      } else if (data.isSchdlTemplate) {
        if (
          !(await confirm({
            title: '上書き',
            sentence: `${createDateFormatStr(trgtDate)}のスケジュールを上書きしますか？`,
            note: '(Todoは上書きされません。)'
          }))
        )
          return
        setDspSchdls(newDspSchdls)
        return
      } else {
        if (
          !(await confirm({
            title: '上書き',
            sentence: `${createDateFormatStr(trgtDate)}のすべてのタスクを上書きしますか？`,
            note: ''
          }))
        )
          return
        setDspTodos(newDspTodos)
        setDspSchdls(newDspSchdls)
      }
    }
  }

  return (
    <section
      className={`${styles.schedule} ${isSelected ? styles.selected : ''}`}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDropSchdl}
    >
      <header className={styles.header}>
        <h2 className={styles.date}>
          {dateStr}
          <span>{createWeekdayStr(trgtDate)}</span>
        </h2>
        <button
          type="button"
          className="btnIcon"
          aria-label={`${dateStr}の予定をすべて削除`}
          title="すべて削除"
          onClick={handleClickAllDel}
        >
          <Icon name="trash" />
        </button>
      </header>
      {todoError && <p className="error">Todoは1日{TODO_LIMIT}件までです。</p>}
      {conflictError && <p className="error">前日から続く予定と時間が重なっています。</p>}
      {scheduleItems.length === 0 ? (
        <p className={styles.empty}>予定はありません</p>
      ) : (
        <ul className={styles.items}>{scheduleItems}</ul>
      )}
      {isSchdlAddable && (
        <SchdlForm
          trgtDate={trgtDate}
          setIsSchdlAddable={setIsSchdlAddable}
          dropedData={dropedData}
          colors={colors}
          dspSchdls={dspSchdls}
          setDspSchdls={setDspSchdls}
          onAdded={isTaskDroped ? addTodoOfTask : undefined}
        />
      )}
    </section>
  )
}
