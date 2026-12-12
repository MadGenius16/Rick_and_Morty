import { createAsyncThunk } from '@reduxjs/toolkit'
import { fetchCharactersPage } from '../../api/rickAndMortyApi'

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
