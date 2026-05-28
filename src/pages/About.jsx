import './About.css'

export default function About() {
  return (
    <main className="page about noise">

      <section className="about-hero">
        <div className="about-hero__inner">
          <p className="section-label fade-up fade-up-1">The Story</p>
          <h1 className="section-title fade-up fade-up-2">About Sir Surrell</h1>
          <div className="gold-line fade-up fade-up-3" />
        </div>
        <div className="about-hero__bg-text" aria-hidden="true">ABOUT</div>
      </section>

      <section className="bio">
        <div className="bio__image-col">
          <img
            src="/src/assets/about-photo.jpg"
            alt="Sir Surrell"
            className="bio__photo"
          />
          <div className="bio__social">
            {['Instagram', 'Twitter', 'Spotify', 'YouTube'].map(function(s) {
              return (
                <a key={s} href="#" className="bio__social-link">{s}</a>
              )
            })}
          </div>
        </div>

        <div className="bio__text-col">
          <h2 className="bio__name">Sir Surrell</h2>
          <p className="bio__genre">Hip-Hop · Afrobeats · Live Performer</p>

          <p className="bio__para">
            Sir Surrell is a bold, boundary-pushing artist carving his lane at the intersection
            of Hip-Hop and Afrobeats. With a sound rooted in authentic storytelling, infectious
            rhythm, and unrelenting energy, every track is a statement.
          </p>
          <p className="bio__para">
            Born and bred with a passion for music that transcends borders, Sir Surrell brings
            the heat whether it's an intimate venue or a packed festival stage. His performances
            are not just concerts — they're experiences.
          </p>
          <p className="bio__para">
            With a growing catalogue and a fanbase that feels the music in their bones, Sir
            Surrell is only just getting started.
          </p>

          <div className="bio__highlights">
            {[
              { icon: '🎤', label: 'Performer' },
              { icon: '🎵', label: 'Songwriter' },
              { icon: '🔥', label: 'Trendsetter' },
            ].map(function({ icon, label }) {
              return (
                <div key={label} className="bio__highlight">
                  <span className="bio__highlight-icon">{icon}</span>
                  <span className="bio__highlight-label">{label}</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

    </main>
  )
}