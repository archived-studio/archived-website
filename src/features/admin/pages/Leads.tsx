import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Button, EmptyState, PageHeader } from '../components/ui'
import { persist } from '../services/db'
import { useAdminData, type Row } from '../services/store'
import type { Inquiry } from '../types'
import ImportLeads from './ImportLeads'
import LeadFields from './LeadFields'
import LeadPage from './LeadPage'
import { choices, followUp, followUpValues } from './filters'
import ListView from './ListView'
import { sources } from '../data/modules'
import { isOpen, stages, words } from './lead'

export default function Leads() {
  const { id } = useParams()
  const { inquiries } = useAdminData()
  const navigate = useNavigate()
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const leads = inquiries.filter((i) => i.source && i.source !== 'website')

  const save = async (row: Inquiry, changes: Partial<Inquiry>, note: string) => {
    setBusy(true)
    const error = await persist('inquiries', { ...row, ...changes } as unknown as Row, changes as Partial<Row>, note)
    setBusy(false)
    setMessage(error || 'Saved.')
    return !error
  }
  const read = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    return Object.fromEntries([...new FormData(e.currentTarget)].map(([k, v]) => [k, String(v).trim()]))
  }

  if (id === 'import') return <ImportLeads />

  if (id === 'new') {
    const create = async (e: FormEvent<HTMLFormElement>) => {
      const v = read(e)
      if (!v.email && !v.phone) return setMessage('Add a phone number or an email.')
      const row = { id: crypto.randomUUID(), name: '', email: '', company: '', phone: '', source: 'phone', notes: '', follow_up_on: null, last_contacted: null, message: '', website_type: 'Not sure yet', budget: 'Not discussed', timeline: 'Not discussed', status: 'new', starred: false, clientId: null, created_at: new Date().toISOString() } as Inquiry
      // Only the form values and required columns are inserted.
      const { id: newId, last_contacted: _l, starred: _s, clientId: _c, created_at: _d, ...base } = row
      const changes = { ...base, ...v }
      if (await save({ ...row, id: newId }, changes, 'Created lead')) navigate(`/admin/leads/${newId}`, { replace: true })
    }
    return <>
      <div className="adm-page">
      <Link to="/admin/leads">← Leads</Link>
      <PageHeader title="New lead" note="Someone you are reaching out to. Add a phone number or an email." />
      <form className="adm-panel adm-form adm-two" onSubmit={create}><LeadFields /><p role="alert" className="adm-full">{message}</p><Button type="submit" disabled={busy}>Add lead</Button></form>
    </div></>
  }

  if (id) {
    const lead = leads.find((l) => l.id === id)
    if (!lead) return <EmptyState>Lead not found. <Link to="/admin/leads">Back to Leads</Link></EmptyState>
    return <LeadPage key={lead.id} lead={lead} />
  }

  const items = leads.map((l) => ({ id: l.id, title: l.name, sub: [l.company, l.phone || l.email, words(l.source), l.follow_up_on && `follow up ${l.follow_up_on}`], status: l.status, text: `${l.name} ${l.company} ${l.phone} ${l.email}`, date: l.created_at,
    values: { Stage: [l.status, 'all', ...(isOpen(l) ? ['open'] : [])], 'Found through': ['all', l.source], 'Follow-up': followUpValues(l.follow_up_on) } }))
  const stageFilter = choices('Stage', [...stages, 'converted', 'not-interested'], 'All', 'open')
  stageFilter.options.splice(1, 0, ['open', 'Open'])
  return <>
    <PageHeader title="Leads" note={`${leads.filter(isOpen).length} open`} actions={<><Link className="adm-button is-secondary" to="import">Import</Link><Link className="adm-button" to="new">New lead</Link></>} />
    <ListView items={items} filters={[stageFilter, choices('Found through', sources.slice(1)), followUp]} kind="inquiries" one="lead" empty="No leads yet. Add or import someone you are contacting." />
  </>
}
