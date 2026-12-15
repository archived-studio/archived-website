
import { useState, type FormEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { supabase } from '../../lib/supabase'
import { socialLinks } from '../../config/socialLinks'
import './ContactPage.css'

const serviceOptions = [
  'Web Development',
  'E-commerce Solutions',
  'Custom Web Applications',
  'Integrations & Automation',
  'Not sure yet',
]

type ProjectConfig = {
  packageName?: string
  packagePrice?: string
  addOns?: string[]
  additionalNotes?: string
  estimateLabel?: string
}

function ContactPage() {
  const location = useLocation()

  const locationState = location.state as {
    service?: string
    projectConfig?: ProjectConfig
  } | null

  const requestedService = locationState?.service
  const projectConfig = locationState?.projectConfig

  const [showProjectConfig, setShowProjectConfig] = useState(
    Boolean(projectConfig),
  )

  const [selectedService, setSelectedService] = useState(() =>
    serviceOptions.includes(requestedService ?? '')
      ? requestedService!
      : '',
  )

  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [formResetKey, setFormResetKey] = useState(0)

  const projectSummary =
    showProjectConfig && projectConfig
      ? [
        'PROJECT CONFIGURATION',
        `Service: ${requestedService ?? 'Not specified'}`,
        `Package: ${projectConfig.packageName ?? 'Not selected'}`,
        `Starting price: ${projectConfig.packagePrice ?? 'To be discussed'}`,
        `Additional requirements: ${projectConfig.addOns?.length
          ? projectConfig.addOns.join(', ')
          : 'None selected'
        }`,
        projectConfig.additionalNotes
          ? `Other requirements: ${projectConfig.additionalNotes}`
          : '',
        '',
        'Additional project details:',
      ]
        .filter(Boolean)
        .join('\n')
      : ''

  const initialBudget =
    showProjectConfig && projectConfig?.packagePrice === '৳30,000'
      ? 'BDT 20,000–50,000'
      : showProjectConfig && projectConfig?.packagePrice === '৳65,000'
        ? 'BDT 50,000–100,000'
        : showProjectConfig && projectConfig?.packagePrice === '৳100,000+'
          ? 'BDT 100,000–250,000'
          : ''

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setSubmitting(true)
    setErrorMessage('')

    const form = event.currentTarget
    const formData = new FormData(form)
    const honeypot = String(
      formData.get('website_url') ?? '',
    ).trim()

    if (honeypot) {
      setSubmitted(true)
      setSubmitting(false)
      return
    }

    const inquiry = {
      name: String(formData.get('name') ?? '').trim(),
      email: String(formData.get('email') ?? '').trim(),
      company: String(formData.get('company') ?? '').trim() || null,
      website_type: String(formData.get('service') ?? ''),
      budget: String(formData.get('budget') ?? ''),
      timeline: String(formData.get('timeline') ?? ''),
      message: String(formData.get('message') ?? '').trim(),
    }

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (
      inquiry.name.length < 2 ||
      inquiry.name.length > 100 ||
      inquiry.email.length > 254 ||
      !emailPattern.test(inquiry.email) ||
      (inquiry.company?.length ?? 0) > 120 ||
      inquiry.website_type.trim().length < 1 ||
      inquiry.website_type.length > 100 ||
      inquiry.budget.trim().length < 1 ||
      inquiry.budget.length > 50 ||
      inquiry.timeline.trim().length < 1 ||
      inquiry.timeline.length > 50 ||
      inquiry.message.length < 20 ||
      inquiry.message.length > 3000
    ) {
      setErrorMessage(
        'Please check your details. Make sure all required fields are valid and within their character limits.',
      )
      setSubmitting(false)
      return
    }

    try {
      const { data: notificationData, error: submissionError } =
        await supabase.functions.invoke('notify-inquiry', {
          body: inquiry,
        })

      if (submissionError) {
        const context = (
          submissionError as {
            context?: { json?: () => Promise<{ error?: string }> }
          }
        ).context

        let responseMessage = ''

        try {
          const responseBody = await context?.json?.()
          responseMessage = responseBody?.error ?? ''
        } catch {
          // Use the generic error message if the response cannot be read.
        }

        if (responseMessage.includes('Too many inquiries')) {
          setErrorMessage(
            "You've recently submitted several inquiries using this email address. Please try again later.",
          )
          return
        }

        throw submissionError
      }

      if (!notificationData?.success || !notificationData?.saved) {
        throw new Error('Inquiry submission was not confirmed.')
      }

      if (!notificationData.notificationSent) {
        console.error(
          'Inquiry saved, but email notification was not delivered.',
        )
      } try {
        const { error } = await supabase
          .from('inquiries')
          .insert(inquiry)

        if (error) {
          throw error
        }

        const { error: notificationError } =
          await supabase.functions.invoke('notify-inquiry', {
            body: inquiry,
          })

        if (notificationError) {
          console.error(
            'Email notification failed:',
            notificationError,
          )
        }

        setSubmitted(true)
      } catch (error) {
        console.error('Inquiry submission failed:', error)

        setErrorMessage(
          'We could not send your inquiry right now. Please try again in a moment.',
        )
      } finally {
        setSubmitting(false)
      }

      setSubmitted(true)
    } catch (error) {
      console.error('Inquiry submission failed:', error)

      const submissionError = error as {
        code?: string
        message?: string
      }

      if (
        submissionError.code === 'P0001' &&
        submissionError.message?.includes('Too many inquiries')
      ) {
        setErrorMessage(
          "You've recently submitted several inquiries using this email address. Please try again later.",
        )
      } else {
        setErrorMessage(
          'We could not send your inquiry right now. Please try again in a moment.',
        )
      }
    } finally {
      setSubmitting(false)
    }
  }

  function handleReset() {
    setSubmitted(false)
    setErrorMessage('')
    setSelectedService('')
    setShowProjectConfig(false)
    setFormResetKey((key) => key + 1)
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
              {socialLinks.map(({ label, value, href, Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  {...(external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  aria-label={`Contact ARCHIVED via ${label}: ${value}`}
                >
                  <Icon size={18} aria-hidden="true" />
                  <span>{value}</span>
                  <ArrowUpRight
                    size={14}
                    className="contact-link-arrow"
                    aria-hidden="true"
                  />
                </a>
              ))}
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
                  INQUIRY RECEIVED
                </span>

                <h2>Thank you for your interest.</h2>

                <p>
                  Your project inquiry has been submitted successfully.
                  We'll review your details and get back to you.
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

                {showProjectConfig && projectConfig && (
                  <div className="contact-project-summary">
                    <span className="contact-page-label">
                      YOUR PROJECT SELECTION
                    </span>

                    <div>
                      <span>Service</span>
                      <strong>{requestedService}</strong>
                    </div>

                    <div>
                      <span>Package</span>
                      <strong>{projectConfig.packageName}</strong>
                    </div>

                    <div>
                      <span>Starting price</span>
                      <strong>{projectConfig.packagePrice}</strong>
                    </div>

                    <div>
                      <span>Additional requirements</span>
                      <strong>
                        {projectConfig.addOns?.length
                          ? projectConfig.addOns.join(', ')
                          : 'None selected'}
                      </strong>
                    </div>

                    <p>
                      We'll review your selections and confirm the final
                      scope and quotation with you.
                    </p>
                  </div>
                )}

                <form
                  key={formResetKey}
                  className="contact-form"
                  onSubmit={handleSubmit}
                >
                  <div className="contact-honeypot" aria-hidden="true">
                    <input
                      type="text"
                      name="website_url"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>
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
                        maxLength={100}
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
                        maxLength={254}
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
                        maxLength={120}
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
                        defaultValue={initialBudget}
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
                        defaultValue={projectSummary}
                        required
                        minLength={20}
                        maxLength={3000}
                      />

                      <span className="contact-field-hint">
                        Please provide at least 20 characters.
                      </span>
                    </div>
                  </div>

                  {errorMessage && (
                    <p role="alert" aria-live="polite">
                      {errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="contact-submit-button"
                    disabled={submitting}
                  >
                    {submitting
                      ? 'Sending inquiry...'
                      : 'Send project inquiry'}

                    {!submitting && <ArrowUpRight size={18} />}
                  </button>

                  <p className="contact-form-note">
                    * Required fields. Please read our{' '}
                    <Link
                      to="/privacy-policy"
                      className="contact-privacy-link"
                    >
                      Privacy Policy
                    </Link>{' '}
                    to understand how your inquiry information is handled.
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
