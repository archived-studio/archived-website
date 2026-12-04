
import { useState, type FormEvent } from 'react'
import { useLocation } from 'react-router-dom'
import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react'
import { motion } from 'framer-motion'
import './ContactPage.css'

const serviceOptions = [
  'Web Development',
  'E-commerce Solutions',
  'Custom Web Applications',
  'Integrations & Automation',
  'Not sure yet',
]

function ContactPage() {
  const location = useLocation()

  const requestedService = (
    location.state as { service?: string } | null
  )?.service

  const [selectedService, setSelectedService] = useState(() =>
    serviceOptions.includes(requestedService ?? '')
      ? requestedService!
      : '',
  )

  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setSubmitting(true)

    // Temporary local confirmation.
    // Replace this with a Supabase request later.
    window.setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 700)
  }

  function handleReset() {
    setSubmitted(false)
  }

  return (
    <main className="contact-page">
      <div className="container">
        <motion.div
          className="contact-page-header"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="contact-page-eyebrow">
            LET'S WORK TOGETHER — 01
          </span>

          <h1>
            Have a project
            <br />
            in <span>mind?</span>
          </h1>

          <p>
            Tell us about your idea, your business, or the challenge
            you're trying to solve. Let's explore what we can build together.
          </p>
        </motion.div>

        <div className="contact-page-layout">
          <motion.div
            className="contact-page-info"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <span className="contact-page-label">
              START A CONVERSATION
            </span>

            <h2>
              Good projects
              <br />
              start with a
              <br />
              <span>conversation.</span>
            </h2>

            <p>
              Share a little about what you have in mind. We'll use
              that information to understand your needs and plan the
              right approach.
            </p>

            <div className="contact-page-links">
              <div>
                <Mail size={18} />
                <span>Email contact coming soon</span>
              </div>

              <div>
                <MessageCircle size={18} />
                <span>WhatsApp contact coming soon</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-card"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            {submitted ? (
              <div className="contact-success" role="status">
                <div className="contact-success-icon">
                  <CheckCircle2 size={30} />
                </div>

                <span className="contact-page-label">
                  FORM DEMONSTRATION COMPLETE
                </span>

                <h2>Thank you for your interest.</h2>

                <p>
                  Your form passed validation successfully. This is
                  currently a local demonstration, so your information
                  has not been sent or saved.
                </p>

                <button
                  type="button"
                  className="contact-submit-button"
                  onClick={handleReset}
                >
                  Submit another inquiry
                  <ArrowUpRight size={17} />
                </button>
              </div>
            ) : (
              <>
                <div className="contact-form-heading">
                  <span className="contact-page-label">
                    PROJECT INQUIRY — 02
                  </span>

                  <h2>Tell us about your project.</h2>

                  <p>
                    A few details will help us understand what you need.
                  </p>
                </div>

                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="contact-form-grid">
                    <div className="contact-field">
                      <label htmlFor="contact-name">
                        Full name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        placeholder="Your full name"
                        autoComplete="name"
                        required
                        minLength={2}
                      />
                    </div>

                    <div className="contact-field">
                      <label htmlFor="contact-email">
                        Email address *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                      />
                    </div>

                    <div className="contact-field contact-field-full">
                      <label htmlFor="contact-company">
                        Company / business
                        <span>Optional</span>
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        placeholder="Your company or business name"
                        autoComplete="organization"
                      />
                    </div>

                    <div className="contact-field">
                      <label htmlFor="contact-service">
                        Service required *
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        value={selectedService}
                        onChange={(event) =>
                          setSelectedService(event.target.value)
                        }
                        required
                      >
                        <option value="" disabled>
                          Select a service
                        </option>

                        {serviceOptions.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="contact-field">
                      <label htmlFor="contact-budget">
                        Estimated budget *
                      </label>
                      <select
                        id="contact-budget"
                        name="budget"
                        defaultValue=""
                        required
                      >
                        <option value="" disabled>
                          Select a budget
                        </option>
                        <option value="Under BDT 20,000">
                          Under ৳20,000
                        </option>
                        <option value="BDT 20,000–50,000">
                          ৳20,000 – ৳50,000
                        </option>
                        <option value="BDT 50,000–100,000">
                          ৳50,000 – ৳100,000
                        </option>
                        <option value="BDT 100,000–250,000">
                          ৳100,000 – ৳250,000
                        </option>
                        <option value="Above BDT 250,000">
                          Above ৳250,000
                        </option>
                        <option value="Not decided">
                          Not decided
                        </option>
                      </select>
                    </div>

                    <div className="contact-field contact-field-full">
                      <label htmlFor="contact-timeline">
                        Expected timeline *
                      </label>
                      <select
                        id="contact-timeline"
                        name="timeline"
                        defaultValue=""
                        required
                      >
                        <option value="" disabled>
                          When would you like to start?
                        </option>
                        <option value="As soon as possible">
                          As soon as possible
                        </option>
                        <option value="Within 2–4 weeks">
                          Within 2–4 weeks
                        </option>
                        <option value="Within 1–3 months">
                          Within 1–3 months
                        </option>
                        <option value="Flexible">
                          Flexible
                        </option>
                      </select>
                    </div>

                    <div className="contact-field contact-field-full">
                      <label htmlFor="contact-message">
                        Tell us about your project *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        placeholder="What are you planning to build? What problem are you trying to solve?"
                        required
                        minLength={20}
                      />
                      <span className="contact-field-hint">
                        Please provide at least 20 characters.
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="contact-submit-button"
                    disabled={submitting}
                  >
                    {submitting
                      ? 'Validating...'
                      : 'Send project inquiry'}
                    {!submitting && <ArrowUpRight size={18} />}
                  </button>

                  <p className="contact-form-note">
                    * Required fields. Your information is not transmitted
                    or stored yet.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </main>
  )
}

export default ContactPage
