import { Link } from 'react-router-dom'
import './Home.css'

const TICKER_ITEMS = [
  'Hip-Hop', 'Afrobeats', 'Sir Surrell', 'Live Shows', 'New Music',
  'Hip-Hop', 'Afrobeats', 'Sir Surrell', 'Live Shows', 'New Music',
]

export default function Home() {
  return (
    <main className="home noise">

      {/* ─── Hero ─── */}
      <section className="hero">
        <div className="hero__bg-text" aria-hidden="true">SURRELL</div>

        <div className="hero__content">
          <p className="section-label fade-up fade-up-1">Official Artist Site</p>
          <h1 className="hero__name fade-up fade-up-2">
            Sir<br /><span>Surrell</span>
          </h1>
          <p className="hero__tagline fade-up fade-up-3">
            Hip-Hop &amp; Afrobeats artist bringing bold sound and raw energy.
          </p>
          <div className="hero__ctas fade-up fade-up-4">
            <Link to="/music" className="btn-primary">Listen Now</Link>
            <Link to="/bookings" className="btn-outline">Book a Show</Link>
          </div>
        </div>

        <div className="hero__scroll-hint" aria-hidden="true">
          <span />
          <p>Scroll</p>
        </div>
      </section>

      {/* ─── Ticker ─── */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {TICKER_ITEMS.map((item, i) => (
            <span key={i} className="ticker__item">
              {item} <span className="ticker__dot">◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* ─── Stats ─── */}
      <section className="stats">
        {[
          { value: '50+', label: 'Live Shows' },
          { value: '10+', label: 'Cities' },
          { value: '5+', label: 'Years Active' },
          { value: '∞', label: 'Energy' },
        ].map(({ value, label }) => (
          <div key={label} className="stats__item">
            <span className="stats__value">{value}</span>
            <span className="stats__label">{label}</span>
          </div>
        ))}
      </section>

      {/* ─── Feature Cards ─── */}
      <section className="features">
        <div className="features__header">
          <p className="section-label">Explore</p>
          <h2 className="section-title">What's Good</h2>
          <div className="gold-line" />
        </div>

        <div className="features__grid">
          {[
            { title: 'New Music', desc: 'Fresh drops and latest releases.', path: '/music', tag: 'Stream' },
            { title: 'Gallery',   desc: 'Behind the scenes and live shots.', path: '/gallery', tag: 'View' },
            { title: 'Bookings', desc: 'Bring Sir Surrell to your event.', path: '/bookings', tag: 'Book' },
          ].map(({ title, desc, path, tag }) => (
            <Link to={path} key={title} className="feat-card">
              <div className="feat-card__tag">{tag}</div>
              <h3 className="feat-card__title">{title}</h3>
              <p className="feat-card__desc">{desc}</p>
              <span className="feat-card__arrow">→</span>
            </Link>
          ))}
        </div>
      </section>

    </main>
  )
}