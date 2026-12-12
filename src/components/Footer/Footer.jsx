import styles from './Footer.module.css'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <p className={styles.text}>
        Data from{' '}
        <a
          className={styles.link}
          href="https://rickandmortyapi.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          The Rick and Morty API
        </a>
      </p>
      <p className={styles.text}>© {year} Rick and Morty Characters. Fan project, not affiliated with Adult Swim.</p>
    </footer>
  )
}

export default Footer
