import { useState } from 'react'
import './Bookings.css'

export default function Bookings() {
  const [form, setForm] = useState({
    name: '', email: '', eventType: '', date: '', location: '', budget: '', message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="page bookings noise">

      <section className="bookings-hero">
        <div className="bookings-hero__inner">
          <p className="section-label fade-up fade-up-1">Work Together</p>
          <h1 className="section-title fade-up fade-up-2">Book Sir Surrell</h1>
          <div className="gold-line fade-up fade-up-3" />
          <p className="bookings-hero__sub fade-up fade-up-4">
            Concerts · Festivals · Private Events · Brand Activations
          </p>
        </div>
        <div className="bookings-hero__bg-text" aria-hidden="true">BOOK</div>
      </section>

      <div className="bookings-body">

        {/* ─── Info cards ─── */}
        <aside className="bookings-info">
          <h2 className="bookings-info__title">Get In Touch</h2>
          <p className="bookings-info__sub">
            Fill in the form and the team will respond within 48 hours.
          </p>

          {[
            { icon: '✉', label: 'Email',         value: 'booking@sirsurrell.com' },
            { icon: '📱', label: 'WhatsApp / DM', value: '@SirSurrell' },
            { icon: '🎧', label: 'Management',    value: 'management@sirsurrell.com' },
          ].map(({ icon, label, value }) => (
            <div key={label} className="info-card">
              <span className="info-card__icon">{icon}</span>
              <div>
                <p className="info-card__label">{label}</p>
                <p className="info-card__value">{value}</p>
              </div>
            </div>
          ))}

          <div className="bookings-info__note">
            <span>⚡</span>
            <p>For same-week bookings, reach directly via WhatsApp for fastest response.</p>
          </div>
        </aside>

        {/* ─── Form ─── */}
        <section className="bookings-form-wrap">
          {submitted ? (
            <div className="form-success">
              <span className="form-success__icon">✓</span>
              <h3>Request Received!</h3>
              <p>We'll be in touch within 48 hours. Stay tuned.</p>
            </div>
          ) : (
            <form className="bookings-form" onSubmit={submit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Full Name *</label>
                  <input id="name" name="name" type="text" className="form-input"
                    placeholder="Your name" value={form.name} onChange={handle} required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email *</label>
                  <input id="email" name="email" type="email" className="form-input"
                    placeholder="your@email.com" value={form.email} onChange={handle} required />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="eventType">Event Type *</label>
                  <select id="eventType" name="eventType" className="form-input form-select"
                    value={form.eventType} onChange={handle} required>
                    <option value="" disabled>Select event type</option>
                    <option>Concert / Live Show</option>
                    <option>Music Festival</option>
                    <option>Private Party</option>
                    <option>Corporate Event</option>
                    <option>Brand Activation</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="date">Event Date</label>
                  <input id="date" name="date" type="date" className="form-input"
                    value={form.date} onChange={handle} />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="location">Location / Venue</label>
                  <input id="location" name="location" type="text" className="form-input"
                    placeholder="City, country" value={form.location} onChange={handle} />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="budget">Budget Range</label>
                  <select id="budget" name="budget" className="form-input form-select"
                    value={form.budget} onChange={handle}>
                    <option value="" disabled>Select budget</option>
                    <option>Under $1,000</option>
                    <option>$1,000 – $5,000</option>
                    <option>$5,000 – $15,000</option>
                    <option>$15,000+</option>
                    <option>Let's discuss</option>
                  </select>
                </div>
              </div>

              <div className="form-group form-group--full">
                <label className="form-label" htmlFor="message">Additional Details</label>
                <textarea id="message" name="message" className="form-input form-textarea"
                  placeholder="Tell us about your event, expected audience size, any special requirements…"
                  rows={5} value={form.message} onChange={handle} />
              </div>

              <button type="submit" className="btn-primary bookings-submit">
                Send Booking Request →
              </button>
            </form>
          )}
        </section>

      </div>
    </main>
  )
}