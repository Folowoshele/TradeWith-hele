import { brokers } from '../data/data'

function Brokers() {
  const brokerList = Array.isArray(brokers) ? brokers : []

  return (
    <div className="page">
      <section className="page-intro">
        <h2>Broker Reviews</h2>
        <p>Compare popular trading brokers by spreads, platform stack, and regulation coverage.</p>
      </section>

      <section className="broker-grid">
        {brokerList.map((broker) => (
          <article key={broker.name} className="panel broker-card">
            <h3>{broker.name}</h3>
            <p>{broker.platform}</p>
            <ul>
              <li>{broker.spread}</li>
              <li>{broker.regulated}</li>
            </ul>
            <button type="button" className="ghost-btn">Read Full Review</button>
          </article>
        ))}
      </section>
    </div>
  )
}

export default Brokers
