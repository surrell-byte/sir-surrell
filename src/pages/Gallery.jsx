import { useState } from 'react'
import './Gallery.css'

const FILTERS = ['All', 'Shows', 'Studio', 'BTS']

const ITEMS = [
  { id: 1, cat: 'Shows',  size: 'tall',  gradient: 'linear-gradient(135deg,#1a0e00,#3d2800)' },
  { id: 2, cat: 'Studio', size: 'normal', gradient: 'linear-gradient(135deg,#0a0a0a,#1f1f00)' },
  { id: 3, cat: 'BTS',    size: 'wide',  gradient: 'linear-gradient(135deg,#120000,#2e0a00)' },
  { id: 4, cat: 'Shows',  size: 'normal', gradient: 'linear-gradient(135deg,#001020,#002a40)' },
  { id: 5, cat: 'Studio', size: 'tall',  gradient: 'linear-gradient(135deg,#0f0f00,#2a2000)' },
  { id: 6, cat: 'BTS',    size: 'normal', gradient: 'linear-gradient(135deg,#100010,#280028)' },
  { id: 7, cat: 'Shows',  size: 'wide',  gradient: 'linear-gradient(135deg,#001010,#003030)' },
  { id: 8, cat: 'Studio', size: 'normal', gradient: 'linear-gradient(135deg,#1a0500,#3d1500)' },
  { id: 9, cat: 'BTS',    size: 'tall',  gradient: 'linear-gradient(135deg,#080808,#1a1a00)' },
]

export default function Gallery() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? ITEMS : ITEMS.filter(i => i.cat === active)

  return (
    <main className="page gallery noise">

      <section className="gallery-hero">
        <div className="gallery-hero__inner">
          <p className="section-label fade-up fade-up-1">Visual Archive</p>
          <h1 className="section-title fade-up fade-up-2">Gallery</h1>
          <div className="gold-line fade-up fade-up-3" />
        </div>
        <div className="gallery-hero__bg-text" aria-hidden="true">GALLERY</div>
      </section>

      {/* Filters */}
      <div className="gallery-filters">
        {FILTERS.map(f => (
          <button
            key={f}
            className={`gallery-filter-btn ${active === f ? 'active' : ''}`}
            onClick={() => setActive(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="gallery-grid">
        {filtered.map(item => (
          <div
            key={item.id}
            className={`gallery-item gallery-item--${item.size}`}
            style={{ background: item.gradient }}
          >
            <div className="gallery-item__overlay">
              <span className="gallery-item__cat">{item.cat}</span>
              <span className="gallery-item__zoom">⤢</span>
            </div>
          </div>
        ))}
      </div>

    </main>
  )
}