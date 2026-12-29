import { useState } from 'react'
import CafeMap from './components/CafeMap.jsx'
import CafeCard from './components/CafeCard.jsx'
import CafeList from './components/CafeList.jsx'
import { cafes } from './data/cafes.js'
import { moreCafes } from './data/moreCafes.js'

const allCafes = [...cafes, ...moreCafes]
const pinnedCafes = allCafes.filter((cafe) => cafe.lat)

export default function App() {
  const [selectedId, setSelectedId] = useState(null)
  const [isListOpen, setIsListOpen] = useState(false)
  const selectedCafe = allCafes.find((cafe) => cafe.id === selectedId)

  function openList() {
    setSelectedId(null)
    setIsListOpen(true)
  }

  function chooseFromList(id) {
    setIsListOpen(false)
    setSelectedId(id)
  }

  return (
    <main className="app">
      <CafeMap cafes={pinnedCafes} selectedCafe={selectedCafe} onSelect={setSelectedId} />

      <header className="brand">
        <h1>KapeTa</h1>
        <button onClick={openList}>See all {allCafes.length} cafe spots</button>
      </header>

      {selectedCafe && (
        <CafeCard key={selectedCafe.id} cafe={selectedCafe} onClose={() => setSelectedId(null)} />
      )}

      {isListOpen && (
        <CafeList cafes={allCafes} onSelect={chooseFromList} onClose={() => setIsListOpen(false)} />
      )}
    </main>
  )
}
