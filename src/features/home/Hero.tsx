import { lazy, Suspense, useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import './Hero.css'

// Loaded separately so the 3D library doesn't slow down the first page load.
const ConveyorScene = lazy(() => import('./ConveyorScene'))

const capabilities = [
  'Business Websites',
  'E-commerce',
  'Custom Applications',
  'SaaS & Digital Products',
]

const reveal = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
}

function Hero() {
  const shouldReduceMotion = useReducedMotion()
  const [sceneFailed, setSceneFailed] = useState(false)
  const handleSceneFail = useCallback(() => setSceneFailed(true), [])

  return (
    <section className="hero-section">
      <div className="hero-container container">
        <motion.div
          className="hero-content"
          initial={shouldReduceMotion ? false : 'hidden'}
          animate="visible"
          variants={{
            visible: {
              transition: { staggerChildren: 0.13 },
            },
          }}
        >
          <motion.div className="hero-eyebrow" variants={reveal}>
            <span className="hero-eyebrow-line" />
            <span>DIGITAL PRODUCT &amp; ENGINEERING STUDIO</span>
          </motion.div>

          <motion.h1 variants={reveal}>
            Building digital
            <br />
            foundations<span>.</span>
          </motion.h1>

          <motion.p className="hero-description" variants={reveal}>
            We design and engineer digital experiences, products, and
            systems that help businesses move forward.
          </motion.p>

          <motion.div className="hero-actions" variants={reveal}>
            <Link to="/contact" className="hero-button hero-button-primary">
              Start a Project
              <ArrowUpRight size={17} />
            </Link>

            <Link to="/work" className="hero-button hero-button-secondary">
              Explore Our Work
              <ArrowUpRight size={17} />
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          <div className="hero-visual-frame">
            {/* Still image shows instantly and stays if WebGL is unavailable. */}
            <img
              src="/images/hero-conveyor-light.webp"
              alt=""
              className="hero-scene-poster hero-scene-poster-light"
              draggable={false}
            />
            <img
              src="/images/hero-conveyor-dark.webp"
              alt=""
              className="hero-scene-poster hero-scene-poster-dark"
              draggable={false}
            />
            {!sceneFailed && (
              <Suspense fallback={null}>
                <ConveyorScene onFail={handleSceneFail} />
              </Suspense>
            )}
          </div>
        </motion.div>

        <motion.div
          className="hero-capabilities"
          initial={shouldReduceMotion ? false : 'hidden'}
          animate="visible"
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { delay: 0.65, duration: 0.7 },
            },
          }}
        >
          {capabilities.map((capability) => (
            <span key={capability}>{capability}</span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
