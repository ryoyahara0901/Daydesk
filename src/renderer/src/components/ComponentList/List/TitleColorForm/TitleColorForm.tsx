import { useRef, useState } from 'react'
import { ColorSwatches } from '../../../common/ColorSwatches/ColorSwatches'
import { Icon } from '../../../common/Icon/Icon'
import styles from './TitleColorForm.module.css'

interface Props {
  placeholder: string
  /** 渡さない場合は色の選択を表示しない */
  colors?: string[]
  onAdd(title: string, color: string): void
}

export const TitleColorForm = ({ placeholder, colors, onAdd }: Props): React.JSX.Element => {
  const [inputValue, setInputValue] = useState<string>('')
  const [checkedColor, setCheckedColor] = useState<string>('red')
  const [colorSelectable, setColorSelectable] = useState<boolean>(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>): void => {
    e.preventDefault()
    if (inputValue.trim() !== '') onAdd(inputValue, checkedColor)
    setInputValue('')
    inputRef.current!.focus()
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        type="text"
        name="partTitle"
        aria-label={placeholder}
        placeholder={placeholder}
        value={inputValue}
        onChange={(e) => setInputValue(e.currentTarget.value)}
        ref={inputRef}
        maxLength={15}
        spellCheck={false}
      />
      {colors && (
        <div className={styles.color}>
          <button
            type="button"
            className={`${styles.colorBtn} ${checkedColor}`}
            aria-label="色を選ぶ"
            aria-expanded={colorSelectable}
            onClick={() => setColorSelectable((old) => !old)}
          >
            <span />
          </button>
          {colorSelectable && (
            <>
              <div className={styles.clearMask} onClick={() => setColorSelectable(false)}></div>
              <div className={styles.popup}>
                <ColorSwatches
                  name="partColor"
                  colors={colors}
                  selected={checkedColor}
                  onSelect={setCheckedColor}
                />
              </div>
            </>
          )}
        </div>
      )}
      <button className="btn btnPrimary">
        <Icon name="plus" />
        追加
      </button>
    </form>
  )
}
