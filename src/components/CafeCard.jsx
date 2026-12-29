import { useEffect, useRef } from 'react'
import CafePhoto from './CafePhoto.jsx'
import Reviews from './Reviews.jsx'

const statusNotes = {
  closed: 'Reported permanently closed.',
  temporary: 'Reported temporarily closed. Check before you go.',
  unconfirmed: 'Not confirmed yet. Check before you go.',
}

function googleMapsUrl(cafe) {
  // Open the cafe's own Google Maps page if we have it.
  // Next best is the exact point. We never search by name, because that can
  // open the wrong business. With neither, the card has no Google Maps button.
  if (cafe.googleMaps) return cafe.googleMaps
  if (cafe.googlePlaceId) {
    const name = encodeURIComponent(`${cafe.name}, Cagayan de Oro`)
    return `https://www.google.com/maps/search/?api=1&query=${name}&query_place_id=${cafe.googlePlaceId}`
  }
  if (cafe.lat && !cafe.approximate) return `https://www.google.com/maps/search/?api=1&query=${cafe.lat},${cafe.lng}`
  return null
}

function facebookUrl(cafe) {
  if (cafe.facebook) return cafe.facebook
  return `https://www.facebook.com/search/top?q=${encodeURIComponent(`${cafe.name} Cagayan de Oro`)}`
}

export default function CafeCard({ cafe, onClose }) {
  const closeButton = useRef(null)
  const mapsUrl = googleMapsUrl(cafe)
  const hasGooglePage = Boolean(cafe.googleMaps || cafe.googlePlaceId)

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
          {cafe.status && <p className="status-note">{statusNotes[cafe.status]}</p>}
          {cafe.approximate && (
            <p className="unpinned-note">
              Approximate pin. {hasGooglePage ? 'Open Google Maps for the exact spot.' : 'Ask on Facebook for the exact spot.'}
            </p>
          )}
          {!cafe.lat && (
            <p className="unpinned-note">
              No pin on our map yet. {mapsUrl ? 'Use Google Maps to find it.' : 'Ask on Facebook for directions.'}
            </p>
          )}
          {cafe.hours && <p className="hours">{cafe.hours}</p>}

          <div className="actions">
            {mapsUrl && (
              <a className="button button-main" href={mapsUrl} target="_blank" rel="noreferrer">
                Google Maps
              </a>
            )}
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
