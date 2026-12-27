import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Button, Field } from '../components/ui'
import { setPassword, useAuth } from '../services/auth'
import '../styles/admin.css'

export default function Auth() {
  const { pathname } = useLocation()
  if (!pathname.includes('reset')) return <Navigate to="/" replace state={{ login: pathname.includes('forgot') ? 'forgot' : 'login' }} />
  return <Reset />
}

function Reset() {
  const { status } = useAuth()
  const navigate = useNavigate()
  const [message, setMessage] = useState('')
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const error = await setPassword(String(form.get('password')), String(form.get('repeat')))
    if (error) return setMessage(error)
    navigate('/admin', { replace: true })
  }
  return (
    <main className="adm-auth">
      <form className="adm-panel" onSubmit={submit}>
        <h1>Reset password</h1>
        {status === 'signed-in' ? <>
          <Field label="New password" name="password" type="password" required autoComplete="new-password" />
          <Field label="Repeat new password" name="repeat" type="password" required autoComplete="new-password" />
          <p role="alert" className="adm-muted">{message}</p>
          <Button type="submit">Save password</Button>
        </> : <p>{status === 'loading' ? 'Checking your link…' : 'This reset link is invalid or has expired.'}</p>}
        <Link to="/" state={{ login: 'forgot' }}>Request a new link</Link>
      </form>
    </main>
  )
}
