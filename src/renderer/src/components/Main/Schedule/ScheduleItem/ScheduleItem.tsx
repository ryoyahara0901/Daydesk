import { useState } from 'react'
import type { ConfirmTexts, DspSchdl } from '../../../../types'
import { createPortal } from 'react-dom'
import { EventCard } from '../../../common/EventCard/EventCard'
import { ItemDetail } from './ItemDetail/ItemDetail'

interface Props {
  schedule: DspSchdl
  colors: string[]
  dspSchdls: DspSchdl[]
  setDspSchdls(schdls: DspSchdl[]): void
  confirm(texts: ConfirmTexts): Promise<boolean>
}

export const ScheduleItem = (props: Props): React.JSX.Element => {
  const { schedule, colors, dspSchdls, setDspSchdls, confirm } = props

  const [showDetails, setShowDetails] = useState(false)

  return (
    <li>
      <EventCard
        title={schedule.title}
        note={schedule.note}
        color={schedule.color}
        startAt={schedule.startAt}
        endAt={schedule.endAt}
        onClick={() => setShowDetails(true)}
      />
      {showDetails &&
        createPortal(
          <ItemDetail
            trgtSchdl={schedule}
            colors={colors}
            setShowDetails={setShowDetails}
            dspSchdls={dspSchdls}
            setDspSchdls={setDspSchdls}
            confirm={confirm}
          />,
          document.body
        )}
    </li>
  )
}
