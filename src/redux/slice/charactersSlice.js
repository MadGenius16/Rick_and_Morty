import { createSlice } from '@reduxjs/toolkit'
import { fetchCharacters } from '../operations/charactersOperations'

const initialState = {
  items: [],
  // true from the start so the first render shows the loader, not an empty list.
  isLoading: true,
  error: null,
}

const charactersSlice = createSlice({
  name: 'characters',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCharacters.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchCharacters.fulfilled, (state, action) => {
        state.isLoading = false
        state.items = action.payload
      })
      .addCase(fetchCharacters.rejected, (state, action) => {
        // A cancelled request is replaced by a newer one, so it is not an error.
        if (action.meta.aborted) {
          return
        }
        state.isLoading = false
        state.items = []
        state.error = action.payload ?? action.error.message
      })
  },
})

export default charactersSlice.reducer
