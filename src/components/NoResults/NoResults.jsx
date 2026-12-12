import styles from './NoResults.module.css'

function NoResults({ query }) {
  return (
    <div className={styles.wrapper} role="status">
      <p className={styles.title}>No characters found for &quot;{query}&quot;</p>
      <p className={styles.text}>Check the spelling or try another English name.</p>
    </div>
  )
}

export default NoResults
