import { Link } from 'react-router-dom'

export default function SongCard({ song, index }) {
  return (
    <Link to={`/lycris/${song.id}`} className="song-card">
      <span className="song-number">{String(index + 1).padStart(2, '0')}</span>
      <h2>{song.title}</h2>
      <span className="song-arrow">‹</span>
    </Link>
  )
}
