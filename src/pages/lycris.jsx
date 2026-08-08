import { Link, useParams } from 'react-router-dom'
import ConcertBackground from '../components/concertBackground.jsx'
import { songs } from '../data/songs.jsx'

export default function Lycris() {
  const { id } = useParams()
  const song = songs.find((s) => s.id === Number(id))

  if (!song) {
    return (
      <>
        <ConcertBackground />
        <main dir="rtl" className="lycris-page page">
          <Link to="/" className="back-btn">→ رجوع</Link>
          <p>هذه الأغنية غير موجودة</p>
        </main>
      </>
    )
  }

  return (
    <>
      <ConcertBackground />
      <main dir="rtl" className="lycris-page page">
        <Link to="/" className="back-btn">→ رجوع</Link>
        <h1 className="song-title">{song.title}</h1>
        <div className="lyrics-card">
          {song.sections.map((section, i) => (
            <div key={i} className="lyric-section">
              {section.title && <h2 className="section-title">{section.title}</h2>}
              {section.lyrics.split('\n').map((line, j) => (
                <p key={j} className="lyric-line">{line}</p>
              ))}
            </div>
          ))}
        </div>
      </main>
    </>
  )
}
