import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Button, EmptyState, PageHeader, Panel, StatusBadge } from '../components/ui'
import { sources } from '../data/modules'
import { deleteInquiry, persist } from '../services/db'
import { useAdminData, type Row } from '../services/store'
import type { Inquiry } from '../types'
import { isOpen } from './lead'

const stages = ['new', 'contacted', 'follow-up', 'final-follow-up', 'interested', 'converted']
const words = (s: string) => s.replaceAll('-', ' ').replace(/^./, (c) => c.toUpperCase())
const today = () => new Date().toLocaleDateString('en-CA')

export default function Leads() {
  const { id } = useParams()
  const { inquiries, clients, activity } = useAdminData()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [stage, setStage] = useState('open')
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
  const contactFields = (l?: Inquiry) => <>
    <h3>Contact</h3>
    <label className="adm-field">Name *<input name="name" required minLength={2} maxLength={100} defaultValue={l?.name} /></label>
    <label className="adm-field">Company<input name="company" maxLength={120} defaultValue={l?.company ?? ''} /></label>
    <label className="adm-field">Phone / WhatsApp<input name="phone" type="tel" defaultValue={l?.phone} /></label>
    <label className="adm-field">Email<input name="email" type="email" defaultValue={l?.email} /></label>
    <h3>Source and follow-up</h3>
    <label className="adm-field">Found through *<select name="source" defaultValue={l?.source ?? 'phone'}>{sources.slice(1).map((s) => <option key={s} value={s}>{words(s)}</option>)}</select></label>
    <label className="adm-field">Next follow-up<input name="follow_up_on" type="date" defaultValue={l?.follow_up_on ?? ''} /></label>
    <label className="adm-field adm-full">Notes<textarea name="notes" rows={3} maxLength={3000} defaultValue={l?.notes} /></label>
  </>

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
      <Link to="/admin/leads">← Leads</Link>
      <PageHeader title="New lead" note="Someone you are reaching out to. Add a phone number or an email." />
      <form className="adm-panel adm-form" onSubmit={create}>{contactFields()}<p role="alert" className="adm-full">{message}</p><Button type="submit" disabled={busy}>Add lead</Button></form>
    </>
  }

  if (id) {
    const lead = leads.find((l) => l.id === id)
    if (!lead) return <EmptyState>Lead not found. <Link to="/admin/leads">Back to Leads</Link></EmptyState>
    const phone = (lead.phone ?? '').replace(/\D/g, '').replace(/^0/, '880')
    const log = async (e: FormEvent<HTMLFormElement>) => {
      const form = e.currentTarget
      const v = read(e)
      const ok = await save(lead, { last_contacted: today(), follow_up_on: v.next || null, ...(lead.status === 'new' && { status: 'contacted' }) }, `${v.channel}${v.note ? ` (${v.note})` : ''}`)
      if (ok) form.reset()
    }
    const convert = async () => {
      const email = lead.email.toLowerCase()
      let clientId = email ? clients.find((c) => c.email.toLowerCase() === email)?.id : undefined
      if (!clientId) {
        clientId = crypto.randomUUID()
        const client = { id: clientId, name: lead.name, company: lead.company ?? '', email, phone: lead.phone, active: true, notes: lead.notes, created_at: new Date().toISOString() }
        const error = await persist('clients', client, client, 'Created client')
        if (error) return setMessage(error)
      }
      if (await save(lead, { status: 'converted', clientId }, 'Converted lead')) navigate(`/admin/clients/${clientId}`)
    }
    return <>
      <Link to="/admin/leads">← Leads</Link>
      <PageHeader title={lead.name} note={`${words(lead.source)} lead · ${lead.last_contacted ? `last contacted ${lead.last_contacted}` : 'not contacted yet'}`} />
      <div className="adm-stages" role="group" aria-label="Lead stage">{stages.slice(0, 5).map((s) => <button key={s} type="button" disabled={busy} aria-pressed={lead.status === s} onClick={() => void save(lead, { status: s as Inquiry['status'] }, `Stage: ${words(s)}`)}>{words(s)}</button>)}</div>
      <div className="adm-tools">
        {lead.clientId ? <Link className="adm-button" to={`/admin/clients/${lead.clientId}`}>View client</Link> : <Button disabled={busy} onClick={() => void convert()}>Convert to client</Button>}
        {phone && <><a className="adm-button" target="_blank" rel="noreferrer" href={`https://wa.me/${phone}`}>WhatsApp</a><a className="adm-button" href={`tel:+${phone}`}>Call</a></>}
        {lead.email && <a className="adm-button" href={`mailto:${lead.email}`}>Email</a>}
      </div>
      <p role="status">{message}</p>
      <Panel title="Log a contact"><form className="adm-form" onSubmit={log}>
        <label className="adm-field">Channel<select name="channel">{['Phone call', 'WhatsApp', 'Email', 'Social media', 'In person'].map((c) => <option key={c}>{c}</option>)}</select></label>
        <label className="adm-field">Next follow-up<input name="next" type="date" min={today()} /></label>
        <label className="adm-field adm-full">What was said<input name="note" maxLength={300} /></label>
        <Button type="submit" disabled={busy}>Log contact</Button>
      </form></Panel>
      <Panel title="History">{!activity.some((a) => a.ref === id) && <p className="adm-muted">No history yet.</p>}{activity.filter((a) => a.ref === id).map((a) => <p key={a.id} className="adm-row">{a.text}<small>{a.date}</small></p>)}</Panel>
      <form className="adm-panel adm-form" key={lead.id} onSubmit={(e) => { const v = read(e); void save(lead, { ...v, follow_up_on: v.follow_up_on || null }, 'Updated lead') }}>{contactFields(lead)}<Button type="submit" disabled={busy}>Save details</Button></form>
      <div className="adm-tools">
        <Button disabled={busy} onClick={() => void save(lead, { status: 'not-interested' }, 'Not interested')}>Not interested</Button>
        <Button onClick={() => { if (window.confirm('Delete this lead permanently?')) void deleteInquiry(lead.id).then((error) => (error ? setMessage(error) : navigate('/admin/leads'))) }}>Delete</Button>
      </div>
    </>
  }

  const rows = leads.filter((l) => (stage === 'all' || (stage === 'open' ? isOpen(l) : l.status === stage)) && `${l.name} ${l.company} ${l.phone} ${l.email}`.toLowerCase().includes(search.toLowerCase()))
  return <>
    <PageHeader title="Leads" note={`${leads.filter(isOpen).length} open`} actions={<Link className="adm-button" to="new">New lead</Link>} />
    <div className="adm-chips" role="group" aria-label="Filter by stage">{['open', ...stages, 'not-interested', 'all'].map((s) => <button key={s} type="button" aria-pressed={stage === s} onClick={() => setStage(s)}>{words(s)}<b>{leads.filter((l) => s === 'all' || (s === 'open' ? isOpen(l) : l.status === s)).length}</b></button>)}</div>
    <input className="adm-search" type="search" aria-label="Search leads" placeholder="Search by name, company, phone or email" value={search} onChange={(e) => setSearch(e.target.value)} />
    {!rows.length ? <div className="adm-panel adm-empty"><strong>{leads.length ? 'No leads match' : 'No leads yet'}</strong><p>{leads.length ? 'Try another stage or search.' : 'Add someone you are contacting by phone, WhatsApp, email or social media.'}</p></div> : <div className="adm-panel">{rows.map((l) => <Link key={l.id} to={l.id} className="adm-row"><span>{l.name}<small>{[l.company, l.phone || l.email, words(l.source), l.follow_up_on && `follow up ${l.follow_up_on}`].filter(Boolean).join(' · ')}</small></span><StatusBadge status={l.status} /></Link>)}</div>}
  </>
}
