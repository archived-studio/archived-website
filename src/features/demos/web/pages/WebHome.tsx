import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { services, trustPoints } from '../data'

function WebHome() {
  return (
    <>
      <section className="demo-section demo-web-hero" data-feature="home-hero">
        <div>
          <h1>Good work, <span>clearly explained.</span></h1>
          <p className="demo-lead">Tell visitors what you do, who it is for and how to reach you, all on the first screen.</p>
          <div className="demo-actions" data-feature="home-actions">
            <Link to="/demo/web/contact" className="demo-button">Get a quote</Link>
            <Link to="/demo/web/services" className="demo-button demo-button-quiet">See services</Link>
          </div>
        </div>
        <div className="demo-web-art" aria-hidden="true"><i /><i /><i /></div>
      </section>

      <ul className="demo-web-trust" data-feature="home-trust">
        {trustPoints.map((point) => <li key={point}><Check size={15} /> {point}</li>)}
      </ul>

      <section className="demo-section" data-feature="home-services">
        <h2 className="demo-web-heading">How we can help</h2>
        <ul className="demo-grid">
          {services.slice(0, 3).map((service) => (
            <li key={service.title} className="demo-card">
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="demo-section">
        <figure className="demo-card demo-web-quote" data-feature="home-testimonial">
          <blockquote>“They explained every step and finished when they said they would.”</blockquote>
          <figcaption>Client A</figcaption>
        </figure>
      </section>

      <section className="demo-section">
        <div className="demo-card demo-web-band">
          <h2>Ready to talk it through?</h2>
          <Link to="/demo/web/contact" className="demo-button">Book a call</Link>
        </div>
      </section>
    </>
  )
}

export default WebHome
