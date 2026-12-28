// SAMPLE DATA ONLY. These are not real reviews of any cafe.
// Replace getReviews() with a database call when you add a backend.

const samples = [
  { rating: 5, text: 'This is where a customer review will appear.' },
  { rating: 4, text: 'Reviews can mention the drinks, the seats or the Wi-Fi.' },
  { rating: 5, text: 'Short reviews work too.' },
  { rating: 3, text: 'A longer review wraps onto more lines, so this one is here to check that the card still looks right with more text in it.' },
  { rating: 4, text: 'Someone could say if the place is good for studying.' },
]

// Picks three samples. The same cafe always gets the same three.
export function getReviews(cafeId) {
  let start = 0
  for (const letter of cafeId) start += letter.charCodeAt(0)

  return [0, 1, 2].map((i) => ({
    id: i,
    author: `Sample user ${i + 1}`,
    ...samples[(start + i) % samples.length],
  }))
}

export function getAverage(reviews) {
  const total = reviews.reduce((sum, review) => sum + review.rating, 0)
  return total / reviews.length
}
