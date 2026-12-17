import type { AddTemplateSchdl, ConfirmTexts } from '../../../../../../../../types'
import { EventCard } from '../../../../../../../common/EventCard/EventCard'

interface Props {
  schdl: AddTemplateSchdl
  addTemplateSchdls: AddTemplateSchdl[]
  setAddTemplateSchdls(schdls: AddTemplateSchdl[]): void
  confirm(texts: ConfirmTexts): Promise<boolean>
}

export const ScheduleItem = (props: Props): React.JSX.Element => {
  const { schdl, addTemplateSchdls, setAddTemplateSchdls, confirm } = props

  const handleDelSchdl = async (): Promise<void> => {
    if (
      !(await confirm({
        title: '削除',
        sentence: `「${schdl.title}」を削除しますか？`,
        note: ''
      }))
    )
      return

    const newAddTemplateSchdls = addTemplateSchdls.filter((el) => el.id !== schdl.id)
    setAddTemplateSchdls(newAddTemplateSchdls)
  }

  return (
    <li title="クリックで削除">
      <EventCard
        title={schdl.title}
        note={schdl.note}
        color={schdl.color}
        startAt={schdl.startAt}
        endAt={schdl.endAt}
        onClick={handleDelSchdl}
      />
    </li>
  )
}
