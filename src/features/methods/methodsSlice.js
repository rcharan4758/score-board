import { createSlice, nanoid } from '@reduxjs/toolkit'
import { seedMethods } from '../../data/seedMethods.js'

const initialState = {
  items: seedMethods,
  sortBy: 'cashPerHour', // 'cashPerHour' | 'votes' | 'setupCost'
  filterCategory: 'All'
}

const methodsSlice = createSlice({
  name: 'methods',
  initialState,
  reducers: {
    addMethod: {
      reducer(state, action) {
        state.items.push(action.payload)
      },
      prepare({ title, category, cashPerHour, setupCost, playersNeeded, riskLevel, notes, submittedBy }) {
        return {
          payload: {
            id: nanoid(),
            title,
            category,
            cashPerHour: Number(cashPerHour) || 0,
            setupCost: Number(setupCost) || 0,
            playersNeeded: Number(playersNeeded) || 1,
            riskLevel: riskLevel || 'Medium',
            notes: notes || '',
            votes: 0,
            submittedBy: submittedBy || 'anonymous'
          }
        }
      }
    },
    upvote(state, action) {
      const m = state.items.find((i) => i.id === action.payload)
      if (m) m.votes += 1
    },
    downvote(state, action) {
      const m = state.items.find((i) => i.id === action.payload)
      if (m) m.votes -= 1
    },
    setSortBy(state, action) {
      state.sortBy = action.payload
    },
    setFilterCategory(state, action) {
      state.filterCategory = action.payload
    }
  }
})

export const { addMethod, upvote, downvote, setSortBy, setFilterCategory } = methodsSlice.actions
export default methodsSlice.reducer

export const selectVisibleMethods = (state) => {
  const { items, sortBy, filterCategory } = state.methods
  const filtered = filterCategory === 'All' ? items : items.filter((i) => i.category === filterCategory)
  return [...filtered].sort((a, b) => b[sortBy] - a[sortBy])
}

export const selectCategories = (state) => {
  const set = new Set(state.methods.items.map((i) => i.category))
  return ['All', ...Array.from(set)]
}

export const selectTopMethod = (state) => {
  const sorted = [...state.methods.items].sort((a, b) => b.cashPerHour - a.cashPerHour)
  return sorted[0]
}
