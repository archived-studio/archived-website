import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Ellipsis, Moon, Sun } from 'lucide-react'
import type { Service } from '../../../config/services'
import { useTheme } from '../../../lib/theme'
import DemoMenuSheet, { type DemoTab } from './DemoMenuSheet'
import { useFeatureGuide } from './guide'

type Props = {
  service?: Service
  tabs: DemoTab[]
  tabsHidden: boolean
}

function DemoBar({ service, tabs, tabsHidden }: Props) {
  const location = useLocation()
  const [theme, toggleTheme] = useTheme()
  const [menuOpenedAt, setMenuOpenedAt] = useState<string | null>(null)
  const strip = useRef<HTMLElement>(null)
  const { features, showFeatures, setShowFeatures, setPanelOpen } = useFeatureGuide()

  const backTo = service ? `/services#${service.anchor}` : '/services'
  const startState = service ? { service: service.title } : undefined
  const nextTheme = `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`

  // Bring the active tab into view inside the strip without scrolling the page.
  useEffect(() => {
    const box = strip.current
    const active = box?.querySelector<HTMLElement>('.active')
    if (box && active) box.scrollLeft = active.offsetLeft - (box.clientWidth - active.offsetWidth) / 2
  }, [location.pathname])

  const links = tabs.map((tab) => (
    <NavLink key={tab.to} to={tab.to} end className="demo-tab">{tab.label}</NavLink>
  ))

  return (
    <header className={`demo-bar ${tabsHidden ? 'is-tabs-hidden' : ''}`}>
      <div className="demo-bar-row">
        <div className="demo-bar-title">
          <Link to="/" className="demo-bar-brand" aria-label="ARCHIVED home">
            <span>ARCHIVED<span className="brand-period">.</span></span>
          </Link>
          <span aria-hidden="true">/</span>
          <span className="demo-bar-name demo-bar-name-long">{service?.demoName ?? 'Demos'}</span>
          <span className="demo-bar-name demo-bar-name-short">{service?.demoShortName ?? 'Demos'}</span>
        </div>

        {tabs.length > 0 && <nav className="demo-bar-tabs" aria-label="Demo pages">{links}</nav>}

        <div className="demo-bar-actions">
          {service && <button type="button" className="demo-bar-features" aria-label={`Features (${features.length})`} aria-haspopup="dialog" onClick={() => setPanelOpen(true)}>Features <span>{features.length}</span></button>}
          {service && <label className="demo-bar-guide-toggle"><span>Show features</span><input type="checkbox" checked={showFeatures} onChange={(event) => setShowFeatures(event.target.checked)} /></label>}
          <button type="button" className="demo-bar-icon" onClick={toggleTheme} aria-label={nextTheme} title={nextTheme}>
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <Link to={backTo} className="demo-bar-back">Back to site</Link>
          <Link to="/start-project" state={startState} className="demo-bar-start">
            Start a project <ArrowUpRight size={14} />
          </Link>
        </div>

        {service && <button type="button" className="demo-bar-features-mobile" aria-label={`Features (${features.length})`} aria-haspopup="dialog" onClick={() => setPanelOpen(true)}>Features <span>{features.length}</span></button>}

        <button
          type="button"
          className="demo-bar-icon demo-bar-more"
          aria-label="More options"
          aria-haspopup="dialog"
          onClick={() => setMenuOpenedAt(location.key)}
        >
          <Ellipsis size={20} />
        </button>
      </div>

      {tabs.length > 0 && (
        <nav className="demo-bar-strip" aria-label="Demo pages" ref={strip}>{links}</nav>
      )}

      {menuOpenedAt === location.key && (
        <DemoMenuSheet
          tabs={tabs}
          theme={theme}
          onToggleTheme={toggleTheme}
          backTo={backTo}
          startState={startState}
          onClose={() => setMenuOpenedAt(null)}
        />
      )}
    </header>
  )
}

export default DemoBar
