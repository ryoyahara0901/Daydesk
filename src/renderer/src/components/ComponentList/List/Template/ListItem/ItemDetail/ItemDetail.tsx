import type { AddTemplate } from '../../../../../../types'
import { EventCard } from '../../../../../common/EventCard/EventCard'
import { Icon } from '../../../../../common/Icon/Icon'
import styles from './ItemDetail.module.css'

interface Props {
  template: AddTemplate
  setCanShowDetails(bool: boolean): void
  setModifiedTemplate(addTemplateOrNull: AddTemplate | null): void
  setIsTemplateAddable(bool: boolean): void
}

export const ItemDetail = (props: Props): React.JSX.Element => {
  const { template, setCanShowDetails, setModifiedTemplate, setIsTemplateAddable } = props

  const handleClickModify = (): void => {
    setModifiedTemplate(template)
    setCanShowDetails(false)
    setIsTemplateAddable(true)
  }

  return (
    <>
      <div className="mask" onClick={() => setCanShowDetails(false)}></div>
      <div className={`form ${styles.container}`}>
        <h2 className={styles.title}>{template.title}</h2>
        <div className={styles.content}>
          <section>
            <h3>予定</h3>
            {template.schdl.length === 0 && <p className={styles.nothing}>予定はありません</p>}
            <ul>
              {template.schdl.map((schdl) => (
                <li key={schdl.id}>
                  <EventCard
                    title={schdl.title}
                    note={schdl.note}
                    color={schdl.color}
                    startAt={schdl.startAt}
                    endAt={schdl.endAt}
                  />
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h3>Todo</h3>
            {template.todo.length === 0 && <p className={styles.nothing}>Todoはありません</p>}
            <ul>
              {template.todo.map((todo) => (
                <li key={todo.id} className={styles.todo}>
                  {todo.title}
                </li>
              ))}
            </ul>
          </section>
        </div>
        <footer className={styles.footer}>
          <button type="button" className="btn" onClick={() => setCanShowDetails(false)}>
            閉じる
          </button>
          <button type="button" className="btn btnPrimary" onClick={handleClickModify}>
            <Icon name="pen" />
            編集
          </button>
        </footer>
      </div>
    </>
  )
}
