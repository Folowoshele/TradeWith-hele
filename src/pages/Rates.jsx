import TableBlock from '../components/TableBlock'
import { rates } from '../data/data'

const TABLE_HEADERS = ['Instrument', 'Bid', 'Ask', 'High', 'Low', 'Change']

function Rates() {
  const rateList = Array.isArray(rates) ? rates : []

  const rows = rateList.map((rateItem) => [
    rateItem.instrument,
    rateItem.bid,
    rateItem.ask,
    rateItem.high,
    rateItem.low,
    rateItem.change
  ])

  return (
    <div className="page">
      <section className="page-intro">
        <h2>Live Rates</h2>
        <p>Real-time price snapshots across major forex pairs, metals, energy, and digital assets.</p>
      </section>

      <section className="panel">
        <div className="panel-head">
          <h3>Market Rates Board</h3>
          <button type="button">Refresh</button>
        </div>
        <TableBlock headers={TABLE_HEADERS} rows={rows} />
      </section>
    </div>
  )
}

export default Rates
