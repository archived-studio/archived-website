
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './Process.css'

const steps = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'We start by understanding your business, your audience and the problem you want to solve.',
    deliverable: 'Clarity & requirements',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'We plan the structure and user experience, then establish a visual direction that fits your brand.',
    deliverable: 'Structure & visual direction',
  },
  {
    number: '03',
    title: 'Development',
    description:
      'We turn the approved direction into a responsive, functional and maintainable digital product.',
    deliverable: 'Working digital product',
  },
  {
    number: '04',
    title: 'Testing & Launch',
    description:
      'We test the experience across devices, resolve issues and prepare the product for deployment.',
    deliverable: 'Tested & deployed product',
  },
]

const headingVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' as const },
  },
}

const listVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.13 },
  },
}

const stepVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: 'easeOut' as const },
  },
}

function Process() {
  return (
    <section className="process-section">
      <div className="container">

        <motion.div
          className="process-heading"
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div>
            <span className="section-eyebrow">HOW WE WORK / 03</span>
            <h2>
              A thoughtful process.
              <br />
              <span>A better outcome.</span>
            </h2>
          </div>

          <p>
            Good digital products don't happen by accident.
            Every project follows a clear process, from
            understanding the problem to delivering the solution.
          </p>
        </motion.div>

        <motion.div
          className="process-list"
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {steps.map((step) => (
            <motion.article
              className="process-step"
              key={step.number}
              variants={stepVariants}
            >
              <span className="process-number">{step.number}</span>

              <div className="process-step-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>

              <div className="process-deliverable">
                <span>KEY OUTCOME</span>
                <p>{step.deliverable}</p>
              </div>

              <ArrowUpRight className="process-arrow" size={20} />
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          className="process-bottom"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p>Have a project? Let's work through it together.</p>

          <Link to="/contact">
            Start a conversation <ArrowUpRight size={16} />
          </Link>
        </motion.div>

      </div>
    </section>
  )
}

export default Process
