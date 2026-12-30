import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, ChevronDown, Code2, Layers3, Menu, Moon, ShoppingBag, Sun, UserRound, Workflow, X } from 'lucide-react'
import { useTheme } from '../../lib/theme'
import './Navbar.css'

const LoginDialog = lazy(() => import('../../features/admin/components/LoginDialog'))

const navigation = [
  { label: 'Services', path: '/services' },
  { label: 'Demos', path: '/demo' },
  { label: 'Work', path: '/work' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
]

const demoLinks = [
  { label: 'Business Websites', path: '/demo/web', icon: Code2, hint: 'Pages, forms and FAQs' },
  { label: 'E-commerce Stores', path: '/demo/shop', icon: ShoppingBag, hint: 'Cart, checkout and admin' },
  { label: 'Web Applications', path: '/demo/app', icon: Layers3, hint: 'Roles, records and reports' },
  { label: 'Automation & Integrations', path: '/demo/automation', icon: Workflow, hint: 'Triggers, steps and alerts' },
]

function Navbar() {
  const location = useLocation()
  const [menuOpenedAt, setMenuOpenedAt] = useState<string | null>(null)
  const [demosOpenedAt, setDemosOpenedAt] = useState<string | null>(null)
  const menuOpen = menuOpenedAt === location.key
  const demosOpen = demosOpenedAt === location.key
  const demoMenuRef = useRef<HTMLDivElement>(null)
  const demoToggleRef = useRef<HTMLButtonElement>(null)
  const headerRef = useRef<HTMLElement>(null)
  const [theme, toggleTheme] = useTheme()
  const [loginAt, setLoginAt] = useState<string | null>(null)
  const [dismissedAt, setDismissedAt] = useState<string | null>(null)
  const requested = (location.state as { login?: string } | null)?.login
  const loginOpen = loginAt === location.key || (!!requested && dismissedAt !== location.key)
  const closeDemos = () => setDemosOpenedAt(null)
  const closeMenu = () => { setMenuOpenedAt(null); closeDemos() }

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (demosOpen) {
        setDemosOpenedAt(null)
        demoToggleRef.current?.focus()
      } else if (menuOpen) {
        setMenuOpenedAt(null)
        headerRef.current?.querySelector<HTMLButtonElement>('.mobile-menu-button')?.focus()
      }
    }
    const closeOutside = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return
      if (!demoMenuRef.current?.contains(event.target)) setDemosOpenedAt(null)
      if (!headerRef.current?.contains(event.target)) setMenuOpenedAt(null)
    }
    window.addEventListener('keydown', closeOnEscape)
    window.addEventListener('pointerdown', closeOutside)
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      window.removeEventListener('pointerdown', closeOutside)
    }
  }, [demosOpen, menuOpen])

  return (
    <>
    <header className="site-header" ref={headerRef}>
      <nav className="navbar container" aria-label="Main navigation">
        <Link to="/" className="navbar-brand" onClick={closeMenu} aria-label="ARCHIVED home">
          <span>ARCHIVED<span className="brand-period">.</span></span>
        </Link>
        <div id="mobile-navigation" className={`navbar-links ${menuOpen ? 'is-open' : ''}`}>
          {navigation.map((item) => item.path === '/demo' ? (
            <div
              key={item.path}
              ref={demoMenuRef}
              className="navbar-demo-menu"
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse' && window.matchMedia('(min-width: 821px) and (hover: hover)').matches) setDemosOpenedAt(location.key)
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === 'mouse' && window.matchMedia('(min-width: 821px) and (hover: hover)').matches && !demoMenuRef.current?.contains(document.activeElement)) closeDemos()
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) closeDemos()
              }}
            >
              <div className="navbar-demo-trigger">
                <NavLink to="/demo" onClick={closeMenu} className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}>Demos</NavLink>
                <button
                  ref={demoToggleRef}
                  className="navbar-demo-toggle"
                  type="button"
                  aria-label="Toggle demo links"
                  aria-expanded={demosOpen}
                  aria-controls="navbar-demo-links"
                  onClick={() => setDemosOpenedAt(demosOpen ? null : location.key)}
                ><ChevronDown size={14} /></button>
              </div>
              <div id="navbar-demo-links" className="navbar-demo-dropdown" hidden={!demosOpen}>
                <span className="navbar-demo-label">Interactive demos</span>
                {demoLinks.map((demo) => (
                  <NavLink key={demo.path} to={demo.path} onClick={closeMenu} className={({ isActive }) => `navbar-demo-item ${isActive ? 'active' : ''}`}>
                    <span className="navbar-demo-icon" aria-hidden="true"><demo.icon size={18} /></span>
                    <span className="navbar-demo-text"><b>{demo.label}</b><small>{demo.hint}</small></span>
                  </NavLink>
                ))}
                <Link to="/demo" className="navbar-demo-all" onClick={closeMenu}>Explore all demos <span aria-hidden="true">→</span></Link>
              </div>
            </div>
          ) : (
            <NavLink key={item.path} to={item.path} onClick={closeMenu} className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}>
              {item.label}
            </NavLink>
          ))}
          <Link to="/start-project" className="navbar-cta mobile-cta" onClick={closeMenu}>Start a Project</Link>
        </div>
        <div className="navbar-actions">
          <button className="theme-toggle" type="button" onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            aria-pressed={theme === 'dark'} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <button type="button" className="theme-toggle admin-link" onClick={() => { closeMenu(); setLoginAt(location.key) }} aria-label="Admin login" title="Admin login" aria-haspopup="dialog"><UserRound size={17} /></button>
          <Link to="/start-project" className="navbar-cta desktop-cta">Start a Project <ArrowUpRight size={15} /></Link>
        </div>
        <button className="mobile-menu-button" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => { closeDemos(); setMenuOpenedAt(menuOpen ? null : location.key) }}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
    </header>
    {loginOpen && <Suspense fallback={null}><LoginDialog forgot={requested === 'forgot'} onClose={() => { setLoginAt(null); setDismissedAt(location.key) }} /></Suspense>}
    </>
  )
}

export default Navbar
