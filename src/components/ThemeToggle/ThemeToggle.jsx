import { useEffect, useState } from 'react'
import styles from './ThemeToggle.module.css'

// Namespaced because all GitHub Pages projects on one github.io origin share localStorage.
// Keep in sync with the inline script in index.html.
const STORAGE_KEY = 'rick-and-morty-theme'

function SunIcon() {
  return (
    <svg
      className={`${styles.icon} ${styles.sun}`}
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="4" fill="currentColor" fillOpacity="0.25" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg
      className={`${styles.icon} ${styles.moon}`}
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      fillOpacity="0.25"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
    </svg>
  )
}

function normalizeTheme(value) {
  return value === 'light' ? 'light' : 'dark'
}

function readStoredTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

function getInitialTheme() {
  // The inline script in index.html normally sets the attribute; storage is the fallback
  // when that script did not run (for example, blocked by a Content-Security-Policy).
  return normalizeTheme(document.documentElement.dataset.theme ?? readStoredTheme())
}

function ThemeToggle({ className = '' }) {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  // Keeps other open tabs in sync when the theme changes in one of them.
  useEffect(() => {
    function handleStorage(event) {
      if (event.key === STORAGE_KEY || event.key === null) {
        setTheme(normalizeTheme(event.newValue))
      }
    }

    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const isDark = theme === 'dark'
  const label = isDark ? 'Switch to light theme' : 'Switch to dark theme'

  function handleClick() {
    const nextTheme = isDark ? 'light' : 'dark'
    setTheme(nextTheme)
    // Saved only on an explicit choice, so a visitor who never clicks keeps the default.
    try {
      localStorage.setItem(STORAGE_KEY, nextTheme)
    } catch {
      // localStorage can be blocked; the theme still applies for this visit.
    }
  }

  return (
    <button
      type="button"
      className={`${styles.button} ${className}`.trim()}
      onClick={handleClick}
      // title alone gives both the accessible name and the hover tooltip;
      // an identical aria-label next to it would be announced twice.
      title={label}
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  )
}

export default ThemeToggle
