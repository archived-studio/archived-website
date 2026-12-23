import { Link, NavLink } from 'react-router-dom'
import { ArrowUpRight, Moon, Sun } from 'lucide-react'
import type { Theme } from '../../../lib/theme'
import type { ServiceKey } from '../../../config/demoStatus'
import { useDemoDevice } from './device'
import Sheet from './Sheet'

export type DemoTab = { label: string; to: string }

type Props = {
  tabs: DemoTab[]
  theme: Theme
  onToggleTheme: () => void
  backTo: string
  startState?: { service: string }
  onClose: () => void
  serviceKey?: ServiceKey
}

function DemoMenuSheet({ tabs, theme, onToggleTheme, backTo, startState, serviceKey, onClose }: Props) {
  const { guideRoot } = useDemoDevice()

  return (
    <Sheet title="Demo menu" root={guideRoot} onClose={onClose}>
      {tabs.length > 0 && (
        <nav className="demo-menu-tabs" aria-label="Demo pages">
          {tabs.map((tab) => (
            <NavLink key={tab.to} to={tab.to} end className="demo-menu-row" onClick={onClose}>
              {tab.label}
            </NavLink>
          ))}
        </nav>
      )}
      {serviceKey === 'commerce' && <button type="button" className="demo-menu-row" onClick={() => { try { localStorage.removeItem('archived-demo-shop') } catch { /* Storage is optional. */ } window.location.reload() }}>Reset demo</button>}
      <Link to={backTo} className="demo-menu-row">Back to site</Link>
      <Link to="/start-project" state={startState} className="demo-menu-row">
        Start a project <ArrowUpRight size={15} />
      </Link>
      <button type="button" className="demo-menu-row" onClick={onToggleTheme}>
        {theme === 'light' ? 'Dark mode' : 'Light mode'}
        {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
      </button>
    </Sheet>
  )
}

export default DemoMenuSheet
