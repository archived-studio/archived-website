import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Minus, Plus } from 'lucide-react'
import { faqs, services } from '../data'

function WebServices() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <>
      <section className="demo-section">
        <h1>Services <span>made easy to scan.</span></h1>
        <ul className="demo-grid demo-grid-2 demo-web-spaced" data-feature="services-list">
          {services.map((service) => (
            <li key={service.title} className="demo-card">
              <h2>{service.title}</h2>
              <p>{service.text}</p>
              <Link to="/demo/web/contact" className="demo-text-link">Ask about {service.title.toLowerCase()}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="demo-section" data-feature="services-faq">
        <h2 className="demo-web-heading">Common questions</h2>
        {faqs.map((faq, index) => (
          <div key={faq.question} className="demo-web-faq">
            <h3>
              <button
                type="button"
                aria-expanded={open === index}
                aria-controls={`demo-faq-${index}`}
                onClick={() => setOpen(open === index ? null : index)}
              >
                {faq.question}
                {open === index ? <Minus size={16} /> : <Plus size={16} />}
              </button>
            </h3>
            <p id={`demo-faq-${index}`} hidden={open !== index}>{faq.answer}</p>
          </div>
        ))}
      </section>
    </>
  )
}

export default WebServices
