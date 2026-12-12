import { configureStore } from '@reduxjs/toolkit'
import charactersReducer from './slice/charactersSlice'

export const store = configureStore({
  reducer: {
    characters: charactersReducer,
  },
})
