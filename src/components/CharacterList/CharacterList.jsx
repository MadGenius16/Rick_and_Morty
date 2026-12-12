import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCharacters } from '../../redux/operations/charactersOperations'
import {
  selectCharacters,
  selectError,
  selectIsLoading,
} from '../../redux/selectors/charactersSelectors'
import CharacterCard from '../CharacterCard/CharacterCard'
import Loader from '../Loader/Loader'
import ErrorMessage from '../ErrorMessage/ErrorMessage'
import styles from './CharacterList.module.css'

const FIRST_PAGE = 1

function CharacterList() {
  const dispatch = useDispatch()
  const characters = useSelector(selectCharacters)
  const isLoading = useSelector(selectIsLoading)
  const error = useSelector(selectError)

  useEffect(() => {
    const request = dispatch(fetchCharacters(FIRST_PAGE))
    // Cancel the request on unmount (and on StrictMode's extra effect run).
    return () => request.abort()
  }, [dispatch])

  const handleRetry = () => {
    dispatch(fetchCharacters(FIRST_PAGE))
  }

  if (isLoading) {
    return <Loader />
  }

  if (error) {
    return <ErrorMessage onRetry={handleRetry} />
  }

  return (
    <ul className={styles.list}>
      {characters.map((character) => (
        <li key={character.id} className={styles.item}>
          <CharacterCard character={character} />
        </li>
      ))}
    </ul>
  )
}

export default CharacterList
