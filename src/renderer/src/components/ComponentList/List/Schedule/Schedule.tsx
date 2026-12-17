import type { AddSchedule, ConfirmTexts } from '../../../../types'
import { Panel } from '../Panel/Panel'
import { Part } from '../Part/Part'
import { TitleColorForm } from '../TitleColorForm/TitleColorForm'

interface Props {
  addSchedules: AddSchedule[]
  setAddSchedules(addSchedules: AddSchedule[]): void
  colors: string[]
  confirm(texts: ConfirmTexts): Promise<boolean>
}

export const Schedule = ({
  addSchedules,
  setAddSchedules,
  colors,
  confirm
}: Props): React.JSX.Element => {
  const MIMEType = 'add/schedule'

  return (
    <Panel
      form={
        <TitleColorForm
          placeholder="予定の名前"
          colors={colors}
          onAdd={(title, color) =>
            setAddSchedules([...addSchedules, { id: crypto.randomUUID(), title, color }])
          }
        />
      }
      MIMEType={MIMEType}
      emptyText="部品を追加しましょう！"
      lists={addSchedules}
      setter={setAddSchedules}
      confirm={confirm}
    >
      {addSchedules.map((schedule) => (
        <li key={schedule.id}>
          <Part title={schedule.title} color={schedule.color} MIMEType={MIMEType} data={schedule} />
        </li>
      ))}
    </Panel>
  )
}
