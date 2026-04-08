import { news, signals, rates, calendar } from '../data/data'
import TableBlock from '../components/TableBlock'

function NewsCards() {
  return (
    <section className="panel">
      <div className="panel-head">
        <h3>Latest Market News</h3>
        <button type="button">View All News</button>
      </div>

      <div className="news-grid">
        {news.map((item) => (
          <article key={item.title} className="news-card">
            <span>{item.category}</span>
            <h4>{item.title}</h4>
            <p>{item.summary}</p>
            <time>{item.time}</time>
          </article>
        ))}
      </div>
    </section>
  )
}

function Home() {
  const ratesRows = rates.map((item) => [
    item.instrument,
    item.bid,
    item.ask,
    item.high,
    item.low,
    item.change
  ])

  const calendarRows = calendar.map((item) => [
    item.time,
    item.currency,
    item.impact,
    item.event,
    item.forecast,
    item.previous
  ])

  return (
    <div className="page">
      <section className="hero">
        <div>
          <p className="eyebrow">Real-time Trading Intelligence</p>
          <h2>Trade smarter with live rates, curated signals, and daily macro coverage.</h2>
          <p className="hero-copy">
            TradeWith$hele delivers an FX leaders-style workflow: track instruments, follow setups, and time entries with economic events in one dashboard.
          </p>
        </div>

        <div className="hero-stats">
          <div><strong>1,200+</strong><span>Signals published monthly</span></div>
          <div><strong>62%</strong><span>Average active signal hit rate</span></div>
          <div><strong>24/7</strong><span>Coverage across forex, crypto, and metals</span></div>
        </div>
      </section>

      <section className="panel">
        <div className="panel-head">
          <h3>Featured Forex Signals</h3>
          <button type="button">Open Signal Feed</button>
        </div>

        <div className="signal-grid">
          {signals.map((item) => (
            <article key={item.pair + item.entry} className="signal-card">
              <div className="signal-row">
                <h4>{item.pair}</h4>
                <span className={item.direction === 'Buy' ? 'buy' : 'sell'}>{item.direction}</span>
              </div>
              <ul>
                <li>Entry: {item.entry}</li>
                <li>Stop: {item.stop}</li>
                <li>Target: {item.target}</li>
              </ul>
              <p>{item.status}</p>
            </article>
          ))}
        </div>
      </section>

      <NewsCards />

      <section className="split-layout">
        <section className="panel">
          <div className="panel-head">
            <h3>Live Rates Snapshot</h3>
            <button type="button">Full Rates Board</button>
          </div>
          <TableBlock
            headers={['Instrument', 'Bid', 'Ask', 'High', 'Low', 'Change']}
            rows={ratesRows}
          />
        </section>

        <section className="panel">
          <div className="panel-head">
            <h3>Economic Calendar Today</h3>
            <button type="button">Open Calendar</button>
          </div>
          <TableBlock
            headers={['Time', 'Currency', 'Impact', 'Event', 'Forecast', 'Previous']}
            rows={calendarRows}
          />
        </section>
      </section>
    </div>
  )
}

export default Home

