import { NavLink } from 'react-router-dom'
import { news, newsTabs } from '../data/data'

function News() {
  const tabList = Array.isArray(newsTabs) ? newsTabs : []
  const newsList = Array.isArray(news) ? news : []

  return (
    <div className="page">
      <section className="page-intro">
        <h2>Market News</h2>
        <p>Fast updates on forex, commodities, crypto, stocks, and macro events that move price action.</p>
      </section>

      <div className="chip-row">
        {tabList.map((tab) => (
          <NavLink key={tab.to} to={tab.to} className={({ isActive }) => (isActive ? 'active-chip' : '')}>
            {tab.label}
          </NavLink>
        ))}
      </div>

      <section className="panel">
        <div className="panel-head">
          <h3>Latest Market News</h3>
          <button type="button">View All News</button>
        </div>

        <div className="news-grid">
          {newsList.map((item) => (
            <article key={item.title} className="news-card">
              <span>{item.category}</span>
              <h4>{item.title}</h4>
              <p>{item.summary}</p>
              <time>{item.time}</time>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default News
