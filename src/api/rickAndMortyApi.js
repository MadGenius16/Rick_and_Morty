import axios from 'axios'

const api = axios.create({
  baseURL: 'https://rickandmortyapi.com/api',
  timeout: 10000,
})

// Returns { info: { count, pages, next, prev }, results: [...] }, 20 characters per page.
export async function fetchCharactersPage(page, signal) {
  const { data } = await api.get('/character', { params: { page }, signal })
  return data
}

// Returns the first page of characters whose name contains `name` (case-insensitive).
// The API answers 404 when nothing matches, so axios rejects in that case.
export async function searchCharactersByName(name, signal) {
  const { data } = await api.get('/character', { params: { name }, signal })
  return data
}
