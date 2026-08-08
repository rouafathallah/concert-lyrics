import Header from '../components/header.jsx'
import SongCard from '../components/songCard.jsx'
import ConcertBackground from '../components/concertBackground.jsx'
import { songs } from '../data/songs.jsx'

export default function Home() {
  return (
    <>
      <ConcertBackground />
      <main dir="rtl" className="page">
        <Header />
        <section className="song-list">
          {songs.map((song, index) => (
            <SongCard key={song.id} song={song} index={index} />
          ))}
        </section>
      </main>
    </>
  )
}
