import { useState } from 'react'
import './Music.css'

const RELEASES = [
  { id: 1,  title: 'ILLEST ON THE BLOCK', type: 'Single', year: '2025', feat: '' },
  { id: 2,  title: '3AM IN SUKHUMVIT',    type: 'Single', year: '2025', feat: '' },
  { id: 3,  title: 'Vices',               type: 'Single', year: '2025', feat: '' },
  { id: 4,  title: 'Wave',                type: 'Single', year: '2025', feat: 'feat. Rel Daniels' },
  { id: 5,  title: "Turnin' Shit Up",     type: 'Single', year: '2024', feat: '' },
  { id: 6,  title: 'Talk About It',       type: 'Single', year: '2022', feat: 'feat. Trap Sinatra' },
  { id: 7,  title: 'Frank Gallagher',     type: 'Single', year: '2020', feat: '' },
  { id: 8,  title: 'Run With the Wolves', type: 'Album',  year: '2021', feat: '' },
]

const PLATFORMS = [
  {
    name: 'Spotify',
    color: '#1DB954',
    url: 'https://open.spotify.com/artist/5so24syrMXFPFhAqQpZFf3',
  },
  {
    name: 'Apple Music',
    color: '#fc3c44',
    url: 'https://music.apple.com/us/artist/sir-surrell/1478859945',
  },
  {
    name: 'Audiomack',
    color: '#FFA500',
    url: 'https://audiomack.com/sir-surrell',
  },
  {
    name: 'YouTube',
    color: '#FF0000',
    url: 'https://www.youtube.com/@sirsurrellmusic',
  },
]

function PlatformCard({ name, color, url }) {
  const [hovered, setHovered] = useState(false)

  function handleEnter() { setHovered(true) }
  function handleLeave() { setHovered(false) }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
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
          <img
            src="/src/assets/illest-cover.jpg"
            alt="ILLEST ON THE BLOCK"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          <div className="featured-release__play">&#9654;</div>
        </div>
        <div className="featured-release__info">
          <p className="section-label">Latest Release</p>
          <h2 className="featured-release__title">ILLEST ON THE BLOCK</h2>
          <p className="featured-release__meta">Single &middot; 2025</p>
          <p className="featured-release__desc">
            The latest from Sir Surrell. Bold, unapologetic, and built to move crowds.
            Stream it now on all platforms.
          </p>
          <div className="featured-release__ctas">
            <a
              href="https://open.spotify.com/artist/5so24syrMXFPFhAqQpZFf3"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Stream Now
            </a>
          </div>
        </div>
      </section>

      {/* Discography */}
      <section className="tracklist">
        <div className="tracklist__header">
          <p className="section-label">Full Catalog</p>
          <h2 className="section-title">All Releases</h2>
          <div className="gold-line" />
        </div>
        <ul className="tracklist__list">
          {RELEASES.map(function(release, i) {
            return (
              <li key={release.id} className="track-row">
                <span className="track-row__num">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="track-row__info">
                  <span className="track-row__title">{release.title}</span>
                  {release.feat && (
                    <span className="track-row__feat">{release.feat}</span>
                  )}
                </div>
                <span className="track-row__plays">{release.type}</span>
                <span className="track-row__duration">{release.year}</span>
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
                url={platform.url}
              />
            )
          })}
        </div>
      </section>

    </main>
  )
}