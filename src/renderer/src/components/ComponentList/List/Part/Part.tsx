import styles from './Part.module.css'

interface Props {
  title: string
  color?: string
  MIMEType: string
  data: object
  onClick?(): void
}

/** ドラッグして日付やテンプレートに追加できる部品 */
export const Part = ({ title, color, MIMEType, data, onClick }: Props): React.JSX.Element => (
  <div
    className={`raised ${styles.part} ${onClick ? styles.clickable : ''} ${color ?? ''}`}
    draggable
    onDragStart={(e) => e.dataTransfer.setData(MIMEType, JSON.stringify(data))}
    {...(onClick && {
      role: 'button',
      tabIndex: 0,
      onClick,
      onKeyDown: (e: React.KeyboardEvent) => e.key === 'Enter' && onClick()
    })}
  >
    {color && <span className={styles.dot} />}
    {title}
  </div>
)
