import styles from './Confirm.module.css'

interface Props {
  title: string
  sentence: string
  note?: string
  onOk(): void
  onCancel(): void
}

export function Confirm(props: Props): React.JSX.Element {
  const { title, sentence, note, onOk, onCancel } = props

  return (
    <>
      <div className={`mask ${styles.mask}`}></div>
      <div className={`form ${styles.container}`}>
        <h2 className={styles.title}>{title}</h2>
        <p>{sentence}</p>
        {note && <p className={styles.note}>{note}</p>}
        <footer className={styles.btns}>
          <button type="button" className="btn" onClick={onCancel}>
            キャンセル
          </button>
          <button type="button" className="btn btnPrimary" onClick={onOk}>
            OK
          </button>
        </footer>
      </div>
    </>
  )
}
