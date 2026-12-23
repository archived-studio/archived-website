import { Suspense, useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import DemoEndCTA from '../shared/DemoEndCTA'
import { contact } from './data'
import './web.css'

const nav = [
  { label: 'Home', to: '/demo/web' },
  { label: 'Services', to: '/demo/web/services' },
  { label: 'About', to: '/demo/web/about' },
  { label: 'Contact', to: '/demo/web/contact' },
]

function Logo() {
  return (
    <Link to="/demo/web" className="demo-logo">
      <span aria-hidden="true" /> Your Business
    </Link>
  )
}

function WebDemo() {
  const location = useLocation()
  const [menuOpenedAt, setMenuOpenedAt] = useState<string | null>(null)
  const [pastHeader, setPastHeader] = useState(false)
  const header = useRef<HTMLElement>(null)
  const menuOpen = menuOpenedAt === location.key

  useEffect(() => {
    const element = header.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry]) => setPastHeader(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { rootMargin: '-48px 0px 0px 0px' },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="demo-web">
      <header className="demo-web-header" ref={header}>
        <Logo />
        <nav id="demo-web-nav" className={`demo-web-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Sample site">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} end onClick={() => setMenuOpenedAt(null)}>{item.label}</NavLink>
          ))}
        </nav>
        <Link to="/demo/web/contact" className="demo-button demo-web-book">Book a call</Link>
        <button
          type="button"
          className="demo-web-menu"
          aria-label={menuOpen ? 'Close site menu' : 'Open site menu'}
          aria-expanded={menuOpen}
          aria-controls="demo-web-nav"
          onClick={() => setMenuOpenedAt(menuOpen ? null : location.key)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* Takes no height, so showing it never shifts the page. */}
      <div className={`demo-web-sticky ${pastHeader ? 'is-visible' : ''}`}>
        <div data-feature="sticky-cta">
          <Logo />
          <Link to="/demo/web/contact" className="demo-button">Book a call</Link>
        </div>
      </div>

      <main>
        <Suspense fallback={<div className="demo-loading" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>

      <footer className="demo-section demo-web-footer">
        <DemoEndCTA service="web" />
        <div>
          <Logo />
          <p>{contact.address} · {contact.email}</p>
        </div>
      </footer>
    </div>
  )
}

export default WebDemo
