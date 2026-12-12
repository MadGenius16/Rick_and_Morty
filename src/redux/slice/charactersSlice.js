import { createSlice } from '@reduxjs/toolkit'
import { fetchCharacters, searchCharacters } from '../operations/charactersOperations'

const initialState = {
  items: [],
  // true from the start so the first render shows the loader, not an empty list.
  isLoading: true,
  error: null,
}

const handlePending = (state) => {
  state.isLoading = true
  state.error = null
}

const handleFulfilled = (state, action) => {
  state.isLoading = false
  state.items = action.payload
}

const handleRejected = (state, action) => {
  // A cancelled request is replaced by a newer one, so it is not an error.
  if (action.meta.aborted) {
    return
  }
  state.isLoading = false
  state.items = []
  state.error = action.payload ?? action.error.message
}

const charactersSlice = createSlice({
  name: 'characters',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCharacters.pending, handlePending)
      .addCase(fetchCharacters.fulfilled, handleFulfilled)
      .addCase(fetchCharacters.rejected, handleRejected)
      .addCase(searchCharacters.pending, handlePending)
      .addCase(searchCharacters.fulfilled, handleFulfilled)
      .addCase(searchCharacters.rejected, handleRejected)
  },
})

export default charactersSlice.reducer
