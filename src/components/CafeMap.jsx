import { useEffect, useState } from 'react'
import L from 'leaflet'
import { MapContainer, Marker, TileLayer, useMap, useMapEvents, ZoomControl } from 'react-leaflet'

const CITY_CENTER = [8.4785, 124.6475]

const cupSvg = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 9h11v5.5a4.5 4.5 0 0 1-4.5 4.5h-2A4.5 4.5 0 0 1 5 14.5z" fill="currentColor"/>
    <path d="M16 10.5h1.2a2.3 2.3 0 0 1 0 4.6H16M8.5 3.5v3M12.5 3.5v3"
      fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`

// Leaflet pins are plain HTML, so the icon is a string instead of JSX.
function makeIcon(size, className) {
  return L.divIcon({
    className,
    html: `<span class="pin-shape">${cupSvg}</span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size * 1.15], // the tip of the pin sits on the cafe
  })
}

const icons = {
  small: makeIcon(28, 'pin'),
  normal: makeIcon(38, 'pin'),
  smallClosed: makeIcon(28, 'pin pin-closed'),
  normalClosed: makeIcon(38, 'pin pin-closed'),
  selected: makeIcon(50, 'pin pin-selected'),
}

function chooseIcon(cafe, isSelected, zoom) {
  if (isSelected) return icons.selected
  const isSmall = zoom < 15
  if (cafe.status === 'closed') return isSmall ? icons.smallClosed : icons.normalClosed
  return isSmall ? icons.small : icons.normal
}

function Pins({ cafes, selectedCafe, onSelect }) {
  const map = useMap()
  const [zoom, setZoom] = useState(map.getZoom())

  useMapEvents({
    zoomend: () => setZoom(map.getZoom()),
    click: () => onSelect(null),
  })

  // Move the chosen pin into the part of the map the card doesn't cover.
  useEffect(() => {
    if (!selectedCafe?.lat) return
    const targetZoom = Math.max(map.getZoom(), 16)
    const isWide = window.matchMedia('(min-width: 720px)').matches
    const { x: width, y: height } = map.getSize()
    const offset = isWide ? [-Math.min(200, width / 5), 0] : [0, height * 0.32]
    const point = map.project([selectedCafe.lat, selectedCafe.lng], targetZoom).add(offset)
    const animate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    map.setView(map.unproject(point, targetZoom), targetZoom, { animate })
  }, [map, selectedCafe])

  return cafes.map((cafe) => {
    const isSelected = cafe.id === selectedCafe?.id
    return (
      <Marker
        key={cafe.id}
        position={[cafe.lat, cafe.lng]}
        icon={chooseIcon(cafe, isSelected, zoom)}
        title={cafe.name}
        alt={cafe.name}
        zIndexOffset={isSelected ? 1000 : 0}
        eventHandlers={{ click: () => onSelect(cafe.id) }}
      />
    )
  })
}

export default function CafeMap({ cafes, selectedCafe, onSelect }) {
  const [tilesFailed, setTilesFailed] = useState(false)

  return (
    <>
      <MapContainer
        className="map"
        center={CITY_CENTER}
        zoom={14}
        minZoom={12}
        zoomControl={false}
        attributionControl={false}
      >
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
          eventHandlers={{
            tileerror: () => setTilesFailed(true),
            tileload: () => setTilesFailed(false),
          }}
        />
        <ZoomControl position="topright" />
        <Pins cafes={cafes} selectedCafe={selectedCafe} onSelect={onSelect} />
      </MapContainer>

      {/* OpenStreetMap is free, but this credit must stay visible. */}
      <a
        className="osm-credit"
        href="https://www.openstreetmap.org/copyright"
        target="_blank"
        rel="noreferrer"
      >
        © OpenStreetMap contributors
      </a>

      {tilesFailed && (
        <p className="map-notice" role="status">
          The map isn’t loading. Check your internet connection.
        </p>
      )}
    </>
  )
}
