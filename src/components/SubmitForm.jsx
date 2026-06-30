import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addMethod } from '../features/methods/methodsSlice.js'

const initial = {
  title: '',
  category: 'Heist',
  cashPerHour: '',
  setupCost: '',
  playersNeeded: 1,
  riskLevel: 'Medium',
  notes: '',
  submittedBy: ''
}

export default function SubmitForm() {
  const dispatch = useDispatch()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(initial)

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.title || !form.cashPerHour) return
    dispatch(addMethod(form))
    setForm(initial)
    setOpen(false)
  }

  if (!open) {
    return (
      <button className="open-submit" onClick={() => setOpen(true)}>
        + File a new method
        <style>{`
          .open-submit {
            background: var(--stamp-red);
            color: var(--ink-cream);
            border: none;
            padding: 10px 16px;
            font-family: var(--font-mono);
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            border-radius: 2px;
          }
        `}</style>
      </button>
    )
  }

  return (
    <form className="submit-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Method name
          <input value={form.title} onChange={(e) => update('title', e.target.value)} required />
        </label>
        <label>
          Category
          <select value={form.category} onChange={(e) => update('category', e.target.value)}>
            <option>Heist</option>
            <option>Business</option>
            <option>Contract</option>
            <option>Race</option>
            <option>Other</option>
          </select>
        </label>
        <label>
          Cash / hour
          <input type="number" value={form.cashPerHour} onChange={(e) => update('cashPerHour', e.target.value)} required />
        </label>
        <label>
          Setup cost
          <input type="number" value={form.setupCost} onChange={(e) => update('setupCost', e.target.value)} />
        </label>
        <label>
          Players needed
          <input type="number" min="1" value={form.playersNeeded} onChange={(e) => update('playersNeeded', e.target.value)} />
        </label>
        <label>
          Risk level
          <select value={form.riskLevel} onChange={(e) => update('riskLevel', e.target.value)}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </label>
        <label className="full">
          Notes
          <textarea value={form.notes} onChange={(e) => update('notes', e.target.value)} rows={2} />
        </label>
        <label>
          Your tag
          <input value={form.submittedBy} onChange={(e) => update('submittedBy', e.target.value)} placeholder="anonymous" />
        </label>
      </div>

      <div className="form-actions">
        <button type="submit">File it</button>
        <button type="button" className="cancel" onClick={() => setOpen(false)}>Cancel</button>
      </div>

      <style>{`
        .submit-form {
          background: var(--ledger-panel);
          border: 1px solid var(--ledger-line);
          padding: 18px;
          border-radius: 2px;
        }
        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }
        .form-grid label {
          display: flex;
          flex-direction: column;
          gap: 4px;
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--text-dim);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .form-grid label.full {
          grid-column: 1 / -1;
        }
        .form-grid input,
        .form-grid select,
        .form-grid textarea {
          background: #0b130d;
          border: 1px solid var(--ledger-line);
          color: var(--ink-cream);
          padding: 8px;
          font-family: var(--font-body);
          font-size: 14px;
          border-radius: 2px;
        }
        .form-actions {
          display: flex;
          gap: 10px;
          margin-top: 14px;
        }
        .form-actions button {
          font-family: var(--font-mono);
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          padding: 9px 16px;
          border: none;
          border-radius: 2px;
        }
        .form-actions button[type="submit"] {
          background: var(--ink-amber);
          color: #1a1410;
        }
        .form-actions .cancel {
          background: transparent;
          border: 1px solid var(--ledger-line);
          color: var(--text-dim);
        }
      `}</style>
    </form>
  )
}
