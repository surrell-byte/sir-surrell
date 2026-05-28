import { useState } from 'react'
import './Music.css'

const TRACKS = [
  { id: 1, title: 'On Top',        feat: '',               duration: '3:12', plays: '42K' },
  { id: 2, title: 'Wave Season',   feat: 'ft. Kairo',      duration: '3:47', plays: '28K' },
  { id: 3, title: 'Lagos Nights',  feat: '',               duration: '4:01', plays: '65K' },
  { id: 4, title: 'No Ceilings',   feat: 'ft. Maia J',     duration: '2:58', plays: '18K' },
  { id: 5, title: 'Real Estate',   feat: '',               duration: '3:33', plays: '31K' },
  { id: 6, title: 'Golden Hour',   feat: 'ft. D. Reeves',  duration: '4:15', plays: '54K' },
]

const PLATFORMS = [
  { name: 'Spotify',       color: '#1DB954' },
  { name: 'Apple Music',   color: '#fc3c44' },
  { name: 'YouTube Music', color: '#FF0000' },
  { name: 'Audiomack',     color: '#FFA500' },
  { name: 'Boomplay',      color: '#ff6b35' },
]

function PlatformCard({ name, color }) {
  const [hovered, setHovered] = useState(false)

  function handleEnter() {
    setHovered(true)
  }

  function handleLeave() {
    setHovered(false)
  }

  return (
    <a
      href="#"
      className="platform-card"
      style={{ borderColor: hovered ? color : 'rgba(255,184,0,0.2)' }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <span className="platform-card__dot" style={{ background: color }} />
      <span className="platform-card__name">{name}</span>
      <span
        className="platform-card__arrow"
        style={{ color: hovered ? color : '#888' }}
      >
        &rarr;
      </span>
    </a>
  )
}

export default function Music() {
  return (
    <main className="page music noise">

      {/* Header */}
      <section className="music-hero">
        <div className="music-hero__inner">
          <p className="section-label fade-up fade-up-1">Discography</p>
          <h1 className="section-title fade-up fade-up-2">The Music</h1>
          <div className="gold-line fade-up fade-up-3" />
        </div>
        <div className="music-hero__bg-text" aria-hidden="true">MUSIC</div>
      </section>

      {/* Featured Release */}
      <section className="featured-release">
        <div className="featured-release__art">
          <span>Album Art</span>
          <div className="featured-release__play">&#9654;</div>
        </div>
        <div className="featured-release__info">
          <p className="section-label">Latest Release</p>
          <h2 className="featured-release__title">Golden Hour</h2>
          <p className="featured-release__meta">EP · 2024 · 6 Tracks</p>
          <p className="featured-release__desc">
            Sir Surrell's most refined work yet. Six tracks blending hard bars with Afrobeats
            grooves that hit different at golden hour.
          </p>
          <div className="featured-release__ctas">
            <a href="#" className="btn-primary">Stream Now</a>
          </div>
        </div>
      </section>

      {/* Tracklist */}
      <section className="tracklist">
        <div className="tracklist__header">
          <p className="section-label">Tracklist</p>
          <h2 className="section-title">All Tracks</h2>
          <div className="gold-line" />
        </div>
        <ul className="tracklist__list">
          {TRACKS.map(function(track, i) {
            return (
              <li key={track.id} className="track-row">
                <span className="track-row__num">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="track-row__info">
                  <span className="track-row__title">{track.title}</span>
                  {track.feat && (
                    <span className="track-row__feat">{track.feat}</span>
                  )}
                </div>
                <span className="track-row__plays">{track.plays}</span>
                <span className="track-row__duration">{track.duration}</span>
                <button className="track-row__play">&#9654;</button>
              </li>
            )
          })}
        </ul>
      </section>

      {/* Streaming Platforms */}
      <section className="platforms">
        <p className="section-label">Listen On</p>
        <h2 className="section-title">All Platforms</h2>
        <div className="gold-line" />
        <div className="platforms__grid">
          {PLATFORMS.map(function(platform) {
            return (
              <PlatformCard
                key={platform.name}
                name={platform.name}
                color={platform.color}
              />
            )
          })}
        </div>
      </section>

    </main>
  )
}
