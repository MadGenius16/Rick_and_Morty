import CharacterList from './components/CharacterList/CharacterList'
import Footer from './components/Footer/Footer'
import styles from './App.module.css'

function App() {
  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>Rick and Morty Characters</h1>
        <p className={styles.subtitle}>Meet the residents of the multiverse</p>
      </header>
      <main className={styles.main}>
        <CharacterList />
      </main>
      <Footer />
    </div>
  )
}

export default App
