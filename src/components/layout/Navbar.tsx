import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import './Navbar.css'

type Theme = 'light' | 'dark'

const navigation = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Work', path: '/work' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
]

function getInitialTheme(): Theme {
  try {
    return localStorage.getItem('archived-theme') === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

function Navbar() {
  const location = useLocation()
  // The menu remembers the navigation it was opened on, so any navigation
  // (including same-page #hash links) closes it without an extra effect.
  const [menuOpenedAt, setMenuOpenedAt] = useState<string | null>(null)
  const menuOpen = menuOpenedAt === location.key
  const setMenuOpen = (open: boolean) => setMenuOpenedAt(open ? location.key : null)
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme

    try {
      localStorage.setItem('archived-theme', theme)
    } catch {
      // Theme remains available for the current session.
    }
  }, [theme])

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpenedAt(null)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <Link to="/" className="navbar-brand" onClick={closeMenu} aria-label="ARCHIVED home">
          <span>ARCHIVED<span className="brand-period">.</span></span>
        </Link>

        <div id="mobile-navigation" className={`navbar-links ${menuOpen ? 'is-open' : ''}`}>
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              onClick={closeMenu}
              className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}

          <Link to="/start-project" className="navbar-cta mobile-cta" onClick={closeMenu}>
            Start a Project
          </Link>
        </div>

        <div className="navbar-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            aria-pressed={theme === 'dark'}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <Link to="/start-project" className="navbar-cta desktop-cta">
            Start a Project <ArrowUpRight size={15} />
          </Link>
        </div>

        <button
          className="mobile-menu-button"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
    </header>
  )
}

export default Navbar
