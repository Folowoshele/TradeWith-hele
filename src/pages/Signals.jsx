import { useState } from 'react'
import TableBlock from '../components/TableBlock'
import { signals } from '../data/data'

const TABLE_HEADERS = ['Pair', 'Direction', 'Entry', 'Stop', 'Target', 'Status']

function Signals() {
  const [showCodeInput, setShowCodeInput] = useState(false)
  const [code, setCode] = useState('')

  const signalList = Array.isArray(signals) ? signals : []

  const rows = signalList.map((signalItem) => [
    signalItem.pair,
    signalItem.direction,
    signalItem.entry,
    signalItem.stop,
    signalItem.target,
    signalItem.status
  ])

  function openPremiumForm() {
    setShowCodeInput(true)
  }

  return (
    <div className="page">
      <section className="page-intro">
        <h2>Forex Signals</h2>
        <p>Actionable trade setups with entry, stop-loss, take-profit targets, and status updates.</p>
      </section>

      <section className="panel">
        <div className="panel-head">
          <h3>Signals Board</h3>
          <button type="button">Premium Subscribe</button>
        </div>
        <TableBlock headers={TABLE_HEADERS} rows={rows} />
      </section>

      <section className="panel premium-banner">
        <h3>TradeWith$hele Premium</h3>
        <p>Unlock full signal history, analyst commentary, advanced filters, and push alerts.</p>
        <button type="button" className="solid-btn" onClick={openPremiumForm}>
          Start Premium Plan
        </button>

        {showCodeInput && (
          <form className="premium-code-box" onSubmit={(event) => event.preventDefault()}>
            <label htmlFor="premium-code">Enter Premium Access Code</label>
            <input
              id="premium-code"
              type="text"
              value={code}
              onChange={(event) => setCode(event.target.value)}
              placeholder="Type your code"
            />
            <button type="submit" className="ghost-btn">Apply Code</button>
          </form>
        )}
      </section>
    </div>
  )
}

export default Signals
