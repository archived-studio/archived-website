
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { services } from '../../config/services'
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
              >
                <div className="service-card-top">
                  <span className="service-number">
                    {service.number}
                  </span>

                  <span className="service-category">
                    {service.category}
                  </span>

                  <div className="service-icon">
                    <Icon size={23} strokeWidth={1.5} />
                  </div>
                </div>

                <div className="service-card-content">
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                </div>

                <Link
                  to={`/services#${service.anchor}`}
                  className="service-card-link"
                  aria-label={`Explore ${service.title}`}
                >
                  <span>Explore service</span>
                  <ArrowUpRight size={17} />
                </Link>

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
