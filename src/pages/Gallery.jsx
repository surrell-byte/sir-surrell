import { useState } from 'react'
import './Gallery.css'

const FILTERS = ['All', 'Shows', 'Studio', 'BTS']

const ITEMS = [
  { id: 1, cat: 'Shows',  size: 'tall',   src: '/src/assets/gallery/show1.jpg',   alt: 'Live show' },
  { id: 2, cat: 'Studio', size: 'normal', src: '/src/assets/gallery/studio1.jpg', alt: 'In the studio' },
  { id: 3, cat: 'BTS',    size: 'wide',   src: '/src/assets/gallery/bts1.jpg',    alt: 'Behind the scenes' },
  { id: 4, cat: 'Shows',  size: 'normal', src: '/src/assets/gallery/show2.jpg',   alt: 'Live show' },
  { id: 5, cat: 'Studio', size: 'tall',   src: '/src/assets/gallery/studio2.jpg', alt: 'In the studio' },
  { id: 6, cat: 'BTS',    size: 'normal', src: '/src/assets/gallery/bts2.jpg',    alt: 'Behind the scenes' },
  { id: 7, cat: 'Shows',  size: 'wide',   src: '/src/assets/gallery/show3.jpg',   alt: 'Live show' },
  { id: 8, cat: 'Studio', size: 'normal', src: '/src/assets/gallery/studio3.jpg', alt: 'In the studio' },
  { id: 9, cat: 'BTS',    size: 'tall',   src: '/src/assets/gallery/bts3.jpg',    alt: 'Behind the scenes' },
]

export default function Gallery() {
  const [active, setActive] = useState('All')
  const [lightbox, setLightbox] = useState(null)

  const filtered = active === 'All'
    ? ITEMS
    : ITEMS.filter(function(i) { return i.cat === active })

  function openLightbox(item) { setLightbox(item) }
  function closeLightbox() { setLightbox(null) }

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

      <div className="gallery-filters">
        {FILTERS.map(function(f) {
          return (
            <button
              key={f}
              className={'gallery-filter-btn' + (active === f ? ' active' : '')}
              onClick={function() { setActive(f) }}
            >
              {f}
            </button>
          )
        })}
      </div>

      <div className="gallery-grid">
        {filtered.map(function(item) {
          return (
            <div
              key={item.id}
              className={'gallery-item gallery-item--' + item.size}
              onClick={function() { openLightbox(item) }}
            >
              <img src={item.src} alt={item.alt} className="gallery-item__img" />
              <div className="gallery-item__overlay">
                <span className="gallery-item__cat">{item.cat}</span>
                <span className="gallery-item__zoom">&#x2922;</span>
              </div>
            </div>
          )
        })}
      </div>

      {lightbox && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox__close" onClick={closeLightbox}>&#x2715;</button>
          <img src={lightbox.src} alt={lightbox.alt} className="lightbox__img" />
        </div>
      )}

    </main>
  )
}