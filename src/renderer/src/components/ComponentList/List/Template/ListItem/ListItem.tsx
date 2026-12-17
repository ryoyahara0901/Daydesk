import { createPortal } from 'react-dom'
import type { AddTemplate } from '../../../../../types'
import { Part } from '../../Part/Part'
import { useState } from 'react'
import { ItemDetail } from './ItemDetail/ItemDetail'

interface Props {
  MIMEType: string
  template: AddTemplate
  setModifiedTemplate(addTemplateOrNull: AddTemplate | null): void
  setIsTemplateAddable(bool: boolean): void
}

export const ListItem = (props: Props): React.JSX.Element => {
  const { MIMEType, template, setModifiedTemplate, setIsTemplateAddable } = props

  const [canShowDetails, setCanShowDetails] = useState(false)

  return (
    <li>
      <Part
        title={template.title}
        MIMEType={MIMEType}
        data={template}
        onClick={() => setCanShowDetails(true)}
      />
      {canShowDetails &&
        createPortal(
          <ItemDetail
            template={template}
            setCanShowDetails={setCanShowDetails}
            setModifiedTemplate={setModifiedTemplate}
            setIsTemplateAddable={setIsTemplateAddable}
          />,
          document.body
        )}
    </li>
  )
}
