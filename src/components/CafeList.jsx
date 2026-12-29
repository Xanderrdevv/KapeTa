import { useEffect, useState } from 'react'

const statusLabels = {
  closed: 'Closed',
  temporary: 'Temporarily closed',
  unconfirmed: 'Not confirmed',
}

// Makes "Café" and "cafe" match when searching.
function simplify(text) {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/[’']/g, '').toLowerCase()
}

export default function CafeList({ cafes, onSelect, onClose }) {
  const [search, setSearch] = useState('')

  useEffect(() => {
    const closeOnEscape = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [onClose])

  const results = cafes
    .filter((cafe) => simplify(`${cafe.name} ${cafe.address ?? ''}`).includes(simplify(search.trim())))
    .sort((a, b) => a.name.localeCompare(b.name))

  return (
    <section className="list-panel" aria-labelledby="list-title">
      <div className="list-top">
        <h2 id="list-title">Cafe spots</h2>
        <button className="list-close" onClick={onClose}>
          Back to map
        </button>
        <label htmlFor="cafe-search">Search by name or street</label>
        <input
          id="cafe-search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          autoComplete="off"
        />
      </div>

      {results.length === 0 ? (
        <p className="list-empty">No cafe matches “{search}”. Try a shorter name or a street.</p>
      ) : (
        <ul>
          {results.map((cafe) => (
            <li key={cafe.id}>
              <button onClick={() => onSelect(cafe.id)}>
                <b>{cafe.name}</b>
                <span>{cafe.address ?? 'Cagayan de Oro'}</span>
                {cafe.status && <em>{statusLabels[cafe.status]}</em>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
