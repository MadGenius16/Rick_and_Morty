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
