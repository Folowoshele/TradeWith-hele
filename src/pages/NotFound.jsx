import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="page">
      <section className="panel center-panel">
        <h2>Page Not Found</h2>
        <p>The page you requested does not exist.</p>
        <Link to="/" className="inline-btn">Back to Home</Link>
      </section>
    </div>
  )
}

export default NotFound

