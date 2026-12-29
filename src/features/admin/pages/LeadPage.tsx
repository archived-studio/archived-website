import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ContactLinks, DeleteButton, Details, LogContact, Toast } from '../components/record'
import { Button, Panel, StatusBadge } from '../components/ui'
import { convertToClient } from '../services/convert'
import { deleteInquiry, persist } from '../services/db'
import { useAdminData, type Row } from '../services/store'
import type { Inquiry } from '../types'
import LeadFields from './LeadFields'
import { words } from './lead'

const read = (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault()
  return Object.fromEntries([...new FormData(e.currentTarget)].map(([k, v]) => [k, String(v).trim()]))
}

export default function LeadPage({ lead }: { lead: Inquiry }) {
  const { clients, activity } = useAdminData()
  const navigate = useNavigate()
  const [editing, setEditing] = useState(false)
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  // A lead with a client stays converted, even if an older save says otherwise.
  const stage = lead.clientId ? 'converted' : lead.status
  const history = activity.filter((a) => a.ref === lead.id)

  const save = async (changes: Partial<Inquiry>, note: string) => {
    setBusy(true)
    const error = await persist('inquiries', { ...lead, ...changes } as unknown as Row, changes as Partial<Row>, note)
    setBusy(false)
    setMessage(error || 'Saved')
    return !error
  }
  const convert = async (thenProject: boolean) => {
    setBusy(true)
    const { error, clientId } = await convertToClient(lead, clients)
    setBusy(false)
    if (error) return setMessage(error)
    navigate(thenProject ? `/admin/projects/new?inquiry=${lead.id}` : `/admin/clients/${clientId}`)
  }
  const edit = async (e: FormEvent<HTMLFormElement>) => {
    const v = read(e)
    if (!v.email && !v.phone) return setMessage('Add a phone number or an email.')
    if (await save({ ...v, follow_up_on: v.follow_up_on || null }, 'Updated lead')) setEditing(false)
  }
  const remove = async () => {
    const error = await deleteInquiry(lead.id)
    if (error) return setMessage(error)
    navigate('/admin/leads', { replace: true })
  }

  const toast = <Toast message={message} clear={() => setMessage('')} />

  if (editing) return <div className="adm-page">
    <header className="adm-head"><h1>Edit lead</h1></header>
    <form className="adm-panel adm-form adm-two" onSubmit={edit}>
      <LeadFields lead={lead} />
      <div className="adm-actions adm-full">
        <DeleteButton what="lead" busy={busy} onConfirm={() => void remove()} />
        <Button className="is-secondary adm-push" onClick={() => { setEditing(false); setMessage('') }}>Cancel</Button>
        <Button type="submit" disabled={busy}>Save</Button>
      </div>
    </form>
    {toast}
  </div>

  return <div className="adm-page">
    <Link to="/admin/leads">← Leads</Link>
    <header className="adm-head">
      <div>
        <h1>{lead.name} <StatusBadge status={stage} /></h1>
        <p className="adm-muted">{[lead.company, `${words(lead.source)} lead`].filter(Boolean).join(' · ')}</p>
      </div>
      <div className="adm-actions">
        <Button className="is-secondary" onClick={() => { setEditing(true); setMessage('') }}>Edit</Button>
        {lead.clientId
          ? <><Link className="adm-button is-secondary" to={`/admin/clients/${lead.clientId}`}>View client</Link><Link className="adm-button" to={`/admin/projects/new?inquiry=${lead.id}`}>Create project</Link></>
          : <><Button className="is-secondary" disabled={busy} onClick={() => void convert(true)}>Create project</Button><Button disabled={busy} onClick={() => void convert(false)}>Convert to client</Button></>}
      </div>
    </header>
    <ContactLinks phone={lead.phone} email={lead.email} />
    <div className="adm-split">
      <Panel title="Details"><Details items={[['Phone', lead.phone], ['Email', lead.email], ['Company', lead.company], ['Source', words(lead.source)], ['Last contacted', lead.last_contacted], ['Next follow-up', lead.follow_up_on], ['Notes', lead.notes]]} /></Panel>
      <LogContact status={lead.clientId ? undefined : lead.status} followUp={lead.follow_up_on} busy={busy} onLog={(c) => save(c.changes as Partial<Inquiry>, c.note)} />
    </div>
    <Panel title="History">{!history.length && <p className="adm-muted">No history yet.</p>}{history.map((a) => <p key={a.id} className="adm-row">{a.text}<small>{a.date}</small></p>)}</Panel>
    {toast}
  </div>
}
