import { createAsyncThunk } from '@reduxjs/toolkit'
import { fetchCharactersPage, searchCharactersByName } from '../../api/rickAndMortyApi'

export const fetchCharacters = createAsyncThunk(
  'characters/fetchCharacters',
  async (page, { rejectWithValue, signal }) => {
    try {
      const { results } = await fetchCharactersPage(page, signal)
      if (!results || results.length === 0) {
        return rejectWithValue('No characters returned')
      }
      return results
    } catch (error) {
      return rejectWithValue(error.message)
    }
  },
)

export const searchCharacters = createAsyncThunk(
  'characters/searchCharacters',
  async (name, { rejectWithValue, signal }) => {
    try {
      const { results } = await searchCharactersByName(name, signal)
      return results ?? []
    } catch (error) {
      // The API answers 404 { error: 'There is nothing here' } when no name matches.
      // That is a valid empty result; any other 404 is a real failure.
      const isNoMatches =
        error.response?.status === 404 &&
        error.response.data?.error === 'There is nothing here'
      if (isNoMatches) {
        return []
      }
      return rejectWithValue(error.message)
    }
  },
)
