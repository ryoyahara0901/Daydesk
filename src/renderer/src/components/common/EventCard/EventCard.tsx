import styles from './EventCard.module.css'

interface Props {
  title: string
  note: string
  color: string
  startAt: string
  endAt: string
  /** 指定するとボタンになる */
  onClick?(): void
}

export const EventCard = (props: Props): React.JSX.Element => {
  const { title, note, color, startAt, endAt, onClick } = props

  const className = `${styles.card} ${color}`
  const content = (
    <>
      <span className={styles.time}>
        {startAt} – {endAt}
      </span>
      <span className={styles.title}>{title}</span>
      {note && <span className={styles.note}>{note}</span>}
    </>
  )

  if (!onClick) return <div className={className}>{content}</div>
  return (
    <button type="button" className={`raised ${className}`} onClick={onClick}>
      {content}
    </button>
  )
}
