import { useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Button, EmptyState, PageHeader, Panel } from '../components/ui'
import { modules } from '../data/modules'
import { today, useAdminData, type Kind, type Row } from '../services/store'
import { deleteInquiry, persist } from '../services/db'
import { display } from './display'

export default function Record({ kind }: { kind: Kind }) {
  const { id = 'new' } = useParams()
  const module = modules[kind]
  const data = useAdminData()
  const [query] = useSearchParams()
  const navigate = useNavigate()
  const dialog = useRef<HTMLDialogElement>(null)
  const [toast, setToast] = useState('')
  const [busy, setBusy] = useState(false)
  const [asking, setAsking] = useState<'archive' | 'delete'>('archive')
  // A new project starts from the inquiry it came from, or the client's latest one.
  const client = query.get('client')
  const source = data.inquiries.find((i) => (query.get('inquiry') ? i.id === query.get('inquiry') : !!client && i.clientId === client))
  const fromInquiry = source && {
    name: `${source.company || source.name}: ${source.website_type}`, clientId: source.clientId ?? '', service: source.website_type,
    value: Number(source.message.match(/Starting price:\D*([\d,]+)/)?.[1].replaceAll(',', '') ?? 0),
    notes: `Budget: ${source.budget}\nTimeline: ${source.timeline}\n\n${source.message}`.slice(0, 3000),
  }
  const found = (data[kind] as unknown as Row[]).find((r) => r.id === id)
  const creating = id === 'new' && kind !== 'inquiries'
  if (!found && !creating) return <EmptyState>Record not found. <Link to={`/admin/${kind}`}>Back to {module.title}</Link></EmptyState>
  const record: Row = found ?? { id: 'new', active: true, progress: 0, value: 0, start: today(), created_at: today(), ...(kind === 'projects' && { clientId: client ?? '', status: 'planning', ...fromInquiry }) }
  const inquiry = kind === 'inquiries'

  const save = async (changes: Partial<Row>, note: string) => {
    const next = { ...record, ...changes, id: creating ? crypto.randomUUID() : record.id } as Row
    if (busy) return
    setBusy(true)
    setToast('Saving…')
    const error = await persist(kind, next, changes, note)
    setBusy(false)
    if (error) return setToast(error)
    setToast(note)
    if (creating) navigate(`/admin/${kind}/${next.id}`, { replace: true })
  }
  const convert = async (thenProject = false) => {
    if (busy) return
    setBusy(true)
    const email = String(record.email).toLowerCase()
    let clientId = data.clients.find((c) => c.email.toLowerCase() === email)?.id
    if (!clientId) {
      clientId = crypto.randomUUID()
      const client = { id: clientId, name: String(record.name), company: String(record.company ?? ''), email, phone: '', active: true, notes: '', created_at: new Date().toISOString() }
      const error = await persist('clients', client, client, 'Created client')
      if (error) { setBusy(false); return setToast(error) }
    }
    const changes = { status: 'converted', clientId }
    const error = await persist('inquiries', { ...record, ...changes }, changes, 'Converted inquiry')
    setBusy(false)
    setToast(error || 'Converted to client')
    if (!error && thenProject) navigate(`/admin/projects/new?inquiry=${record.id}`)
  }
  const remove = async () => {
    const error = await deleteInquiry(record.id)
    if (error) return setToast(error)
    navigate('/admin/inquiries', { replace: true })
  }
  const ask = (what: 'archive' | 'delete') => { setAsking(what); dialog.current?.showModal() }
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const changes: Record<string, string | number | boolean> = {}
    for (const f of module.fields) {
      if (inquiry && f.key !== 'notes' && f.key !== 'status') continue
      const raw = String(form.get(f.key) ?? '').trim()
      if (!raw && !f.optional && f.type !== 'checkbox') return setToast(`${f.label} is required.`)
      changes[f.key] = f.type === 'checkbox' ? form.has(f.key) : f.type === 'number' ? Number(raw) : raw
    }
    if (kind === 'projects' && String(changes.due) < String(changes.start)) return setToast('Delivery date is before the start date.')
    save(changes, `${creating ? 'Created' : 'Updated'} ${module.one}`)
  }
  const options = (key: string, list?: string[]) => key === 'clientId' ? data.clients.map((c) => c.id) : list

  return (
    <>
      <Link to={`/admin/${kind}`}>Back to {module.title}</Link>
      <PageHeader title={creating ? `New ${module.one}` : String(record.name)} />
      {inquiry && <Panel title="Message"><p style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', margin: 0 }}>{String(record.message)}</p></Panel>}
      <div className={inquiry ? 'adm-split' : 'adm-stack'}>
      {inquiry && <Panel title="Details"><dl className="adm-details">{module.fields.filter((f) => f.key !== 'notes' && f.key !== 'message').map((f) => <div key={f.key}><dt>{f.label}</dt><dd>{display(f.key, record[f.key], data)}</dd></div>)}<div><dt>ID</dt><dd>{record.id}</dd></div></dl></Panel>}
      <form className="adm-panel adm-form" onSubmit={submit} key={`${record.id}-${record.status}`}>
        {module.fields.filter((f) => !inquiry || f.key === 'notes' || f.key === 'status').map((f) => {
          const list = options(f.key, f.options)?.filter((v) => !(inquiry && v === 'archived' && record.status !== 'archived'))
          const value = String(record[f.key] ?? '')
          return (
            <label key={f.key} className="adm-field">{f.label}
              {list ? <select name={f.key} defaultValue={value}><option value="" disabled>Select</option>{list.map((v) => <option key={v} value={v}>{display(f.key, v, data)}</option>)}</select>
                : f.type === 'textarea' ? <textarea name={f.key} rows={4} maxLength={3000} defaultValue={value} />
                : f.type === 'checkbox' ? <input name={f.key} type="checkbox" defaultChecked={record[f.key] === true} />
                : <input name={f.key} type={f.type ?? 'text'} min={0} max={f.key === 'progress' ? 100 : undefined} defaultValue={value} />}
            </label>
          )
        })}
        <Button type="submit" disabled={busy}>{creating ? `Create ${module.one}` : 'Save changes'}</Button>
      </form>
      </div>
      <div className="adm-tools">
        {inquiry && record.status !== 'archived' && <>
          {['contacted', 'qualified'].map((s) => <Button key={s} disabled={record.status === s} onClick={() => save({ status: s }, `Marked ${s}`)}>Mark {s}</Button>)}
          <Button onClick={() => ask('archive')}>Archive</Button>
        </>}
        {inquiry && <>
          {record.clientId ? <Link className="adm-button" to={`/admin/clients/${record.clientId}`}>View client</Link> : <Button disabled={busy} onClick={() => void convert()}>Convert to client</Button>}
          {record.clientId ? <Link className="adm-button" to={`/admin/projects/new?inquiry=${record.id}`}>Create project</Link> : <Button disabled={busy} onClick={() => void convert(true)}>Create project</Button>}
          <Button onClick={() => void save({ starred: !record.starred }, record.starred ? 'Removed from saved' : 'Saved inquiry')}>{record.starred ? 'Unsave' : 'Save'}</Button>
          <a className="adm-button" href={`mailto:${encodeURIComponent(String(record.email)).replace('%40', '@')}`}>Reply by email</a>
          <Button onClick={() => ask('delete')}>Delete</Button>
        </>}
        {inquiry && record.status === 'archived' && <Button onClick={() => save({ status: 'new' }, 'Restored inquiry')}>Restore</Button>}
      </div>
      {kind === 'clients' && !creating && <Panel title="Related projects"><Link className="adm-button" to={`/admin/projects/new?client=${id}`}>Add project</Link>{!data.projects.some((p) => p.clientId === id) && <p>No projects yet.</p>}{data.projects.filter((p) => p.clientId === id).map((p) => <Link key={p.id} className="adm-row" to={`/admin/projects/${p.id}`}>{p.name}</Link>)}<p className="adm-muted">Added {display('created_at', record.created_at, data)}</p></Panel>}
      {kind === 'clients' && !creating && data.inquiries.filter((i) => i.clientId === id).map((i) => <Panel key={i.id} title={`Inquiry from ${i.created_at.slice(0, 10)}`}>
        <dl className="adm-details">{([['Service', i.website_type], ['Budget', i.budget], ['Timeline', i.timeline]] as const).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        <p style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{i.message}</p>
        <Link to={`/admin/inquiries/${i.id}`}>Open inquiry</Link>
      </Panel>)}
      {!creating && <Panel title="Activity">{data.activity.filter((a) => a.ref === id).map((a) => <p key={a.id} className="adm-row">{a.text}<small>{a.date}</small></p>)}</Panel>}
      <dialog ref={dialog} className="adm-panel" aria-labelledby="adm-confirm">
        <h2 id="adm-confirm">{asking === 'delete' ? 'Delete this inquiry?' : 'Archive this inquiry?'}</h2>
        <p>{asking === 'delete' ? 'This is permanent.' : 'You can undo this later.'}</p>
        <form method="dialog" className="adm-tools">
          <Button type="submit">Cancel</Button>
          <Button type="submit" onClick={() => void (asking === 'delete' ? remove() : save({ status: 'archived' }, 'Archived inquiry'))}>Confirm</Button>
        </form>
      </dialog>
      <div role="status" className="adm-toast">{toast && <Button onClick={() => setToast('')} aria-label={`${toast}. Dismiss`}>{toast} ×</Button>}</div>
    </>
  )
}
