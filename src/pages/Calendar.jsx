import TableBlock from '../components/TableBlock'
import { calendar } from '../data/data'

const TABLE_HEADERS = ['Time', 'Currency', 'Impact', 'Event', 'Forecast', 'Previous']

function Calendar() {
  const eventList = Array.isArray(calendar) ? calendar : []

  const rows = eventList.map((eventItem) => [
    eventItem.time,
    eventItem.currency,
    eventItem.impact,
    eventItem.event,
    eventItem.forecast,
    eventItem.previous
  ])

  return (
    <div className="page">
      <section className="page-intro">
        <h2>Economic Calendar</h2>
        <p>Track high-impact events and forecast releases to plan entries and protect positions.</p>
      </section>

      <section className="panel">
        <div className="panel-head">
          <h3>Today's Events</h3>
          <button type="button">Filter Impact</button>
        </div>
        <TableBlock headers={TABLE_HEADERS} rows={rows} />
      </section>
    </div>
  )
}

export default Calendar
