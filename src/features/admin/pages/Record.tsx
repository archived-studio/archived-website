import { Fragment, useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ContactLinks, DeleteButton, Details, LogContact, Toast } from '../components/record'
import { Button, EmptyState, Panel, StatusBadge } from '../components/ui'
import { modules } from '../data/modules'
import { convertToClient, findClient } from '../services/convert'
import { deleteClient, deleteRecord, persist } from '../services/db'
import { today, useAdminData, type Kind, type Row } from '../services/store'
import type { Client, Inquiry, Project } from '../types'
import { bdt, display } from './display'
import { words } from './lead'

const costs = ['cost_domain', 'cost_hosting', 'cost_database', 'cost_other'] as const
const spent = (p: Partial<Record<(typeof costs)[number], unknown>>) => costs.reduce((n, c) => n + Number(p[c] || 0), 0)
const headings: Partial<Record<Kind, Record<string, string>>> = { clients: { name: 'Contact', notes: 'Notes' }, projects: { name: 'Details', value: 'Money', start: 'Schedule', notes: 'Notes' } }

export default function Record({ kind }: { kind: Kind }) {
  const { id = 'new' } = useParams()
  // Website inquiries come only from the contact form.
  if (kind === 'inquiries' && id === 'new') return <Navigate to="/admin/leads/new" replace />
  return <View key={`${kind}-${id}`} kind={kind} id={id} />
}

function View({ kind, id }: { kind: Kind; id: string }) {
  const module = modules[kind]
  const data = useAdminData()
  const [query] = useSearchParams()
  const navigate = useNavigate()
  const creating = id === 'new'
  const [editing, setEditing] = useState(creating)
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  // A new project starts from the inquiry it came from, or the client's latest one.
  const forClient = query.get('client')
  const origin = data.inquiries.find((i) => (query.get('inquiry') ? i.id === query.get('inquiry') : !!forClient && i.clientId === forClient))
  const fromInquiry = origin && {
    name: `${origin.company || origin.name}: ${origin.website_type}`, clientId: origin.clientId ?? '', service: origin.website_type,
    value: Number(origin.message.match(/Starting price:\D*([\d,]+)/)?.[1].replaceAll(',', '') ?? 0),
    notes: `Budget: ${origin.budget}\nTimeline: ${origin.timeline}\n\n${origin.message}`.slice(0, 3000),
  }
  const found = (data[kind] as unknown as Row[]).find((r) => r.id === id)
  if (!found && !creating) return <EmptyState>Record not found. <Link to={`/admin/${kind}`}>Back to {module.title}</Link></EmptyState>
  const record: Row = found ?? { id: 'new', active: true, progress: 0, value: 0, start: today(), created_at: today(), ...(kind === 'projects' && { clientId: forClient ?? '', status: 'planning', ...fromInquiry }) }
  const inquiry = record as unknown as Inquiry
  const client = record as unknown as Client
  const project = record as unknown as Project
  const history = data.activity.filter((a) => a.ref === id)

  const save = async (changes: Partial<Row>, note: string) => {
    const next = { ...record, ...changes, id: creating ? crypto.randomUUID() : record.id } as Row
    setBusy(true)
    const error = await persist(kind, next, changes, note)
    setBusy(false)
    setMessage(error || 'Saved')
    if (!error && creating) navigate(`/admin/${kind}/${next.id}`, { replace: true })
    return !error
  }
  const convert = async (thenProject: boolean) => {
    setBusy(true)
    const known = findClient(data.clients, inquiry)
    const { error } = await convertToClient(inquiry, data.clients)
    setBusy(false)
    setMessage(error || (known ? `Linked to existing client ${known.name}` : 'Converted to client'))
    if (!error && thenProject) navigate(`/admin/projects/new?inquiry=${record.id}`)
  }
  const remove = async () => {
    setBusy(true)
    const error = await (kind === 'clients' ? deleteClient(record.id) : deleteRecord(kind, record.id))
    setBusy(false)
    if (error) return setMessage(error)
    navigate(`/admin/${kind}`, { replace: true })
  }

  const toast = <Toast message={message} clear={() => setMessage('')} />

  if (editing) {
    const fields = module.fields.filter((f) => kind !== 'inquiries' || ['phone', 'follow_up_on', 'notes'].includes(f.key))
    const submit = async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault()
      const form = new FormData(e.currentTarget)
      const changes: Partial<Row> = {}
      for (const f of fields) {
        const raw = String(form.get(f.key) ?? '').trim()
        if (!raw && !f.optional && f.type !== 'checkbox') return setMessage(`${f.label} is required.`)
        changes[f.key] = f.type === 'checkbox' ? form.has(f.key) : f.type === 'number' ? Number(raw) : raw
      }
      if (kind === 'projects' && String(changes.due) < String(changes.start)) return setMessage('Delivery date is before the start date.')
      if (await save(changes, `${creating ? 'Created' : 'Updated'} ${module.one}`)) setEditing(false)
    }
    return <div className="adm-page">
      {creating && <Link to={`/admin/${kind}`}>← {module.title}</Link>}
      <header className="adm-head"><h1>{creating ? 'New' : 'Edit'} {module.one}</h1></header>
      <form className="adm-panel adm-form adm-two" onSubmit={submit}>
        {fields.map((f) => {
          const list = f.key === 'clientId' ? data.clients.map((c) => c.id) : f.options
          const value = String(record[f.key] ?? '')
          const heading = headings[kind]?.[f.key]
          const must = !f.optional && f.type !== 'checkbox'
          return <Fragment key={f.key}>
            {heading && <h3>{heading}</h3>}
            <label className={`adm-field ${f.type === 'textarea' ? 'adm-full' : ''}`}>{f.label}{must ? ' *' : ''}
              {list ? <select name={f.key} required={must} defaultValue={value}><option value="" disabled>Select</option>{list.map((v) => <option key={v} value={v}>{display(f.key, v, data)}</option>)}</select>
                : f.type === 'textarea' ? <textarea name={f.key} rows={4} maxLength={3000} defaultValue={value} />
                : f.type === 'checkbox' ? <input name={f.key} type="checkbox" defaultChecked={record[f.key] === true} />
                : <input name={f.key} type={f.type ?? 'text'} required={must} min={f.type === 'number' ? 0 : undefined} max={f.key === 'progress' ? 100 : undefined} defaultValue={value} />}
            </label>
          </Fragment>
        })}
        <div className="adm-actions adm-full">
          {!creating && <DeleteButton what={module.one} note={kind === 'clients' ? 'Their inquiries and leads are kept.' : ''} busy={busy} onConfirm={() => void remove()} />}
          <Button className="is-secondary adm-push" onClick={() => { setMessage(''); if (creating) navigate(`/admin/${kind}`); else setEditing(false) }}>Cancel</Button>
          <Button type="submit" disabled={busy}>{creating ? `Create ${module.one}` : 'Save'}</Button>
        </div>
      </form>
      {toast}
    </div>
  }

  const archived = record.status === 'archived'
  const stage = kind === 'inquiries' && inquiry.clientId && !archived ? 'converted' : kind === 'clients' ? (client.active ? 'active' : 'inactive') : String(record.status)
  const subtitle = kind === 'inquiries' ? [inquiry.company, inquiry.website_type, `received ${inquiry.created_at.slice(0, 10)}`]
    : kind === 'clients' ? [client.company, `added ${client.created_at.slice(0, 10)}`]
    : [display('clientId', project.clientId, data), project.service]
  const projects = data.projects.filter((p) => p.clientId === id)

  return <div className="adm-page">
    <Link to={`/admin/${kind}`}>← {module.title}</Link>
    <header className="adm-head">
      <div><h1>{String(record.name)} <StatusBadge status={stage} /></h1><p className="adm-muted">{subtitle.filter(Boolean).join(' · ')}</p></div>
      <div className="adm-actions">
        <Button className="is-secondary" onClick={() => { setMessage(''); setEditing(true) }}>Edit</Button>
        {kind === 'inquiries' && <>
          <details className="adm-more"><summary className="adm-button is-secondary">More</summary><div className="adm-panel" onClick={(e) => e.currentTarget.parentElement?.removeAttribute('open')}>
            <Button className="is-secondary" disabled={busy} onClick={() => void save({ starred: !inquiry.starred }, inquiry.starred ? 'Removed star' : 'Starred')}>{inquiry.starred ? 'Remove star' : 'Star'}</Button>
            <Button className="is-secondary" disabled={busy} onClick={() => void save({ status: !archived ? 'archived' : inquiry.clientId ? 'converted' : 'new' }, archived ? 'Restored inquiry' : 'Archived inquiry')}>{archived ? 'Restore' : 'Archive'}</Button>
          </div></details>
          {inquiry.clientId
            ? <><Link className="adm-button is-secondary" to={`/admin/clients/${inquiry.clientId}`}>View client</Link><Link className="adm-button" to={`/admin/projects/new?inquiry=${id}`}>Create project</Link></>
            : <><Button className="is-secondary" disabled={busy} onClick={() => void convert(true)}>Create project</Button><Button disabled={busy} onClick={() => void convert(false)}>Convert to client</Button></>}
        </>}
        {kind === 'clients' && <Link className="adm-button" to={`/admin/projects/new?client=${id}`}>Add project</Link>}
        {kind === 'projects' && project.clientId && <Link className="adm-button" to={`/admin/clients/${project.clientId}`}>View client</Link>}
      </div>
    </header>

    {kind === 'inquiries' && <>
      <ContactLinks phone={inquiry.phone} email={inquiry.email} />
      <Panel title="Message"><p className="adm-text-block">{inquiry.message || '—'}</p></Panel>
      <div className="adm-split">
        <Panel title="Details"><Details items={[['Email', inquiry.email], ['Phone', inquiry.phone], ['Service', inquiry.website_type], ['Budget', inquiry.budget], ['Timeline', inquiry.timeline], ['Last contacted', inquiry.last_contacted], ['Next follow-up', inquiry.follow_up_on], ['Starred', inquiry.starred ? 'Yes' : 'No'], ['Notes', inquiry.notes]]} /></Panel>
        {!archived && <LogContact status={inquiry.clientId ? undefined : inquiry.status} followUp={inquiry.follow_up_on} busy={busy} onLog={(c) => save(c.changes, c.note)} />}
      </div>
    </>}

    {kind === 'clients' && <>
      <ContactLinks phone={client.phone} email={client.email} />
      <div className="adm-split">
        <Panel title="Details"><Details items={[['Email', client.email], ['Phone', client.phone], ['Company', client.company], ['Notes', client.notes]]} /></Panel>
        <Panel title="Projects">
          {!projects.length ? <p className="adm-muted">No projects yet.</p> : <>
            <p className="adm-muted">Total {bdt(projects.reduce((n, p) => n + Number(p.value || 0), 0))} · Profit {bdt(projects.reduce((n, p) => n + Number(p.value || 0) - spent(p), 0))}</p>
            {projects.map((p) => <Link key={p.id} className="adm-row" to={`/admin/projects/${p.id}`}><span>{p.name}<small>{bdt(p.value)}</small></span><StatusBadge status={p.status} /></Link>)}
          </>}
        </Panel>
      </div>
      {data.inquiries.some((i) => i.clientId === id) && <Panel title="Came from">{data.inquiries.filter((i) => i.clientId === id).map((i) => {
        const site = !i.source || i.source === 'website'
        return <Link key={i.id} className="adm-row" to={`/admin/${site ? 'inquiries' : 'leads'}/${i.id}`}><span>{site ? 'Website inquiry' : `${words(i.source)} lead`}<small>{i.website_type}</small></span><small>{i.created_at.slice(0, 10)}</small></Link>
      })}</Panel>}
    </>}

    {kind === 'projects' && <>
      <dl className="adm-stats adm-money">{[['Price', project.value], ['Costs', spent(project)], ['Profit', Number(project.value || 0) - spent(project)]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{bdt(value)}</dd></div>)}</dl>
      <div className="adm-split">
        <Panel title="Details"><Details items={[['Start date', project.start], ['Expected delivery', project.due], ['Domain cost', bdt(project.cost_domain)], ['Hosting cost', bdt(project.cost_hosting)], ['Database cost', bdt(project.cost_database)], ['Other cost', bdt(project.cost_other)], ['Notes', project.notes]]} /></Panel>
        <Panel title="Progress">
          <div className="adm-progress"><meter max={100} value={Number(project.progress || 0)} /><strong>{project.progress}%</strong></div>
          <form className="adm-form" key={`${project.status}-${project.progress}`} onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); void save({ status: String(f.get('status')), progress: Number(f.get('progress')) }, 'Updated progress') }}>
            <label className="adm-field">Status<select name="status" defaultValue={project.status}>{module.fields.find((f) => f.key === 'status')?.options?.map((s) => <option key={s} value={s}>{words(s)}</option>)}</select></label>
            <label className="adm-field">Progress (%)<input name="progress" type="number" min={0} max={100} required defaultValue={project.progress} /></label>
            <Button type="submit" className="adm-light" disabled={busy}>Update progress</Button>
          </form>
        </Panel>
      </div>
    </>}

    <Panel title="History">{!history.length && <p className="adm-muted">No history yet.</p>}{history.map((a) => <p key={a.id} className="adm-row">{a.text}<small>{a.date}</small></p>)}</Panel>
    {toast}
  </div>
}
