import type { AddAny, ConfirmTexts } from '../../../../types'
import { Icon } from '../../../common/Icon/Icon'
import styles from './TrushCan.module.css'

interface Props<T extends AddAny> {
  MIMEType: string
  lists: T[]
  setter(lists: T[]): void
  confirm(texts: ConfirmTexts): Promise<boolean>
}

export const TrushCan = <T extends AddAny>(props: Props<T>): React.JSX.Element => {
  const { MIMEType, lists, setter, confirm } = props

  const handleDropTrashCan = async (e: React.DragEvent<HTMLDivElement>): Promise<void> => {
    const trgtEl: AddAny = JSON.parse(e.dataTransfer.getData(MIMEType))

    if (
      !(await confirm({
        title: '削除',
        sentence: `「${trgtEl.title}」を削除しますか？`,
        note: ''
      }))
    )
      return

    const newLists = lists.filter((el) => el.id !== trgtEl.id)
    setter(newLists)
  }

  return (
    <div
      className={styles.trashCan}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDropTrashCan}
    >
      <Icon name="trash" />
      ドロップで削除
    </div>
  )
}
