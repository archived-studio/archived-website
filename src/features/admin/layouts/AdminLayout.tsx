import { useEffect, useState } from 'react'
import { Link, NavLink, Navigate, Outlet, useLocation } from 'react-router-dom'
import { FolderKanban, Inbox, LayoutDashboard, LogOut, Menu, Moon, RefreshCw, Settings, Sun, Users, X , UserPlus } from 'lucide-react'
import { isOpen } from '../pages/lead'
import { useAdminData } from '../services/store'
import { useTheme } from '../../../lib/theme'
import { signOut, useAuth } from '../services/auth'
import { clearAll, loadAll, useLoadStatus } from '../services/db'
import '../styles/admin.css'

const nav = [
  { to: '/admin', label: 'Dashboard', Icon: LayoutDashboard }, { to: '/admin/inquiries', label: 'Inquiries', Icon: Inbox },
  { to: '/admin/leads', label: 'Leads', Icon: UserPlus },
  { to: '/admin/clients', label: 'Clients', Icon: Users }, { to: '/admin/projects', label: 'Projects', Icon: FolderKanban },
  { to: '/admin/settings', label: 'Settings', Icon: Settings },
]

export default function AdminLayout() {
  const { pathname, key } = useLocation()
  const [openedAt, setOpenedAt] = useState<string | null>(null)
  const open = openedAt === key
  const [theme, toggleTheme] = useTheme()
  const { status, email, name } = useAuth()
  const openLeads = useAdminData().inquiries.filter(isOpen).length
  const current = nav.findLast((item) => pathname.startsWith(item.to))
  const title = current?.label ?? 'Admin'

  const loadStatus = useLoadStatus()
  const needsData = title !== 'Settings'
  useEffect(() => {
    if (status === 'signed-in') void loadAll()
    else if (status === 'signed-out') clearAll()
  }, [status])
  useEffect(() => { document.title = `${title} | ARCHIVED admin` }, [title])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpenedAt(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  if (status === 'loading') return <p className="adm-auth" role="status">Checking session…</p>
  if (status !== 'signed-in') return <Navigate to="/" replace state={{ login: 'login' }} />
  const logout = <button type="button" className="adm-text" onClick={() => void signOut()}><LogOut size={16} /> Log out</button>

  return (
    <div className="adm-shell">
      <aside id="adm-nav" className={open ? 'is-open' : ''}>
        <Link to="/" className="adm-brand">ARCHIVED<span>.</span></Link>
        <button type="button" className="adm-icon adm-mobile" aria-label="Close menu" onClick={() => setOpenedAt(null)}><X size={18} /></button>
        <nav aria-label="Admin">{([['Overview', nav.slice(0, 1)], ['Manage', nav.slice(1, 5)], ['Account', nav.slice(5)]] as const).map(([group, items]) => <div key={group}><p>{group}</p>{items.map(({ to, label, Icon }) => <NavLink key={to} className={`adm-c-${label.toLowerCase()}`} to={to} end={to === '/admin'} onClick={() => setOpenedAt(null)}><Icon size={18} />{label}{label === 'Leads' && openLeads > 0 && <b className="adm-count">{openLeads}</b>}</NavLink>)}</div>)}</nav>
        <div className="adm-profile"><strong>{name}</strong><span className="adm-muted">{email}</span>{logout}</div>
      </aside>
      {open && <div className="adm-backdrop" onClick={() => setOpenedAt(null)} />}
      <div className="adm-content">
        <header className="adm-top">
          <button type="button" className="adm-icon adm-mobile" aria-label="Open menu" aria-expanded={open} aria-controls="adm-nav" onClick={() => setOpenedAt(key)}><Menu size={18} /></button>
          <span className="adm-crumbs"><Link to="/admin">Admin</Link> <span className="adm-sep">/</span> {current && <span className={`adm-chip adm-c-${title.toLowerCase()}`}><current.Icon size={16} /></span>} {title}</span>
          {needsData && <button type="button" className="adm-icon" aria-label="Refresh data" title="Refresh data" onClick={() => void loadAll()}><RefreshCw size={17} /></button>}
          <button type="button" className="adm-icon" aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`} onClick={toggleTheme}>{theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}</button>
          <details key={key}><summary className="adm-icon" aria-label="Profile menu">{name[0]?.toUpperCase()}</summary><div className="adm-panel">{email}{logout}</div></details>
        </header>
        <main>
          {!needsData ? <Outlet /> : loadStatus === 'loading' ? <p role="status">Loading…</p>
            : loadStatus === 'error' ? <div className="adm-panel" role="alert"><p>Could not load data. Check that both database scripts have run.</p><button type="button" className="adm-button" onClick={() => void loadAll()}>Try again</button></div>
            : <Outlet />}
        </main>
      </div>
    </div>
  )
}
