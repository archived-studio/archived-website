import { Link } from 'react-router-dom'
import { PageHeader } from '../components/ui'
import { modules, services } from '../data/modules'
import { useAdminData, type Kind } from '../services/store'
import type { Client, Inquiry, Project } from '../types'
import { bdt } from './display'
import { choices, followUp, followUpValues } from './filters'
import { stages } from './lead'
import ListView, { type Filter, type ListItem } from './ListView'

export default function List({ kind }: { kind: Kind }) {
  const module = modules[kind]
  const data = useAdminData()
  let items: ListItem[]
  let filters: Filter[]

  if (kind === 'inquiries') {
    const inquiries = data.inquiries.filter((i: Inquiry) => !i.source || i.source === 'website')
    items = inquiries.map((i) => {
      const status = i.clientId && i.status !== 'archived' ? 'converted' : i.status
      return { id: i.id, title: `${i.starred ? '★ ' : ''}${i.name}`, sub: [i.company, i.website_type, i.created_at.slice(0, 10)], status, text: `${i.name} ${i.company} ${i.email} ${i.phone}`, date: i.created_at,
        values: { Status: [status, ...(status !== 'archived' ? ['all'] : [])], Service: ['all', i.website_type], Budget: ['all', i.budget], 'Follow-up': followUpValues(i.follow_up_on), Starred: ['all', i.starred ? 'starred' : 'not-starred'] } }
    })
    filters = [choices('Status', [...stages, 'converted', 'not-interested', 'archived']), choices('Service', services), choices('Budget', inquiries.map((i) => i.budget)), followUp, choices('Starred', ['starred', 'not-starred'])]
  } else if (kind === 'clients') {
    items = data.clients.map((c: Client) => {
      const own = data.projects.filter((p) => p.clientId === c.id)
      const status = c.active ? 'active' : 'inactive'
      const open = own.some((p) => p.status !== 'completed')
      return { id: c.id, title: c.name, sub: [c.company, c.phone || c.email], status, text: `${c.name} ${c.company} ${c.email} ${c.phone}`, date: c.created_at,
        values: { Status: ['all', status], Projects: ['all', !own.length ? 'no-projects' : open ? 'ongoing' : 'all-completed'], Category: ['all', ...own.map((p) => p.service)] } }
    })
    filters = [choices('Status', ['active', 'inactive']), choices('Projects', ['ongoing', 'all-completed', 'no-projects']), choices('Category', services)]
  } else {
    const nameOf = (id: string) => data.clients.find((c) => c.id === id)?.name ?? ''
    items = data.projects.map((p: Project) => ({ id: p.id, title: p.name, sub: [nameOf(p.clientId), p.service, bdt(p.value), p.due && `due ${p.due}`], status: p.status, text: `${p.name} ${p.service} ${nameOf(p.clientId)}`, date: p.start,
      values: { Category: ['all', p.service], Status: ['all', p.status], Client: ['all', p.clientId] } }))
    filters = [choices('Category', services), choices('Status', ['planning', 'in-progress', 'review', 'completed', 'on-hold']),
      { label: 'Client', options: [['all', 'All'], ...data.clients.map((c): [string, string] => [c.id, c.name])] }]
  }

  return <>
    <PageHeader title={module.title} note={`${items.length} in total`} actions={kind !== 'inquiries' && <Link className="adm-button" to="new">New {module.one}</Link>} />
    <ListView key={kind} items={items} filters={filters} kind={kind} one={module.one} empty={`No ${module.title.toLowerCase()} yet.`} />
  </>
}
