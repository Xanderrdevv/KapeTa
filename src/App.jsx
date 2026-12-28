import { useState } from 'react'
import CafeMap from './components/CafeMap.jsx'
import CafeCard from './components/CafeCard.jsx'
import { cafes } from './data/cafes.js'

export default function App() {
  const [selectedId, setSelectedId] = useState(null)
  const selectedCafe = cafes.find((cafe) => cafe.id === selectedId)

  return (
    <main className="app">
      <CafeMap cafes={cafes} selectedCafe={selectedCafe} onSelect={setSelectedId} />

      <header className="brand">
        <h1>KapeTa</h1>
        <p>{cafes.length} cafes in Cagayan de Oro</p>
      </header>

      {selectedCafe && (
        <CafeCard key={selectedCafe.id} cafe={selectedCafe} onClose={() => setSelectedId(null)} />
      )}
    </main>
  )
}
