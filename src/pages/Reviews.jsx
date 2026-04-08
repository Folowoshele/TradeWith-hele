import { userReviews } from '../data/data'

function Reviews() {
  const reviews = Array.isArray(userReviews)
    ? userReviews.filter((review) => review && (review.name || review.text))
    : []

  return (
    <div className="page">
      <section className="page-intro">
        <h2>User Reviews</h2>
        <p>Feedback from traders using TradeWith$hele tools and content every day.</p>
        <p>Total Reviews: {reviews.length}</p>
      </section>
      <section className="reviews-grid">
        {reviews.map((review, index) => (
          <div key={index} className="review-card">
            <div className="review-head">
              <h3>{review.name || `Reviewer ${index + 1}`}</h3>
              <span>{review.rating || '-'}</span>
            </div>
            <p>{review.text || 'No review text provided yet.'}</p>
          </div>
        ))}
      </section>
    </div>
  )
}

export default Reviews
