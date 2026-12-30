import ServicePreview from '../../home/ServicePreview'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { services } from '../../../config/services'

function DemoIndexPage() {
  const ready = services.filter((service) => service.demoReady)

  return (
    <main className="demo-section demo-index">
      <p className="demo-eyebrow">SERVICE DEMOS <span>/ 01</span></p>
      <h1>Click through it. <span>Before you build it.</span></h1>
      <p className="demo-lead">Sample products that show how each service works before your project starts.</p>

      {ready.length > 0 ? (
        <ul className="demo-grid demo-grid-2">
          {ready.map((service) => (
            <li key={service.key} className="demo-card">
              <div className="demo-preview" aria-hidden="true"><ServicePreview kind={service.key} fast={false} /></div>
              <p className="demo-eyebrow">{service.number} · {service.category}</p>
              <h2>{service.demoName}</h2>
              <p>{service.summary}</p>
              <Link to={service.demoUrl} className="demo-text-link">Open demo <ArrowUpRight size={15} /></Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="demo-card demo-empty">
          <p>Demos are being prepared.</p>
          <Link to="/services" className="demo-button">Explore services <ArrowRight size={16} /></Link>
        </div>
      )}
    </main>
  )
}

export default DemoIndexPage
