import { serviceNames } from '../../config/services'
import RowIcon from '../../components/layout/RowIcon'

import { ArrowDown, ArrowUpRight, Code2, Layers3, PenTool, RefreshCw, Search, ShoppingBag, Workflow } from 'lucide-react'
import { Link } from 'react-router-dom'
import { m } from 'framer-motion'
import './AboutPage.css'

const principles = [
  {
    number: '01',
    title: 'Understand first.',
    description:
      'Every meaningful digital product starts with understanding the people, problems and goals behind it.',
  },
  {
    number: '02',
    title: 'Design with intention.',
    description:
      'We believe clarity, usability and visual quality should work together—not compete with each other.',
  },
  {
    number: '03',
    title: 'Engineer thoughtfully.',
    description:
      'We build practical, maintainable digital solutions with the right technologies for the problem.',
  },
  {
    number: '04',
    title: 'Improve continuously.',
    description:
      'A good digital experience should evolve with the business and the people who use it.',
  },
]

const capabilities = [
  'Web Development',
  'E-commerce Solutions',
  'Custom Web Applications',
  'Integrations & Automation',
]

const principleIcons = [Search, PenTool, Code2, RefreshCw]
const capabilityIcons = [Code2, ShoppingBag, Layers3, Workflow]

function AboutPage() {
  return (
    <div className="about-page">
      <div className="container">

        {/* Hero */}
        <m.section
          className="about-hero"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="about-eyebrow">
            ABOUT THE STUDIO / 01
          </span>

          <h1>
            We build
            <br />
            with <span>purpose.</span>
          </h1>

          <div className="about-hero-bottom">
            <p>
              An independent digital engineering studio focused on
              building thoughtful digital experiences, useful products
              and practical technology for growing businesses.
            </p>

            <a href="#philosophy" className="about-scroll-link">
              Explore our approach
              <ArrowDown size={15} />
            </a>
          </div>

          <div className="about-hero-visual" aria-hidden="true">
            <div className="about-visual-grid" />
            <div className="about-visual-frame">
              <div className="about-visual-inner">
                <span>DIGITAL MATTER</span>
                <span>×</span>
                <span>DIGITAL ARCHITECTURE</span>
                <span>×</span>
                <span>LIVING SYSTEMS</span>
              </div>
            </div>
            <span className="about-visual-caption">
              FORM FOLLOWS FUNCTION — 001
            </span>
          </div>
        </m.section>

        {/* Philosophy */}
        <section className="about-philosophy" id="philosophy">
          <div className="about-section-label">
            <span>OUR PHILOSOPHY / 02</span>
          </div>

          <div className="about-philosophy-content">
            <h2>
              Technology should
              <br />
              <span>serve a purpose.</span>
            </h2>

            <p>
              We don't believe in building technology just because
              it is possible. We believe in understanding a challenge
              and creating something that genuinely makes a difference.
            </p>

            <p>
              From a business website to a custom digital product,
              every decision should have a reason. The design should
              make sense. The engineering should be reliable. The
              result should be useful.
            </p>
          </div>
        </section>

        {/* Principles */}
        <section className="about-principles">
          <div className="about-section-heading">
            <span className="about-eyebrow">HOW WE THINK / 03</span>
            <h2>
              A considered approach
              <br />
              to every challenge.
            </h2>
          </div>

          <div className="about-principles-list">
            {principles.map((principle, index) => (
              <m.article
                className="about-principle"
                key={principle.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <span className="about-principle-number">
                  {principle.number}
                </span>

                <h3>{principle.title}</h3>

                <p>{principle.description}</p>

                <RowIcon icon={principleIcons[index]} />
              </m.article>
            ))}
          </div>
        </section>

        {/* Capabilities */}
        <section className="about-capabilities">
          <div>
            <span className="about-eyebrow">WHAT WE DO / 04</span>
            <h2>
              Thoughtful design.
              <br />
              Purposeful engineering.
            </h2>
            <p>
              We bring design and engineering together to create
              digital solutions that help businesses move forward.
            </p>
          </div>

          <div className="about-capabilities-list">
            {capabilities.map((capability, index) => (
              <div className="about-capability" key={capability}>
                <span>0{index + 1}</span>
                <strong>{serviceNames[capability]}</strong>
                <RowIcon icon={capabilityIcons[index]} />
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="about-cta">
          <span className="about-eyebrow">START SOMETHING / 05</span>
          <h2>
            Have something
            <br />
            worth <span>building?</span>
          </h2>
          <p>
            Let's talk about your idea and find the right way
            to bring it to life.
          </p>

          <Link to="/start-project" className="about-cta-button">
            Start a Project
            <ArrowUpRight size={18} />
          </Link>
        </section>

      </div>
    </div>
  )
}

export default AboutPage
