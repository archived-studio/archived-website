import { Suspense, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import DemoMenuButton from '../shared/DemoMenuButton'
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
  const menuOpen = menuOpenedAt === location.key

  return (
    <div className="demo-web">
      <div className="demo-web-header demo-site-header">
        <Logo />
        <nav id="demo-web-nav" className={`demo-web-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Sample site">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} end onClick={() => setMenuOpenedAt(null)}>{item.label}</NavLink>
          ))}
        </nav>
        <Link to="/demo/web/contact" className="demo-button demo-web-book">Book a call</Link>
        <DemoMenuButton open={menuOpen} controls="demo-web-nav" onClick={() => setMenuOpenedAt(menuOpen ? null : location.key)} />
      </div>

      <main>
        <Suspense fallback={<div className="demo-loading" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>

      <div className="demo-section demo-web-footer">
        <DemoEndCTA service="web" />
        <div>
          <Logo />
          <p>{contact.address} · {contact.email}</p>
        </div>
      </div>
    </div>
  )
}

export default WebDemo
