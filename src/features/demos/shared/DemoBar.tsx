import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, Ellipsis, Moon, Sun } from 'lucide-react'
import type { Service } from '../../../config/services'
import { useTheme } from '../../../lib/theme'
import DemoMenuSheet, { type DemoTab } from './DemoMenuSheet'
import { useFeatureGuide } from './guide'

type Props = {
  service?: Service
  tabs: DemoTab[]
}

function DemoBar({ service, tabs }: Props) {
  const location = useLocation()
  const [theme, toggleTheme] = useTheme()
  const [menuOpenedAt, setMenuOpenedAt] = useState<string | null>(null)
  const { features, showFeatures, setShowFeatures, setPanelOpen } = useFeatureGuide()

  const backTo = service ? `/services#${service.anchor}` : '/services'
  const startState = service ? { service: service.title } : undefined
  const nextTheme = `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`


  return (
    <header className="demo-bar">
      <div className="demo-bar-row">
        <div className="demo-bar-title">
          <Link to="/" className="demo-bar-brand" aria-label="ARCHIVED home">
            <span>ARCHIVED<span className="brand-period">.</span></span>
          </Link>
          <span aria-hidden="true">/</span>
          <span className="demo-bar-name demo-bar-name-long">{service?.demoName ?? 'Demos'}</span>
          <span className="demo-bar-name demo-bar-name-short">{service?.demoShortName ?? 'Demos'}</span>
        </div>

        <div className="demo-bar-actions">
          {tabs.length > 0 && <button type="button" className="demo-bar-pages" aria-haspopup="dialog" onClick={() => setMenuOpenedAt(location.key)}>Pages <span>{tabs.length}</span></button>}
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
          aria-label="Open demo pages and options"
          aria-haspopup="dialog"
          onClick={() => setMenuOpenedAt(location.key)}
        >
          <Ellipsis size={20} />
        </button>
      </div>

      {menuOpenedAt === location.key && (
        <DemoMenuSheet
          tabs={tabs}
          theme={theme}
          onToggleTheme={toggleTheme}
          backTo={backTo}
          startState={startState}
          serviceKey={service?.key}
          onClose={() => setMenuOpenedAt(null)}
        />
      )}
    </header>
  )
}

export default DemoBar
