import { getAverage, getReviews } from '../data/sampleReviews.js'

function Stars({ rating }) {
  return (
    <span className="stars" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <svg key={star} viewBox="0 0 24 24" className={star <= Math.round(rating) ? 'star star-on' : 'star'}>
          <path d="M12 2.8l2.8 5.8 6.4.9-4.6 4.4 1.1 6.3-5.7-3-5.7 3 1.1-6.3L2.8 9.500l6.400-.9z" />
        </svg>
      ))}
    </span>
  )
}

export default function Reviews({ cafeId }) {
  const reviews = getReviews(cafeId)
  const average = getAverage(reviews).toFixed(1)

  return (
    <section className="reviews" aria-labelledby="reviews-title">
      <h3 id="reviews-title">Reviews</h3>
      <p className="sample-note">Sample ratings for testing. Not real reviews of this cafe.</p>

      <div className="average">
        <strong>{average}</strong>
        <Stars rating={Number(average)} />
        <span>{reviews.length} sample reviews</span>
      </div>

      <ul>
        {reviews.map((review) => (
          <li key={review.id}>
            <div className="review-top">
              <b>{review.author}</b>
              <Stars rating={review.rating} />
            </div>
            <p>{review.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
