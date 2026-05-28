import './About.css'

const SOCIALS = [
  { label: 'Spotify',     url: 'https://open.spotify.com/artist/5so24syrMXFPFhAqQpZFf3' },
  { label: 'Apple Music', url: 'https://music.apple.com/us/artist/sir-surrell/1478859945' },
  { label: 'Audiomack',   url: 'https://audiomack.com/sir-surrell' },
  { label: 'YouTube',     url: 'https://www.youtube.com/@sirsurrellmusic' },
]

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
            {SOCIALS.map(function(s) {
              return (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bio__social-link"
                >
                  {s.label}
                </a>
              )
            })}
          </div>
        </div>

        <div className="bio__text-col">
          <h2 className="bio__name">Sir Surrell</h2>
          <p className="bio__genre">Hip-Hop &middot; Afrobeats &middot; Live Performer</p>

          <p className="bio__para">
            Sir Surrell is a bold, boundary-pushing artist carving his lane at the intersection
            of Hip-Hop and Afrobeats. With a sound rooted in authentic storytelling, infectious
            rhythm, and unrelenting energy, every track is a statement.
          </p>
          <p className="bio__para">
            From the streets to the stage, Sir Surrell has built a catalogue that spans hard-hitting
            singles like <em>ILLEST ON THE BLOCK</em>, <em>Vices</em>, and <em>3AM IN SUKHUMVIT</em>
            to his debut album <em>Run With the Wolves</em> (2021). Each release pushes the sound
            further.
          </p>
          <p className="bio__para">
            Whether performing at packed venues or dropping new music, Sir Surrell brings heat
            every time. The culture feels it — and he's only just getting started.
          </p>

          <div className="bio__highlights">
            {[
              { icon: '🎤', label: 'Performer' },
              { icon: '🎵', label: 'Songwriter' },
              { icon: '🔥', label: 'Trendsetter' },
            ].map(function(item) {
              return (
                <div key={item.label} className="bio__highlight">
                  <span className="bio__highlight-icon">{item.icon}</span>
                  <span className="bio__highlight-label">{item.label}</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

    </main>
  )
}