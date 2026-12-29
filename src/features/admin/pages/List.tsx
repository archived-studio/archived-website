import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, PageHeader } from '../components/ui'
import { modules } from '../data/modules'
import { useAdminData, type Kind } from '../services/store'
import type { Client, Inquiry, Project } from '../types'
import { bdt } from './display'
import { words } from './lead'
import Rows, { type Item } from './Rows'

export default function List({ kind }: { kind: Kind }) {
  const module = modules[kind]
  const data = useAdminData()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [oldest, setOldest] = useState(false)

  const items: (Item & { tags: string[]; date: string })[] = kind === 'inquiries'
    ? data.inquiries.filter((i: Inquiry) => !i.source || i.source === 'website').map((i) => {
      const status = i.clientId && i.status !== 'archived' ? 'converted' : i.status
      return { id: i.id, title: `${i.starred ? '★ ' : ''}${i.name}`, sub: [i.company, i.website_type, i.created_at.slice(0, 10)], status, text: `${i.name} ${i.company} ${i.email} ${i.phone}`, tags: [status, ...(i.starred ? ['starred'] : []), ...(status !== 'archived' ? ['all'] : [])], date: i.created_at }
    })
    : kind === 'clients'
    ? data.clients.map((c: Client) => ({ id: c.id, title: c.name, sub: [c.company, c.phone || c.email], status: c.active ? 'active' : 'inactive', text: `${c.name} ${c.company} ${c.email} ${c.phone}`, tags: ['all', c.active ? 'active' : 'inactive'], date: c.created_at }))
    : data.projects.map((p: Project) => ({ id: p.id, title: p.name, sub: [data.clients.find((c) => c.id === p.clientId)?.name, bdt(p.value), p.due && `due ${p.due}`], status: p.status, text: `${p.name} ${p.service}`, tags: ['all', p.status], date: p.start }))

  const filters = kind === 'clients' ? ['all', 'active', 'inactive']
    : kind === 'projects' ? ['all', 'planning', 'in-progress', 'review', 'completed', 'on-hold']
    : ['all', 'new', 'contacted', 'follow-up', 'final-follow-up', 'interested', 'proposal-sent', 'converted', 'not-interested', 'starred', 'archived']
  const rows = items.filter((i) => i.tags.includes(filter) && i.text.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => String(a.date).localeCompare(String(b.date)) * (oldest ? 1 : -1))

  return <>
    <PageHeader title={module.title} note={`${rows.length} shown`} actions={kind !== 'inquiries' && <Link className="adm-button" to="new">New {module.one}</Link>} />
    <div className="adm-chips" role="group" aria-label="Filter">{filters.map((f) => <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>{words(f)}<b>{items.filter((i) => i.tags.includes(f)).length}</b></button>)}</div>
    <div className="adm-searchbar">
      <input className="adm-search" type="search" aria-label={`Search ${module.title}`} placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
      <Button className="adm-light" onClick={() => setOldest(!oldest)}>{oldest ? 'Oldest first' : 'Newest first'}</Button>
    </div>
    <Rows key={`${filter}-${search}`} items={rows} empty={items.length ? 'Nothing matches. Try another filter or search.' : `No ${module.title.toLowerCase()} yet.`} />
  </>
}
