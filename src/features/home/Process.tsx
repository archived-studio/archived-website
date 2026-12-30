
import { ArrowUpRight, Code2, Layers, Rocket, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { m } from 'framer-motion'
import './Process.css'
import RowIcon from '../../components/layout/RowIcon'

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Discover',
    description:
      'We start by understanding your business, your audience and the problem you want to solve.',
    deliverable: 'Clarity & requirements',
  },
  {
    number: '02',
    icon: Layers,
    title: 'Plan',
    description:
      'We define the scope, structure and visual direction, then agree a clear project roadmap.',
    deliverable: 'Scope & roadmap',
  },
  {
    number: '03',
    icon: Code2,
    title: 'Build',
    description:
      'We design, develop and refine a responsive, maintainable digital product.',
    deliverable: 'Working digital product',
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Launch',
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

        <m.div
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
        </m.div>

        <m.div
          className="process-list"
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {steps.map((step) => (
            <m.article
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

              <RowIcon icon={step.icon} />
            </m.article>
          ))}
        </m.div>

        <m.div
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
        </m.div>

      </div>
    </section>
  )
}

export default Process
