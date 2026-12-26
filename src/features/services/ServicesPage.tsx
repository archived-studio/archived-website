import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Search,
  Layers3,
  Code2,
  Rocket,
} from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { services } from '../../config/services'
import { useHashScroll } from '../../hooks/useHashScroll'
import './ServicesPage.css'

const packages = [
  {
    id: 'essential',
    name: 'Essential Website',
    price: '৳30,000',
    service: 'WEB DEVELOPMENT',
    description: 'A focused, professional website that gives your business a clear digital home.',
    highlights: ['Up to 5 pages', 'Responsive design', 'Essential SEO foundations', '1–2 week estimated delivery'],
  },
  {
    id: 'commerce',
    name: 'Commerce Website',
    price: '৳65,000',
    service: 'E-COMMERCE SOLUTIONS',
    description: 'A complete online store with the essential tools to sell and manage products.',
    highlights: ['Up to 8 pages and 30 products', 'Shopping cart and checkout', 'One payment gateway integration*', 'Order and product management', '3–5 week estimated delivery'],
  },
  {
    id: 'custom',
    name: 'Custom Solutions',
    price: '৳100,000+',
    service: 'CUSTOM APPLICATIONS & SYSTEMS',
    description: 'Purpose-built applications and connected systems shaped around your requirements.',
    highlights: ['Discovery-led scope', 'Custom workflows and dashboards', 'Integrations and automation', '4–10+ weeks (based on scope)'],
  },
]

const process = [
  { number: '01', title: 'Discover', description: 'Understand your goals, requirements and challenges.', icon: Search },
  { number: '02', title: 'Plan', description: 'Define the scope, approach and project roadmap.', icon: Layers3 },
  { number: '03', title: 'Build', description: 'Design, develop and refine the solution.', icon: Code2 },
  { number: '04', title: 'Launch', description: 'Test, deploy and prepare for handover.', icon: Rocket },
]

const maintenance = [
  { name: 'Basic Care', price: '৳2,000', description: 'Uptime checks, available backups, routine updates and minor fixes.' },
  { name: 'Growth Care', price: '৳4,000', description: 'Everything in Basic Care, plus up to 2 hours of minor content or website updates each month.' },
  { name: 'Priority Care', price: '৳8,000', description: 'Everything in Growth Care, plus up to 5 hours of updates and priority support.' },
]

const HIGHLIGHT_MS = 1600

function ServicesPage() {
  const shouldReduceMotion = useReducedMotion()
  const [targetedId, setTargetedId] = useState<string | null>(null)
  const highlightTimer = useRef(0)

  // Briefly mark the service a visitor landed on from a #link (skipped with reduced motion).
  const highlightService = useCallback((element: HTMLElement) => {
    if (shouldReduceMotion || !element.classList.contains('services-feature')) return
    window.clearTimeout(highlightTimer.current)
    setTargetedId(element.id)
    highlightTimer.current = window.setTimeout(() => setTargetedId(null), HIGHLIGHT_MS)
  }, [shouldReduceMotion])

  useEffect(() => () => window.clearTimeout(highlightTimer.current), [])

  useHashScroll(highlightService)

  return (
    <div className="services-page">
      <section className="services-page-hero">
        <div className="container">
          <div className="services-hero-layout">
            <motion.div
              className="services-hero-copy"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
            >
              <span className="section-eyebrow">OUR SERVICES <span>/</span> 01</span>
              <h1>Digital solutions.<br /><span>Built with purpose.</span></h1>
              <p>We design and build digital experiences, business platforms and connected systems that solve practical problems.</p>
              <div className="services-hero-actions">
                <Link to="/start-project" className="services-primary-button">
                  Discuss a project <ArrowUpRight size={16} />
                </Link>
                <a href="#services-list" className="services-text-link">Explore services <ArrowDown size={15} /></a>
              </div>
              <nav className="services-jump-links" aria-label="Jump to a service">
                {services.map((service) => (
                  <Link key={service.key} to={{ hash: service.anchor }} className="services-jump-link">
                    <span>{service.number}</span> {service.shortLabel}
                  </Link>
                ))}
              </nav>
            </motion.div>
            <motion.div
              className="services-hero-visual"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              aria-hidden="true"
            >
              <div className="services-hero-grid" />
              <div className="services-hero-shape shape-back" />
              <div className="services-hero-shape shape-middle" />
              <div className="services-hero-shape shape-front" />
              <span className="services-hero-cross cross-one">+</span>
              <span className="services-hero-cross cross-two">+</span>
              <span className="services-hero-cross cross-three">+</span>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="services-page-list" id="services-list">
        <div className="container">
          <div className="services-section-heading">
            <div>
              <span className="section-eyebrow">WHAT WE BUILD <span>/</span> 01</span>
              <h2>Four capabilities.<br /><span>One engineering approach.</span></h2>
            </div>
            <p>From a clear business website to connected software systems, our services cover the digital foundations businesses need to operate and grow.</p>
          </div>
          {services.map((service, index) => (
            <motion.article
              id={service.anchor}
              className={`services-feature ${index % 2 === 1 ? 'services-feature-reverse' : ''} ${targetedId === service.anchor ? 'is-targeted' : ''}`}
              key={service.key}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65 }}
            >
              <div className="services-feature-copy">
                <span className="services-feature-label">{service.number} <span>/</span> {service.category}</span>
                <h2>{service.title}</h2>
                <p className="services-feature-description">{service.description}</p>
                <div className="services-deliverables">
                  <span className="services-deliverables-heading">TYPICAL DELIVERABLES</span>
                  <ul>
                    {service.deliverables.map((item) => (
                      <li key={item}><Check size={15} />{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {service.demoReady ? (
                <Link
                  to={service.demoUrl}
                  className="services-feature-visual services-feature-visual-link"
                  aria-label={`Open the ${service.demoName}`}
                >
                  <img src={service.image} alt={service.imageAlt} width={825} height={459} loading="lazy" />
                  <span className="services-feature-overlay" aria-hidden="true">
                    <span className="services-feature-overlay-label">
                      <span className="services-feature-overlay-dot" />
                      LIVE DEMO · Open preview <ArrowUpRight size={12} />
                    </span>
                  </span>
                </Link>
              ) : (
                <div className="services-feature-visual">
                  <img src={service.image} alt={service.imageAlt} width={825} height={459} loading="lazy" />
                </div>
              )}

              <div className="services-feature-actions">
                {service.demoReady && (
                  <Link to={service.demoUrl} className="services-feature-link services-feature-demo-link">
                    View live demo <ArrowRight size={17} />
                  </Link>
                )}
                <Link to="/start-project" state={{ service: service.title }} className="services-feature-link">
                  Choose this service <ArrowUpRight size={17} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="services-packages" id="project-packages">
        <div className="container">
          <div className="services-section-heading">
            <div>
              <span className="section-eyebrow">PROJECT PACKAGES <span>/</span> 02</span>
              <h2>Ways to get started.<br /><span>Clear scope. Clear direction.</span></h2>
            </div>
            <p>Choose a starting point for common website projects. If your requirements extend beyond these packages, we can scope a tailored solution.</p>
          </div>
          <div className="services-package-grid">
            {packages.map((item, index) => (
              <article className={`services-package-card ${index === 1 ? 'services-package-card-featured' : ''}`} key={item.id}>
                <span className="services-package-kicker">PACKAGE / 0{index + 1}</span>
                <h3>{item.name}</h3>
                <span className="services-package-service">{item.service}</span>
                <p className="services-package-price">{item.price}</p>
                <p className="services-package-description">{item.description}</p>
                <ul className="services-package-highlights">
                  {item.highlights.map((feature) => <li key={feature}><Check size={14} />{feature}</li>)}
                </ul>
                <Link
                  to="/start-project"
                  state={{ service: item.id === 'essential' ? 'Web Development' : item.id === 'commerce' ? 'E-commerce Solutions' : 'Custom Web Applications', packageId: item.id }}
                  className="services-package-button"
                >
                  Configure this package <ArrowUpRight size={15} />
                </Link>
              </article>
            ))}
          </div>

          <div className="services-package-comparison">
            <h3>Package overview</h3>
            <p className="services-comparison-hint" aria-hidden="true">Swipe to compare all packages →</p>
            <div className="services-comparison-wrap" tabIndex={0} role="region" aria-label="Package comparison table">
              <table className="services-comparison-table">
                <thead><tr><th>Included</th><th>Essential</th><th>Commerce</th><th>Custom</th></tr></thead>
                <tbody>
                  <tr><td>Starting price</td><td>৳30,000</td><td>৳65,000</td><td>৳100,000+</td></tr>
                  <tr><td>Website pages</td><td>Up to 5</td><td>Up to 8</td><td>As scoped</td></tr>
                  <tr><td>Product catalogue</td><td>—</td><td>Up to 30 products</td><td>As scoped</td></tr>
                  <tr><td>Shopping cart & checkout</td><td>—</td><td>Included</td><td>As scoped</td></tr>
                  <tr><td>Payment gateway</td><td>—</td><td>One integration*</td><td>As scoped</td></tr>
                  <tr><td>Admin management</td><td>Content basics</td><td>Products & orders</td><td>Custom tools</td></tr>
                  <tr><td>Estimated delivery</td><td>1–2 weeks</td><td>3–5 weeks</td><td>4–10+ weeks (based on scope)</td></tr>
                  <tr><td>Bug support</td><td>14 days</td><td>30 days</td><td>30 days</td></tr>
                </tbody>
              </table>
            </div>
            <span className="services-package-note">*Payment gateway integration is subject to provider eligibility, approval and any third-party fees. Domain, hosting and third-party subscriptions are purchased by the client.</span>
          </div>
        </div>
      </section>

      <section className="services-process" id="project-process">
        <div className="container">
          <div className="services-process-heading">
            <div>
              <span className="section-eyebrow">HOW WE WORK <span>/</span> 03</span>
              <h2>A clear process.<br /><span>From idea to launch.</span></h2>
            </div>
            <p>A practical, collaborative approach keeps every project focused—from the first conversation to the final handover.</p>
          </div>
          <div className="services-process-grid">
            {process.map((step) => {
              const Icon = step.icon
              return (
                <article className="services-process-card" key={step.number}>
                  <div className="services-process-card-top"><Icon size={23} strokeWidth={1.5} /><span>{step.number}</span></div>
                  <h3>{step.title}</h3><p>{step.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="services-maintenance" id="ongoing-support">
        <div className="container">
          <div className="services-maintenance-heading">
            <span className="section-eyebrow">ONGOING SUPPORT <span>/</span> 04</span>
            <h2>Built to keep working.<br /><span>Support beyond launch.</span></h2>
            <p>Optional monthly care plans help keep your website maintained, updated and supported as your business evolves.</p>
          </div>
          <div className="services-maintenance-grid">
            {maintenance.map((plan) => (
              <article className="services-maintenance-card" key={plan.name}>
                <h3>{plan.name}</h3>
                <p className="services-maintenance-price">{plan.price}<span> / month</span></p>
                <p>{plan.description}</p>
                <Link to="/contact" state={{ service: 'Website maintenance', maintenancePlan: plan.name }}>
                  Ask about this plan <ArrowUpRight size={15} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="services-page-cta">
        <div className="container">
          <div className="services-cta-panel">
            <div className="services-cta-copy">
              <span className="services-cta-eyebrow">READY TO BUILD? <span>/</span> 05</span>
              <h2>Let's find the right<br />solution for <span>your business.</span></h2>
            </div>
            <div className="services-cta-action">
              <p>Tell us about your goals and we'll discuss a practical, effective way to bring them to life.</p>
              <Link to="/start-project" className="services-cta-button">
                Start a project <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ServicesPage
