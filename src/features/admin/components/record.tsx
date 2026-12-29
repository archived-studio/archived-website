import { useRef, type FormEvent } from 'react'
import { stages, today, words } from '../pages/lead'
import { Button, Panel } from './ui'

export const Toast = ({ message, clear }: { message: string; clear: () => void }) => <div role="status" className="adm-toast">{message && <Button onClick={clear} aria-label={`${message}. Dismiss`}>{message} ×</Button>}</div>

export function ContactLinks({ phone, email }: { phone?: string; email?: string }) {
  const digits = (phone ?? '').replace(/\D/g, '').replace(/^0/, '880')
  return <div className="adm-actions">
    {digits && <><a className="adm-button is-secondary" href={`tel:+${digits}`}>Call</a><a className="adm-button is-secondary" target="_blank" rel="noreferrer" href={`https://wa.me/${digits}`}>WhatsApp</a></>}
    {email && <a className="adm-button is-secondary" href={`mailto:${email}`}>Email</a>}
  </div>
}

export const Details = ({ items }: { items: [string, unknown][] }) => <dl className="adm-details">{items.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{String(value || '—')}</dd></div>)}</dl>

export function DeleteButton({ what, note, busy, onConfirm, title, label = 'Delete' }: { what: string; note?: string; busy: boolean; onConfirm: () => void; title?: string; label?: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  return <>
    <Button className="adm-danger" disabled={busy} onClick={() => dialog.current?.showModal()}>{label}</Button>
    <dialog ref={dialog} className="adm-panel" aria-label={`Delete ${what}`}>
      <h2>{title ?? `Delete this ${what}?`}</h2>
      <p>This is permanent. {note}</p>
      <form method="dialog" className="adm-tools">
        <Button type="submit">Cancel</Button>
        <Button type="submit" onClick={onConfirm}>Delete</Button>
      </form>
    </dialog>
  </>
}

export interface Contact { changes: { last_contacted: string; follow_up_on: string | null; status?: string }; note: string }

/** One form for leads and website inquiries. Leave `status` out to keep the stage fixed. */
export function LogContact({ status, followUp, busy, onLog }: { status?: string; followUp: string | null; busy: boolean; onLog: (c: Contact) => Promise<boolean> }) {
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const v = Object.fromEntries([...new FormData(form)].map(([k, x]) => [k, String(x).trim()]))
    const detail = [v.note, v.stage && v.stage !== status && `stage: ${words(v.stage)}`].filter(Boolean).join(', ')
    const ok = await onLog({ changes: { last_contacted: today(), follow_up_on: v.next || null, ...(v.stage && { status: v.stage }) }, note: detail ? `${v.channel} (${detail})` : v.channel })
    if (ok) form.reset()
  }
  return <Panel title="Log a contact"><form className="adm-form" onSubmit={submit} key={`${status}-${followUp}`}>
    <label className="adm-field">Channel<select name="channel">{['Phone call', 'WhatsApp', 'Email', 'Social media', 'In person'].map((c) => <option key={c}>{c}</option>)}</select></label>
    {status && <label className="adm-field">Stage<select name="stage" defaultValue={status === 'new' ? 'contacted' : status}>{[...stages.slice(1), 'not-interested'].map((s) => <option key={s} value={s}>{words(s)}</option>)}</select></label>}
    <label className="adm-field">Next follow-up<input name="next" type="date" min={today()} defaultValue={followUp && followUp >= today() ? followUp : ''} /></label>
    <label className="adm-field">What was said<textarea name="note" rows={3} maxLength={300} /></label>
    <Button type="submit" className="adm-light" disabled={busy}>Log contact</Button>
  </form></Panel>
}
