
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import './ContactCTA.css'

function ContactCTA() {
  const reduceMotion = useReducedMotion()

  const reveal = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: 'easeOut' as const },
    },
  }

  return (
    <section className="contact-cta-section">
      <div className="container">
        <motion.div
          className="contact-cta-card"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={reveal} className="contact-cta-top">
            <span>HAVE A PROJECT IN MIND?</span>
            <span>LET'S MAKE IT HAPPEN / 05</span>
          </motion.div>

          <div className="contact-cta-content">
            <motion.h2 variants={reveal}>
              Let's build
              <br />
              something <span>meaningful.</span>
            </motion.h2>

            <motion.p variants={reveal}>
              Have an idea, a challenge or a business that needs
              a better digital experience? Let's talk about what
              we can create together.
            </motion.p>

            <motion.div variants={reveal}>
              <Link to="/start-project" className="contact-cta-button">
                Start a Project
                <ArrowUpRight size={18} />
              </Link>
            </motion.div>
          </div>

          <motion.div variants={reveal} className="contact-cta-bottom">
            <span>FROM FIRST IDEA TO DIGITAL REALITY.</span>
            <span>
              <MessageCircle size={14} />
              OPEN FOR PROJECT INQUIRIES
            </span>
          </motion.div>

          <div className="contact-cta-decoration" aria-hidden="true">
            <div className="cta-ring ring-one" />
            <div className="cta-ring ring-two" />
            <div className="cta-ring ring-three" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ContactCTA
