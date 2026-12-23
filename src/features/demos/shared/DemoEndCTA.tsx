import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { serviceByKey, type ServiceKey } from '../../../config/services'

function DemoEndCTA({ service }: { service: ServiceKey }) {
  return (
    <aside className="demo-end" aria-label="Start your own project">
      <div>
        <p className="demo-eyebrow">LIKE WHAT YOU SEE? / DEMO</p>
        <h2>Get this built <span>for your business.</span></h2>
      </div>
      <div className="demo-actions">
        <Link to="/start-project" state={{ service: serviceByKey(service).title }} className="demo-button">
          Start a project <ArrowUpRight size={16} />
        </Link>
        <Link to="/services#project-packages" className="demo-button demo-button-quiet">View pricing</Link>
      </div>
    </aside>
  )
}

export default DemoEndCTA
