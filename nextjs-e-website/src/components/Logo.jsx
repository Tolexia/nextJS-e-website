import styles from '@/styles/Logo.module.css'

// The wordmark stands on a midsole.
export default function Logo() {
  return (
    <span className={styles.logo}>
      <span>sniky</span>
      <svg viewBox="0 0 100 9" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 1h86c6 0 10-.4 14-1l-1 4c-1 3.400-4 5-8 5H5C2 9 0 7.500 0 5z" />
      </svg>
    </span>
  )
}
