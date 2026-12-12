import styles from './Loader.module.css'

function Loader() {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <div className={styles.portal} aria-hidden="true" />
      <p className={styles.text}>Loading...</p>
    </div>
  )
}

export default Loader
