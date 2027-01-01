import styles from '@/styles/Quantity.module.css'

export default function Quantity({ value, min = 0, max, onChange, label }) {
  return (
    <div className={styles.quantity} role="group" aria-label={`Quantity, ${label}`}>
      <button type="button" aria-label="One less" disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
      <output aria-live="polite">{value}</output>
      <button type="button" aria-label="One more" disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
    </div>
  )
}
