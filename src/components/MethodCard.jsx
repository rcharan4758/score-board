import React from 'react'
import { useDispatch } from 'react-redux'
import { upvote, downvote } from '../features/methods/methodsSlice.js'

const riskColor = {
  Low: '#5d8c4a',
  Medium: '#d4a017',
  High: '#8c2f24'
}

export default function MethodCard({ method }) {
  const dispatch = useDispatch()

  return (
    <div className="case-file">
      <div className="case-file-top">
        <span className="case-category">{method.category}</span>
        <span className="case-risk" style={{ color: riskColor[method.riskLevel] || '#d4a017' }}>
          {method.riskLevel} risk
        </span>
      </div>

      <h3 className="case-title">{method.title}</h3>

      <div className="case-stats">
        <div className="stat">
          <div className="stat-value">${method.cashPerHour.toLocaleString()}</div>
          <div className="stat-label">per hour</div>
        </div>
        <div className="stat">
          <div className="stat-value">${method.setupCost.toLocaleString()}</div>
          <div className="stat-label">setup cost</div>
        </div>
        <div className="stat">
          <div className="stat-value">{method.playersNeeded}</div>
          <div className="stat-label">players</div>
        </div>
      </div>

      {method.notes && <p className="case-notes">{method.notes}</p>}

      <div className="case-footer">
        <span className="case-submitter">filed by {method.submittedBy}</span>
        <div className="vote-controls">
          <button aria-label="Upvote this method" onClick={() => dispatch(upvote(method.id))}>▲</button>
          <span className="vote-count">{method.votes}</span>
          <button aria-label="Downvote this method" onClick={() => dispatch(downvote(method.id))}>▼</button>
        </div>
      </div>

      <style>{`
        .case-file {
          background: var(--ledger-paper);
          color: #1a1410;
          border-radius: 2px;
          padding: 18px 20px;
          position: relative;
          box-shadow: 0 2px 0 rgba(0,0,0,0.4);
        }
        .case-file-top {
          display: flex;
          justify-content: space-between;
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 8px;
          color: #4a4434;
        }
        .case-title {
          font-family: var(--font-display);
          font-size: 20px;
          font-weight: 400;
          letter-spacing: 0.01em;
          margin: 0 0 12px;
          line-height: 1.15;
        }
        .case-stats {
          display: flex;
          gap: 18px;
          border-top: 1px dashed #8a8268;
          border-bottom: 1px dashed #8a8268;
          padding: 10px 0;
          margin-bottom: 10px;
        }
        .stat-value {
          font-family: var(--font-mono);
          font-weight: 700;
          font-size: 16px;
        }
        .stat-label {
          font-family: var(--font-mono);
          font-size: 10px;
          color: #4a4434;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }
        .case-notes {
          font-size: 13px;
          color: #3a352a;
          margin: 0 0 12px;
        }
        .case-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .case-submitter {
          font-family: var(--font-mono);
          font-size: 11px;
          color: #4a4434;
        }
        .vote-controls {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .vote-controls button {
          background: transparent;
          border: 1px solid #4a4434;
          color: #1a1410;
          width: 22px;
          height: 22px;
          border-radius: 2px;
          font-size: 10px;
          line-height: 1;
        }
        .vote-count {
          font-family: var(--font-mono);
          font-weight: 700;
          min-width: 20px;
          text-align: center;
        }
      `}</style>
    </div>
  )
}
