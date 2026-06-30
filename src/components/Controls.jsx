import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setSortBy, setFilterCategory, selectCategories } from '../features/methods/methodsSlice.js'

export default function Controls() {
  const dispatch = useDispatch()
  const categories = useSelector(selectCategories)
  const sortBy = useSelector((s) => s.methods.sortBy)
  const filterCategory = useSelector((s) => s.methods.filterCategory)

  return (
    <div className="controls">
      <label>
        Sort by
        <select value={sortBy} onChange={(e) => dispatch(setSortBy(e.target.value))}>
          <option value="cashPerHour">Cash per hour</option>
          <option value="votes">Community votes</option>
          <option value="setupCost">Setup cost</option>
        </select>
      </label>

      <label>
        Category
        <select value={filterCategory} onChange={(e) => dispatch(setFilterCategory(e.target.value))}>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </label>

      <style>{`
        .controls {
          display: flex;
          gap: 24px;
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--text-dim);
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }
        .controls label {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .controls select {
          background: var(--ledger-panel);
          color: var(--ink-cream);
          border: 1px solid var(--ledger-line);
          padding: 6px 8px;
          font-family: var(--font-body);
          font-size: 13px;
          border-radius: 2px;
        }
      `}</style>
    </div>
  )
}
