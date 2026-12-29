import { useState, type FormEvent } from 'react'
import { useTheme } from '../../../lib/theme'
import { Button, Field, PageHeader, Panel } from '../components/ui'
import { changePassword, saveName, sendReset, useAuth } from '../services/auth'

export default function Settings() {
  const { email, name } = useAuth()
  const [theme, toggle] = useTheme()
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const run = async (task: () => Promise<string>, done: string) => {
    setBusy(true)
    setMessage('Working…')
    const error = await task()
    setMessage(error || done)
    setBusy(false)
    return !error
  }
  const profile = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const next = String(new FormData(e.currentTarget).get('name')).trim()
    if (!next) return setMessage('Display name is required.')
    void run(() => saveName(next), 'Profile saved.')
  }
  const password = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const el = e.currentTarget
    const f = new FormData(el)
    if (await run(() => changePassword(String(f.get('current')), String(f.get('password')), String(f.get('repeat'))), 'Password changed.')) el.reset()
  }
  return (
    <>
      <div className="adm-page">
      <PageHeader title="Settings" note="Your profile, appearance and account access." />
      <p role="status">{message}</p>
      <Panel title="Profile"><form className="adm-form" onSubmit={profile}>
        <Field label="Display name" name="name" defaultValue={name} maxLength={60} />
        <Field label="Email" value={email} readOnly />
        <Button type="submit" disabled={busy}>Save profile</Button>
      </form></Panel>
      <Panel title="Appearance"><Button onClick={toggle}>Use {theme === 'light' ? 'dark' : 'light'} theme</Button></Panel>
      <Panel title="Security"><form className="adm-form" onSubmit={password}>
        <Field label="Current password" name="current" type="password" required autoComplete="current-password" />
        <Field label="New password" name="password" type="password" required autoComplete="new-password" />
        <Field label="Repeat new password" name="repeat" type="password" required autoComplete="new-password" />
        <Button type="submit" disabled={busy}>Change password</Button>
      </form>
      <div className="adm-recovery">
        <p className="adm-muted">Forgot your current password?</p>
        <Button className="adm-light" disabled={busy} onClick={() => void run(() => sendReset(email), 'Recovery email sent.')}>Send recovery email</Button>
      </div></Panel>
    </div></>
  )
}
