import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchCharacters,
  searchCharacters,
} from '../../redux/operations/charactersOperations'
import {
  selectCharacters,
  selectError,
  selectIsLoading,
} from '../../redux/selectors/charactersSelectors'
import CharacterCard from '../CharacterCard/CharacterCard'
import CharacterModal from '../CharacterModal/CharacterModal'
import Loader from '../Loader/Loader'
import ErrorMessage from '../ErrorMessage/ErrorMessage'
import NoResults from '../NoResults/NoResults'
import SearchBar from '../SearchBar/SearchBar'
import styles from './CharacterList.module.css'

const FIRST_PAGE = 1

// An empty query means "show the regular catalog page".
const loadCharacters = (query) =>
  query ? searchCharacters(query) : fetchCharacters(FIRST_PAGE)

function CharacterList() {
  const dispatch = useDispatch()
  const characters = useSelector(selectCharacters)
  const isLoading = useSelector(selectIsLoading)
  const error = useSelector(selectError)
  const [query, setQuery] = useState('')
  // Bumped on every submit and Retry so the effect re-runs even for the same query.
  const [attempt, setAttempt] = useState(0)
  const [selectedCharacter, setSelectedCharacter] = useState(null)

  useEffect(() => {
    const request = dispatch(loadCharacters(query))
    // Cancel the request on unmount, on a new search or retry and on StrictMode's extra effect run.
    return () => request.abort()
  }, [dispatch, query, attempt])

  const handleSearch = (newQuery) => {
    setQuery(newQuery)
    setAttempt((prev) => prev + 1)
  }

  const handleRetry = () => {
    setAttempt((prev) => prev + 1)
  }

  const renderContent = () => {
    if (isLoading) {
      return <Loader />
    }

    if (error) {
      return <ErrorMessage onRetry={handleRetry} />
    }

    if (characters.length === 0) {
      return <NoResults query={query} />
    }

    return (
      <ul className={styles.list}>
        {characters.map((character) => (
          <li key={character.id} className={styles.item}>
            <CharacterCard character={character} onSelect={setSelectedCharacter} />
          </li>
        ))}
      </ul>
    )
  }

  return (
    <>
      <SearchBar onSearch={handleSearch} />
      {renderContent()}
      <CharacterModal
        character={selectedCharacter}
        onClose={() => setSelectedCharacter(null)}
      />
    </>
  )
}

export default CharacterList
