import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <Link to="/" className="navbar__logo" onClick={closeMenu}>
        Sir <span>Surrell</span>
      </Link>

      <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
        {['/', '/about', '/music', '/gallery', '/bookings'].map((path, i) => {
          const labels = ['Home', 'About', 'Music', 'Gallery', 'Bookings']
          return (
            <li key={path}>
              <NavLink
                to={path}
                end={path === '/'}
                className={({ isActive }) => isActive ? 'active' : ''}
                onClick={closeMenu}
              >
                {labels[i]}
              </NavLink>
            </li>
          )
        })}
        <li>
          <Link to="/bookings" className="navbar__cta" onClick={closeMenu}>
            Book Now
          </Link>
        </li>
      </ul>

      <button
        className={`navbar__burger ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(o => !o)}
        aria-label="Toggle menu"
      >
        <span /><span /><span />
      </button>
    </nav>
  )
}