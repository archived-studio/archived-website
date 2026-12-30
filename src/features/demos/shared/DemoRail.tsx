import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { LayoutGrid, ListChecks, Monitor, Rocket, RotateCcw, Smartphone, Tablet } from 'lucide-react'
import { serviceByKey } from '../../../config/services'
import type { ServiceKey } from '../../../config/demoStatus'
import { useDemoDevice } from './device'
import { useFeatureGuide } from './guide'
import Sheet from './Sheet'
import { offers } from './offer'

const demoLinks: { key: ServiceKey; to: string }[] = [
  { key: 'web', to: '/demo/web' },
  { key: 'commerce', to: '/demo/shop' },
  { key: 'app', to: '/demo/app' },
  { key: 'automation', to: '/demo/automation' },
]

const sizes = [
  { value: 'desktop', label: 'Desktop', Icon: Monitor },
  { value: 'tablet', label: 'Tablet', Icon: Tablet },
  { value: 'phone', label: 'Phone', Icon: Smartphone },
] as const

// Where each demo keeps its sample data. The website demo has none to reset.
const resetData: Partial<Record<ServiceKey, () => void>> = {
  commerce: () => localStorage.removeItem('archived-demo-shop'),
  app: () => sessionStorage.removeItem('archived-demo-app'),
  automation: () => sessionStorage.removeItem('archived-demo-automation'),
}

function DemoRail({ serviceKey }: { serviceKey: ServiceKey }) {
  const location = useLocation()
  const [menuOpenedAt, setMenuOpenedAt] = useState<string | null>(null)
  const { frameMode, setFrameMode, guideRoot } = useDemoDevice()
  const { features, setPanelOpen } = useFeatureGuide()
  const clear = resetData[serviceKey]
  const activeSize = frameMode === 'auto' ? 'desktop' : frameMode

  const reset = () => {
    try { clear?.() } catch { /* Storage is optional. */ }
    window.location.reload()
  }

  return (
    <aside className="demo-rail" aria-label="Demo tools">
      <button type="button" className="demo-rail-button" aria-haspopup="dialog" onClick={() => setMenuOpenedAt(location.key)}>
        <LayoutGrid size={18} /><span>Demos</span>
      </button>
      <div className="demo-rail-sizes" role="group" aria-label="Preview size">
        {sizes.map(({ value, label, Icon }) => (
          <button key={value} type="button" className="demo-rail-button" aria-pressed={activeSize === value} onClick={() => setFrameMode(value)}>
            <Icon size={18} /><span>{label}</span>
          </button>
        ))}
      </div>
      <button type="button" className="demo-rail-button" aria-haspopup="dialog" aria-label={`Feature guide, ${features.length} on this page`} onClick={() => setPanelOpen(true)}>
        <ListChecks size={18} /><span>Guide</span><b aria-hidden="true">{features.length}</b>
      </button>
      {clear && (
        <button type="button" className="demo-rail-button" aria-label="Reset demo data" onClick={reset}>
          <RotateCcw size={18} /><span>Reset</span>
        </button>
      )}
      <Link to="/start-project" state={{ service: serviceByKey(serviceKey).title, packageId: offers[serviceKey].packageId }} className="demo-rail-button" aria-label="Start a project like this">
        <Rocket size={18} /><span>Build</span>
      </Link>
      {menuOpenedAt === location.key && (
        <Sheet title="Switch demo" root={guideRoot} onClose={() => setMenuOpenedAt(null)}>
          <nav aria-label="Demos">
            {demoLinks.map(({ key, to }) => (
              <NavLink key={to} to={to} className="demo-menu-row" onClick={() => setMenuOpenedAt(null)}>{serviceByKey(key).demoName}</NavLink>
            ))}
          </nav>
          <Link to="/demo" className="demo-menu-row" onClick={() => setMenuOpenedAt(null)}>All demos</Link>
        </Sheet>
      )}
    </aside>
  )
}

export default DemoRail
