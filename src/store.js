import { configureStore } from '@reduxjs/toolkit'
import methodsReducer from './features/methods/methodsSlice.js'

export const store = configureStore({
  reducer: {
    methods: methodsReducer
  }
})
