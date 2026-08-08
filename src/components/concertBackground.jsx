const SPARKS = [
  { t: '14%', l: '8%', s: 5, d: '0s', c: '#ffe6b8' },
  { t: '22%', l: '84%', s: 4, d: '1.4s', c: '#ff9ccb' },
  { t: '36%', l: '6%', s: 3, d: '0.8s', c: '#ff7ac0' },
  { t: '43%', l: '91%', s: 6, d: '2.2s', c: '#ffe6b8' },
  { t: '56%', l: '13%', s: 4, d: '1.8s', c: '#ff9ccb' },
  { t: '64%', l: '86%', s: 5, d: '0.4s', c: '#d9a4ff' },
  { t: '74%', l: '20%', s: 3, d: '2.6s', c: '#ffb0d8' },
  { t: '80%', l: '74%', s: 4, d: '3.1s', c: '#ffe6b8' },
  { t: '30%', l: '50%', s: 3, d: '1.1s', c: '#ffd3ef' },
  { t: '50%', l: '46%', s: 4, d: '2.9s', c: '#ff7ac0' },
]

const NOTES = [
  { t: '74%', l: '6%', s: 46, c: '#ff7ac0', d: '0s', r: -12, o: 0.8 },
  { t: '78%', l: '16%', s: 30, c: '#ffe6b8', d: '1.1s', r: 8, o: 0.7 },
  { t: '71%', l: '26%', s: 52, c: '#ff4fa3', d: '0.5s', r: 5, o: 0.85 },
  { t: '80%', l: '37%', s: 34, c: '#c9a0ff', d: '1.8s', r: -7, o: 0.65 },
  { t: '73%', l: '47%', s: 42, c: '#ff9ccb', d: '0.9s', r: 10, o: 0.8 },
  { t: '82%', l: '57%', s: 28, c: '#ffe6b8', d: '2.3s', r: -14, o: 0.7 },
  { t: '75%', l: '66%', s: 50, c: '#ff4fa3', d: '0.2s', r: 6, o: 0.85 },
  { t: '79%', l: '77%', s: 32, c: '#ff9ccb', d: '1.5s', r: -9, o: 0.7 },
  { t: '72%', l: '87%', s: 44, c: '#ffe6b8', d: '0.7s', r: 12, o: 0.8 },
  { t: '83%', l: '95%', s: 26, c: '#c9a0ff', d: '2.0s', r: -5, o: 0.65 },
]

function NoteSingle({ color }) {
  return (
    <svg viewBox="-10 -45 42 55" fill={color} stroke={color}>
      <ellipse cx="0" cy="0" rx="7" ry="5" transform="rotate(-20 0 0)" />
      <path d="M6 -2 L6 -36" strokeWidth="3" fill="none" />
      <path d="M6 -36 C 21 -34 23 -22 16 -12" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function NoteDouble({ color }) {
  return (
    <svg viewBox="-12 -42 52 52" fill={color} stroke={color}>
      <ellipse cx="0" cy="0" rx="7" ry="5" transform="rotate(-20 0 0)" />
      <ellipse cx="24" cy="0" rx="7" ry="5" transform="rotate(-20 24 0)" />
      <path d="M6 -2 L6 -36" strokeWidth="3" fill="none" />
      <path d="M30 -2 L30 -36" strokeWidth="3" fill="none" />
      <path d="M6 -36 L30 -36" strokeWidth="3" fill="none" />
      <path d="M6 -31 L30 -31" strokeWidth="2.2" fill="none" />
    </svg>
  )
}

export default function ConcertBackground() {
  return (
    <div className="concert-bg" aria-hidden="true">
      <div className="bg-tint" />
      <div className="bg-glow" />
      <div className="bg-vignette" />

      {SPARKS.map((s, i) => (
        <span
          key={i}
          className="spark"
          style={{
            top: s.t,
            left: s.l,
            width: s.s,
            height: s.s,
            background: s.c,
            animationDelay: s.d,
          }}
        />
      ))}

      <div className="spotlight sp-left" />
      <div className="spotlight sp-right" />
      <div className="spotlight sp-center" />

      <div className="music-notes">
        {NOTES.map((n, i) => (
          <div
            key={i}
            className="music-note"
            style={{
              top: n.t,
              left: n.l,
              width: n.s,
              color: n.c,
              opacity: n.o,
              animationDelay: n.d,
              transform: `rotate(${n.r}deg)`,
            }}
          >
            {i % 2 === 0 ? <NoteDouble color={n.c} /> : <NoteSingle color={n.c} />}
          </div>
        ))}
        <div className="notes-fade" />
      </div>
    </div>
  )
}
