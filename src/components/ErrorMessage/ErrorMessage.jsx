import styles from './ErrorMessage.module.css'

function ErrorMessage({ onRetry }) {
  return (
    <div className={styles.wrapper} role="alert">
      <p className={styles.title}>Characters not found</p>
      <p className={styles.text}>Something went wrong in this dimension. Please try again.</p>
      <button type="button" className={styles.button} onClick={onRetry}>
        Retry
      </button>
    </div>
  )
}

export default ErrorMessage
