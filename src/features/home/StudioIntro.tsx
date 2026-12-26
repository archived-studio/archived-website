
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { m } from 'framer-motion'
import './StudioIntro.css'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: 'easeOut' as const,
    },
  },
}

function StudioIntro() {
  return (
    <section className="studio-intro-section">
      <div className="container">

        <m.div
          className="studio-intro-top"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          <m.span
            className="section-eyebrow"
            variants={itemVariants}
          >
            ABOUT THE STUDIO / 04
          </m.span>

          <m.span
            className="studio-intro-location"
            variants={itemVariants}
          >
            INDEPENDENT BY DESIGN
          </m.span>
        </m.div>

        <m.div
          className="studio-intro-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <m.div
            className="studio-intro-statement"
            variants={itemVariants}
          >
            <span className="studio-intro-index">
              OUR PERSPECTIVE <span>— 01</span>
            </span>

            <h2>
              Technology should
              <br />
              serve a <span>purpose.</span>
            </h2>

            <div className="studio-intro-decoration">
              <div className="intro-decoration-line" />
              <div className="intro-decoration-square" />
              <div className="intro-decoration-line intro-decoration-line-short" />
            </div>
          </m.div>

          <m.div
            className="studio-intro-description"
            variants={itemVariants}
          >
            <p className="studio-intro-lead">
              We believe good digital products begin with
              understanding the problem—not choosing the technology.
            </p>

            <p>
              Our approach brings together thoughtful design,
              purposeful engineering and practical business thinking.
              Every decision has a reason, every feature has a purpose,
              and every solution is built around the people who use it.
            </p>

            <Link to="/about" className="studio-intro-link">
              Discover our approach
              <ArrowUpRight size={17} />
            </Link>
          </m.div>
        </m.div>

        <m.div
          className="studio-intro-bottom"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <m.span variants={itemVariants}>
            THOUGHTFUL DESIGN
          </m.span>

          <m.span variants={itemVariants}>
            PURPOSEFUL ENGINEERING
          </m.span>

          <m.span variants={itemVariants}>
            MEANINGFUL DIGITAL PRODUCTS
          </m.span>
        </m.div>

      </div>
    </section>
  )
}

export default StudioIntro
