
import { useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { services } from '../../config/services'
import ServicePreview from './ServicePreview'
import './ServicesOverview.css'


const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
    },
  },
}

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
}

function ServicesOverview() {
  const shouldReduceMotion = useReducedMotion()
  const [hovered, setHovered] = useState<string | null>(null)
  return (
    <section className="services-section">
      <div className="container">

        <motion.div
          className="services-heading"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.7 }}
        >
          <div className="services-heading-main">
            <span className="section-eyebrow">
              WHAT WE DO <span>/</span> 01
            </span>

            <h2>
              Digital solutions
              <br />
              <span>built for business.</span>
            </h2>
          </div>

          <p>
            From the first idea to the finished product,
            we engineer digital solutions with a clear
            purpose and measurable value.
          </p>
        </motion.div>

        <motion.div
          className="services-grid"
          variants={shouldReduceMotion ? undefined : containerVariants}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >
          {services.map((service) => {
            const Icon = service.icon

            return (
              <motion.article
                className="service-card"
                key={service.key}
                variants={shouldReduceMotion ? undefined : cardVariants}
                whileHover={shouldReduceMotion ? undefined : { y: -7 }}
                onPointerEnter={(event) => event.pointerType === 'mouse' && setHovered(service.key)}
                onPointerLeave={() => setHovered(null)}
              >
                <div className="service-card-top">
                  <span className="service-number">
                    {service.number}
                  </span>

                  {service.demoReady && (
                    <span className="service-live">LIVE DEMO</span>
                  )}

                  <span className="service-category">
                    {service.category}
                  </span>

                  <div className="service-icon">
                    <Icon size={23} strokeWidth={1.5} />
                  </div>
                </div>

                {service.demoReady ? (
                  <Link to={service.demoUrl} tabIndex={-1} aria-hidden="true">
                    <ServicePreview kind={service.key} fast={hovered === service.key} />
                  </Link>
                ) : (
                  <ServicePreview kind={service.key} fast={hovered === service.key} />
                )}

                <div className="service-card-content">
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                </div>

                <ul className="service-card-chips">
                  {service.chips.map((chip) => <li key={chip}>{chip}</li>)}
                </ul>

                <div className="service-card-actions">
                  {service.demoReady && (
                    <Link
                      to={service.demoUrl}
                      className="service-card-link"
                      aria-label={`View live demo of ${service.title}`}
                    >
                      <span>View live demo</span>
                      <ArrowUpRight size={17} />
                    </Link>
                  )}

                  <Link
                    to={`/services#${service.anchor}`}
                    className="service-card-explore"
                    aria-label={`Explore service: ${service.title}`}
                  >
                    <span>Explore service</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>

                <div className="service-card-accent" />
              </motion.article>
            )
          })}
        </motion.div>

        <div className="services-bottom">
          <span>FOUR CAPABILITIES. ONE CONNECTED APPROACH.</span>
          <span>DESIGNED WITH PURPOSE. BUILT TO PERFORM.</span>
        </div>

      </div>
    </section>
  )
}

export default ServicesOverview
