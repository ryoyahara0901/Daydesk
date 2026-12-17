import { colorLabels } from '../../../util'
import styles from './ColorSwatches.module.css'

interface Props {
  name: string
  colors: string[]
  selected: string
  onSelect(color: string): void
}

export const ColorSwatches = ({ name, colors, selected, onSelect }: Props): React.JSX.Element => (
  <ul className={styles.swatches}>
    {colors.map((color) => (
      <li key={color}>
        <label className={`${styles.swatch} ${color}`} title={colorLabels[color]}>
          <input
            type="radio"
            name={name}
            aria-label={colorLabels[color]}
            checked={selected === color}
            onChange={() => onSelect(color)}
          />
        </label>
      </li>
    ))}
  </ul>
)
