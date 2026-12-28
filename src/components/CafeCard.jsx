import { useEffect, useRef } from 'react'
import CafePhoto from './CafePhoto.jsx'
import Reviews from './Reviews.jsx'

function googleMapsUrl(cafe) {
  // Search by name when we know the street. Otherwise open the exact point.
  const query = cafe.address
    ? `${cafe.name}, ${cafe.address}, Cagayan de Oro`
    : `${cafe.lat},${cafe.lng}`
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

function facebookUrl(cafe) {
  if (cafe.facebook) return cafe.facebook
  return `https://www.facebook.com/search/top?q=${encodeURIComponent(`${cafe.name} Cagayan de Oro`)}`
}

export default function CafeCard({ cafe, onClose }) {
  const closeButton = useRef(null)

  useEffect(() => {
    closeButton.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    const closeOnEscape = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [onClose])

  return (
    <section className="card" aria-labelledby="cafe-name">
      <button ref={closeButton} className="card-close" onClick={onClose} aria-label="Close cafe details">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </button>

      <div className="card-scroll">
        <CafePhoto cafe={cafe} />

        <div className="card-body">
          <h2 id="cafe-name">{cafe.name}</h2>
          <address>
            {cafe.address ? `${cafe.address}, Cagayan de Oro` : 'Cagayan de Oro. Street not listed yet.'}
          </address>
          {cafe.hours && <p className="hours">{cafe.hours}</p>}

          <div className="actions">
            <a className="button button-main" href={googleMapsUrl(cafe)} target="_blank" rel="noreferrer">
              Google Maps
            </a>
            <a className="button" href={facebookUrl(cafe)} target="_blank" rel="noreferrer">
              {cafe.facebook ? 'Facebook' : 'Find on Facebook'}
            </a>
          </div>

          <Reviews cafeId={cafe.id} />
        </div>
      </div>
    </section>
  )
}
