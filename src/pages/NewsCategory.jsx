import { NavLink, useParams } from 'react-router-dom'
import { newsCategoryContent, newsTabs } from '../data/data'

function NewsCategory() {
  const params = useParams()
  const key = params.category

  const allCategories = newsCategoryContent || {}
  const tabList = Array.isArray(newsTabs) ? newsTabs : []
  const selectedCategory = allCategories[key]

  if (!selectedCategory) {
    return (
      <div className="page">
        <section className="page-intro">
          <h2>Category Not Found</h2>
          <p>This news category does not exist. Add it in data.js if needed.</p>
        </section>
      </div>
    )
  }

  const title = selectedCategory.title || 'News'
  const description = selectedCategory.description || ''
  const items = Array.isArray(selectedCategory.items) ? selectedCategory.items : []

  return (
    <div className="page">
      <section className="page-intro">
        <h2>{title}</h2>
        <p>{description}</p>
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
          <h3>{title}</h3>
          <button type="button">View All News</button>
        </div>

        <div className="news-grid">
          {items.map((item) => (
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

export default NewsCategory
