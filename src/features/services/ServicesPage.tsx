
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Search,
  Layers3,
  Code2,
  Rocket,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import './ServicesPage.css'

const services = [
  {
    number: '01',
    category: 'DIGITAL PRESENCE',
    title: 'Web Development',
    description:
      'Build a professional online presence that helps customers discover your business, understand your value and take action.',
    image: '/images/services/service-web.png',
    imageAlt: 'ARCHIVED business website displayed on a desktop monitor',
    deliverables: [
      'Business and company websites',
      'Portfolio and personal websites',
      'Landing pages',
      'Responsive design',
      'Performance and SEO foundations',
    ],
  },
  {
    number: '02',
    category: 'COMMERCE SYSTEMS',
    title: 'E-commerce Solutions',
    description:
      'Launch an online store that showcases your products, simplifies management and makes it easier for customers to place inquiries or orders.',
    image: '/images/services/service-commerce.png',
    imageAlt: 'BD Collection online clothing storefront displayed on a laptop',
    deliverables: [
      'Online storefronts',
      'Product catalogues and categories',
      'Product management',
      'Inquiry and order workflows',
      'Storefront administration',
    ],
  },
  {
    number: '03',
    category: 'DIGITAL PRODUCTS',
    title: 'Custom Web Applications',
    description:
      'Turn complex business processes into practical web applications designed around the way your organization works.',
    image: '/images/services/service-app.png',
    imageAlt: 'CareerOS web application dashboard with analytics and project data',
    deliverables: [
      'Custom dashboards',
      'Internal business tools',
      'Client and user portals',
      'Database-backed applications',
      'Purpose-built workflows',
    ],
  },
  {
    number: '04',
    category: 'CONNECTED SYSTEMS',
    title: 'Integrations & Automation',
    description:
      'Connect your digital tools and automate repetitive workflows to save time and keep business operations running smoothly.',
    image: '/images/services/service-integration.png',
    imageAlt: 'Diagram showing connected website, database, email and API systems',
    deliverables: [
      'Third-party API integrations',
      'Workflow automation',
      'Data synchronization',
      'Form and notification integrations',
      'Operational process improvements',
    ],
  },
]

const process = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand your goals, requirements and challenges.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Plan',
    description: 'Define the scope, approach and project roadmap.',
    icon: Layers3,
  },
  {
    number: '03',
    title: 'Build',
    description: 'Design, develop and refine the solution.',
    icon: Code2,
  },
  {
    number: '04',
    title: 'Launch',
    description: 'Test, deploy and prepare for handover.',
    icon: Rocket,
  },
]

function ServicesPage() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <main className="services-page">
      <section className="services-page-hero">
        <div className="container">
          <div className="services-hero-layout">
            <motion.div
              className="services-hero-copy"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
            >
              <span className="section-eyebrow">
                OUR SERVICES <span>/</span> 01
              </span>

              <h1>
                Digital solutions.
                <br />
                <span>Built with purpose.</span>
              </h1>

              <p>
                We design and build digital experiences, business platforms
                and connected systems that solve practical problems.
              </p>

              <div className="services-hero-actions">
                <Link to="/contact" className="services-primary-button">
                  Discuss a project
                  <ArrowUpRight size={16} />
                </Link>

                <a href="#services-list" className="services-text-link">
                  Explore services
                  <ArrowDown size={15} />
                </a>
              </div>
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
          {services.map((service, index) => (
            <motion.article
              className={`services-feature ${index % 2 === 1 ? 'services-feature-reverse' : ''}`}
              key={service.number}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65 }}
            >
              <div className="services-feature-copy">
                <span className="services-feature-label">
                  {service.number} <span>/</span> {service.category}
                </span>

                <h2>{service.title}</h2>

                <p className="services-feature-description">
                  {service.description}
                </p>

                <div className="services-deliverables">
                  <span className="services-deliverables-heading">
                    TYPICAL DELIVERABLES
                  </span>

                  <ul>
                    {service.deliverables.map((item) => (
                      <li key={item}>
                        <Check size={15} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/contact"
                  state={{ service: service.title }}
                  className="services-feature-link"
                >
                  Explore service
                  <ArrowUpRight size={17} />
                </Link>
              </div>

              <div className="services-feature-visual">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                />
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="services-process">
        <div className="container">
          <div className="services-process-heading">
            <div>
              <span className="section-eyebrow">
                HOW WE WORK <span>/</span> 02
              </span>
              <h2>
                A clear process.
                <br />
                <span>From idea to launch.</span>
              </h2>
            </div>

            <p>
              A practical, collaborative approach keeps every project
              focused—from the first conversation to the final handover.
            </p>
          </div>

          <div className="services-process-grid">
            {process.map((step) => {
              const Icon = step.icon

              return (
                <article className="services-process-card" key={step.number}>
                  <div className="services-process-card-top">
                    <Icon size={23} strokeWidth={1.5} />
                    <span>{step.number}</span>
                  </div>

                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="services-page-cta">
        <div className="container">
          <div className="services-cta-panel">
            <div className="services-cta-copy">
              <span className="services-cta-eyebrow">
                READY TO BUILD? <span>/</span> 03
              </span>

              <h2>
                Let's find the right
                <br />
                solution for <span>your business.</span>
              </h2>
            </div>

            <div className="services-cta-action">
              <p>
                Tell us about your goals and we'll discuss a practical,
                effective way to bring them to life.
              </p>

              <Link to="/contact" className="services-cta-button">
                Start a project
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default ServicesPage
