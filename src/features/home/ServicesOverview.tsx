
import {
  ArrowUpRight,
  Code2,
  ShoppingBag,
  Layers3,
  Workflow,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import './ServicesOverview.css'


const services = [
  {
    number: '01',
    title: 'Web Development',
    description:
      'Build a professional online presence that helps customers discover your business, understand your value and take action.',
    icon: Code2,
    category: 'DIGITAL PRESENCE',
  },
  {
    number: '02',
    title: 'E-commerce Solutions',
    description:
      'Launch an online store that showcases your products, simplifies management and makes it easier for customers to place inquiries or orders.',
    icon: ShoppingBag,
    category: 'COMMERCE SYSTEMS',
  },
  {
    number: '03',
    title: 'Custom Web Applications',
    description:
      'Turn complex business processes into practical web applications designed around the way your organization works.',
    icon: Layers3,
    category: 'DIGITAL PRODUCTS',
  },
  {
    number: '04',
    title: 'Integrations & Automation',
    description:
      'Connect your digital tools and automate repetitive workflows to save time and keep business operations running smoothly.',
    icon: Workflow,
    category: 'CONNECTED SYSTEMS',
  },
]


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
                key={service.number}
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
                  <p>{service.description}</p>
                </div>

                <Link
                  to="/services"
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
