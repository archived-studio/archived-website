
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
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

        <motion.div
          className="studio-intro-top"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.span
            className="section-eyebrow"
            variants={itemVariants}
          >
            ABOUT THE STUDIO / 04
          </motion.span>

          <motion.span
            className="studio-intro-location"
            variants={itemVariants}
          >
            INDEPENDENT BY DESIGN
          </motion.span>
        </motion.div>

        <motion.div
          className="studio-intro-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div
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
          </motion.div>

          <motion.div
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
          </motion.div>
        </motion.div>

        <motion.div
          className="studio-intro-bottom"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <motion.span variants={itemVariants}>
            THOUGHTFUL DESIGN
          </motion.span>

          <motion.span variants={itemVariants}>
            PURPOSEFUL ENGINEERING
          </motion.span>

          <motion.span variants={itemVariants}>
            MEANINGFUL DIGITAL PRODUCTS
          </motion.span>
        </motion.div>

      </div>
    </section>
  )
}

export default StudioIntro
