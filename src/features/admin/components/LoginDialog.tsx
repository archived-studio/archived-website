import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Navigate } from 'react-router-dom'
import { sendReset, signIn, useAuth } from '../services/auth'
import { Button, Field } from './ui'
import '../styles/admin.css'

export default function LoginDialog({ forgot: startForgot, onClose }: { forgot: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const { status } = useAuth()
  const [forgot, setForgot] = useState(startForgot)
  const [show, setShow] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  useEffect(() => { if (status !== 'signed-in' && !ref.current?.open) ref.current?.showModal() }, [status])
  if (status === 'signed-in') return <Navigate to="/admin" />

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const email = String(form.get('email')).trim()
    setBusy(true)
    setMessage('')
    setMessage(forgot ? (await sendReset(email)) || 'If that is the admin address, a reset link is on its way.' : await signIn(email, String(form.get('password'))))
    setBusy(false)
  }

  return (
    <dialog ref={ref} className="adm-modal" aria-labelledby="adm-login-title" onClose={onClose} onClick={(e) => { if (e.target === ref.current) ref.current.close() }}>
      <form onSubmit={submit}>
        <button type="button" className="adm-close" aria-label="Close" onClick={() => ref.current?.close()}>×</button>
        <h2 id="adm-login-title">{forgot ? 'Forgot password' : 'Administrator login'}</h2>
        {status === 'unconfigured' && <p className="adm-muted">Admin login is not configured.</p>}
        <Field label="Email" name="email" type="email" required autoComplete="username" />
        {!forgot && <Field label="Password" name="password" type={show ? 'text' : 'password'} required autoComplete="current-password" />}
        {!forgot && <button type="button" className="adm-text" aria-pressed={show} onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'} password</button>}
        <p role="alert" className="adm-muted">{message}</p>
        <Button type="submit" disabled={busy || status !== 'signed-out'}>{busy ? 'Please wait…' : forgot ? 'Send reset link' : 'Log in'}</Button>
        <button type="button" className="adm-text" onClick={() => { setForgot(!forgot); setMessage('') }}>{forgot ? 'Back to login' : 'Forgot password?'}</button>
      </form>
    </dialog>
  )
}
