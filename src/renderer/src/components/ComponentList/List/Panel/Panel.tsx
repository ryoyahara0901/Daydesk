import type { AddAny, ConfirmTexts } from '../../../../types'
import { TrushCan } from '../TrushCan/TrushCan'
import styles from './Panel.module.css'

interface Props<T extends AddAny> {
  /** 部品を追加するフォームやボタン */
  form: React.ReactNode
  MIMEType: string
  lists: T[]
  setter(lists: T[]): void
  confirm(texts: ConfirmTexts): Promise<boolean>
  children: React.ReactNode
}

export const Panel = <T extends AddAny>(props: Props<T>): React.JSX.Element => {
  const { form, MIMEType, lists, setter, confirm, children } = props

  return (
    <section className={styles.panel}>
      <header className={styles.header}>
        {form}
        <TrushCan MIMEType={MIMEType} lists={lists} setter={setter} confirm={confirm} />
      </header>
      <ul className={styles.parts}>{children}</ul>
    </section>
  )
}
