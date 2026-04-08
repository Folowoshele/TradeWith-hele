import { learnTracks } from '../data/data'

function Learn() {
  const tracks = Array.isArray(learnTracks) ? learnTracks : []

  return (
    <div className="page">
      <section className="page-intro">
        <h2>Learn Forex</h2>
        <p>Structured learning tracks for beginners through advanced strategy and execution.</p>
      </section>

      <section className="track-grid">
        {tracks.map((track) => (
          <article key={track.title} className="panel track-card">
            <h3>{track.title}</h3>
            <p>{track.description}</p>
            <span>{track.lessons} Lessons</span>
          </article>
        ))}
      </section>
    </div>
  )
}

export default Learn
