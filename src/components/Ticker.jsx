import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { selectTopMethod } from '../features/methods/methodsSlice.js'

function Digit({ value }) {
  return (
    <span className="digit-window">
      <span className="digit-strip" style={{ transform: `translateY(-${value * 10}%)` }}>
        {Array.from({ length: 10 }).map((_, n) => (
          <span key={n} className="digit-cell">{n}</span>
        ))}
      </span>
    </span>
  )
}

export default function Ticker() {
  const top = useSelector(selectTopMethod)
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!top) return
    let frame
    const target = top.cashPerHour
    const start = display
    const duration = 700
    const startTime = performance.now()

    function step(now) {
      const t = Math.min(1, (now - startTime) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplay(Math.round(start + (target - start) * eased))
      if (t < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [top?.id, top?.cashPerHour])

  if (!top) return null

  const digits = String(Math.max(0, display)).padStart(7, '0').split('').map(Number)

  return (
    <div className="ticker" role="status" aria-label={`Top method: ${top.title}, ${top.cashPerHour} per hour`}>
      <div className="ticker-label">CURRENT TOP TAKE / HR</div>
      <div className="ticker-readout">
        <span className="ticker-dollar">$</span>
        {digits.map((d, i) => (
          <Digit key={i} value={d} />
        ))}
      </div>
      <div className="ticker-method">{top.title}</div>

      <style>{`
        .ticker {
          background: var(--ledger-panel);
          border: 1px solid var(--ledger-line);
          border-top: 4px solid var(--ink-amber);
          padding: 20px 24px 16px;
          border-radius: 2px;
        }
        .ticker-label {
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 0.15em;
          color: var(--text-dim);
          margin-bottom: 8px;
        }
        .ticker-readout {
          display: flex;
          align-items: center;
          gap: 2px;
        }
        .ticker-dollar {
          font-family: var(--font-display);
          font-size: 36px;
          color: var(--ink-amber-bright);
          margin-right: 6px;
        }
        .digit-window {
          display: inline-block;
          width: 26px;
          height: 42px;
          overflow: hidden;
          background: #0b130d;
          border: 1px solid var(--ledger-line);
          position: relative;
        }
        .digit-strip {
          display: flex;
          flex-direction: column;
          transition: transform 0.05s linear;
        }
        .digit-cell {
          height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-mono);
          font-weight: 700;
          font-size: 26px;
          color: var(--ink-amber-bright);
        }
        .ticker-method {
          margin-top: 10px;
          font-family: var(--font-body);
          font-size: 14px;
          color: var(--ink-cream);
        }
      `}</style>
    </div>
  )
}
