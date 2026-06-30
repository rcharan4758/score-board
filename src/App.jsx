import React from 'react'
import { useSelector } from 'react-redux'
import { selectVisibleMethods } from './features/methods/methodsSlice.js'
import Ticker from './components/Ticker.jsx'
import Controls from './components/Controls.jsx'
import MethodCard from './components/MethodCard.jsx'
import SubmitForm from './components/SubmitForm.jsx'

export default function App() {
  const methods = useSelector(selectVisibleMethods)

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="eyebrow">UNOFFICIAL FAN PROJECT — NOT AFFILIATED WITH ROCKSTAR GAMES OR TAKE-TWO</div>
        <h1>The Score Board</h1>
        <p className="subhead">Community-ranked cash methods. File what works, rank what pays.</p>
      </header>

      <Ticker />

      <section className="toolbar">
        <Controls />
        <SubmitForm />
      </section>

      <main className="method-grid">
        {methods.map((m) => (
          <MethodCard key={m.id} method={m} />
        ))}
      </main>

      <footer className="app-footer">
        Placeholder data shown until real submissions come in post-launch (Nov 19, 2026).
      </footer>

      <style>{`
        .app-shell {
          max-width: 1040px;
          margin: 0 auto;
          padding: 32px 20px 80px;
        }
        .app-header {
          margin-bottom: 28px;
        }
        .eyebrow {
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.1em;
          color: var(--text-dim);
          margin-bottom: 10px;
        }
        h1 {
          font-family: var(--font-display);
          font-size: 48px;
          margin: 0;
          color: var(--ink-cream);
          letter-spacing: 0.01em;
        }
        .subhead {
          font-family: var(--font-body);
          color: var(--text-dim);
          margin-top: 6px;
          font-size: 15px;
        }
        .toolbar {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 16px;
          margin: 28px 0 20px;
          flex-wrap: wrap;
        }
        .toolbar > div:last-child {
          flex: 1;
          min-width: 280px;
        }
        .method-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 16px;
        }
        .app-footer {
          margin-top: 40px;
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--text-dim);
          text-align: center;
        }
        @media (max-width: 600px) {
          h1 { font-size: 34px; }
        }
      `}</style>
    </div>
  )
}
