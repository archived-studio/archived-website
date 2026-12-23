import { useEffect, useState, type FocusEvent, type FormEvent } from 'react'
import { Mail, MapPin, MessageCircle } from 'lucide-react'
import { contact } from '../data'

type Field = 'name' | 'email' | 'phone' | 'message'

const fields: { name: Field; label: string; type?: string; autoComplete?: string; inputMode?: 'email' | 'tel' }[] = [
  { name: 'name', label: 'Name', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', inputMode: 'email' },
  { name: 'phone', label: 'Phone (optional)', type: 'tel', autoComplete: 'tel', inputMode: 'tel' },
  { name: 'message', label: 'Message' },
]

function validate(name: Field, value: string): string {
  const text = value.trim()
  if (name === 'phone') return text && !/^\+?[\d\s()-]{7,}$/.test(text) ? 'Enter a valid phone number.' : ''
  if (!text) return `Enter your ${name}.`
  if (name === 'email' && !/^\S+@\S+\.\S+$/.test(text)) return 'Enter a valid email address.'
  return ''
}

function WebContact() {
  const [values, setValues] = useState<Record<Field, string>>({ name: '', email: '', phone: '', message: '' })
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [sent, setSent] = useState(false)
  // A number, so pressing a button again restarts the four seconds.
  const [note, setNote] = useState(0)

  useEffect(() => {
    if (!note) return
    const timer = window.setTimeout(() => setNote(0), 4000)
    return () => window.clearTimeout(timer)
  }, [note])

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next = Object.fromEntries(fields.map(({ name }) => [name, validate(name, values[name])]))
    setErrors(next)
    const first = fields.find(({ name }) => next[name])
    if (first) event.currentTarget.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus()
    else setSent(true)
  }

  return (
    <section className="demo-section">
      <h1>Get in touch <span>in the way that suits you.</span></h1>
      <div className="demo-web-contact">
        <div className="demo-web-info" data-feature="contact-info">
          <h2>Hours</h2>
          <dl>
            {contact.hours.map(([day, time]) => (
              <div key={day}><dt>{day}</dt><dd>{time}</dd></div>
            ))}
          </dl>
          <p>{contact.phone}<br />{contact.email}</p>
          <div className="demo-actions">
            <button type="button" className="demo-button" onClick={() => setNote((n) => n + 1)}>
              <MessageCircle size={16} /> WhatsApp
            </button>
            <button type="button" className="demo-button demo-button-quiet" onClick={() => setNote((n) => n + 1)}>
              <Mail size={16} /> Email
            </button>
          </div>
          <p className="demo-web-note" role="status">{note ? 'Demo only — nothing was sent.' : ''}</p>
          <div className="demo-web-map">
            <MapPin size={22} />
            <span>{contact.address}</span>
          </div>
        </div>

        {sent ? (
          <div className="demo-card demo-web-success" role="status">
            <h2>Message checked.</h2>
            <p>Demo only — nothing was sent.</p>
          </div>
        ) : (
          <form data-feature="contact-form" className="demo-card demo-web-form" onSubmit={submit} noValidate>
            {fields.map(({ name, label, ...input }) => {
              const shared = {
                id: `demo-${name}`,
                name,
                value: values[name],
                'aria-invalid': Boolean(errors[name]),
                'aria-describedby': errors[name] ? `demo-${name}-error` : undefined,
                onChange: (event: { target: { value: string } }) => {
                  const { value } = event.target
                  setValues((current) => ({ ...current, [name]: value }))
                  if (errors[name]) setErrors((current) => ({ ...current, [name]: validate(name, value) }))
                },
                onBlur: (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                  const error = validate(name, event.target.value)
                  setErrors((current) => ({ ...current, [name]: error }))
                },
              }
              return (
                <div key={name}>
                  <label htmlFor={shared.id}>{label}</label>
                  {name === 'message' ? <textarea rows={4} {...shared} /> : <input {...input} {...shared} />}
                  {errors[name] && <p id={`demo-${name}-error`} className="demo-web-error">{errors[name]}</p>}
                </div>
              )
            })}
            <button type="submit" className="demo-button">Send message</button>
          </form>
        )}
      </div>
    </section>
  )
}

export default WebContact
