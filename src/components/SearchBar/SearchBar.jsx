import { useState } from 'react'
import styles from './SearchBar.module.css'

function SearchBar({ onSearch }) {
  const [value, setValue] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    onSearch(value.trim())
  }

  return (
    <form className={styles.form} role="search" onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="search"
        name="name"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search by name, e.g. Rick"
        aria-label="Search characters by name"
        autoComplete="off"
      />
      <button type="submit" className={styles.button}>
        Search
      </button>
    </form>
  )
}

export default SearchBar
