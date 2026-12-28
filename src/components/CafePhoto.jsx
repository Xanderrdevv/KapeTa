// Shows the cafe's photo, or a drawn cup when there is no photo yet.
export default function CafePhoto({ cafe }) {
  if (cafe.photo) {
    return <img className="photo" src={cafe.photo} alt={`Photo of ${cafe.name}`} />
  }

  return (
    <div className="photo photo-empty">
      <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="400" height="200" fill="#f2b21b" />
        <ellipse cx="206" cy="112" rx="92" ry="90" fill="#d99a0c" />
        <circle cx="200" cy="102" r="88" fill="#fff" />
        <circle cx="200" cy="102" r="68" fill="#e4ece9" />
        <rect x="240" y="92" width="62" height="20" rx="10" fill="#fff" transform="rotate(-28 200 102)" />
        <circle cx="200" cy="102" r="54" fill="#fff" />
        <circle cx="200" cy="102" r="46" fill="#3d2117" />
        <circle cx="200" cy="102" r="40" fill="#8a5230" />
        <path d="M200 130c-16-13-25-22-25-33a13 13 0 0 1 25-6 13 13 0 0 1 25 6c0 11-9 20-25 33z" fill="#fbe9c8" />
      </svg>
      <p>No photo yet</p>
    </div>
  )
}
