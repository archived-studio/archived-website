import { useSyncExternalStore } from 'react'
import { modules } from '../data/modules'
import type { AdminData, Inquiry } from '../types'
import { getClient } from './auth'
import { saveRecord, today, updateAdminData, type Kind, type Row } from './store'

type Status = 'loading' | 'ready' | 'error'
const failed = 'Not saved. Check your connection and try again.'
const tables = ['inquiries', 'clients', 'projects', 'activity'] as const
let status: Status = 'loading'
let request = 0
const listeners = new Set<() => void>()
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l) } }
const set = (next: Status) => { status = next; listeners.forEach((l) => l()) }
export const useLoadStatus = () => useSyncExternalStore(subscribe, () => status, () => 'loading' as const)

export async function loadAll() {
  const id = ++request
  const db = getClient()
  set('loading')
  if (!db) return set('error')
  const results = await Promise.all(tables.map((t) => db.from(t).select('*').order('created_at', { ascending: false })))
  if (id !== request) return
  if (results.some((r) => r.error)) return set('error')
  updateAdminData((d) => ({ ...d, ...(Object.fromEntries(tables.map((t, i) => [t, results[i].data])) as Partial<AdminData>) }))
  set('ready')
}

export function clearAll() {
  request++
  updateAdminData((d) => ({ ...d, inquiries: [], clients: [], projects: [], activity: [] }))
  set('loading')
}

/** Saves to the database first. Returns an error message, or an empty string. */
export async function persist(kind: Kind, row: Row, changes: Partial<Row>, note: string) {
  const db = getClient()
  if (!db) return failed
  const columns = ['id', 'created_at', ...modules[kind].fields.map((f) => f.key)]
  const values = Object.fromEntries(Object.entries(changes).map(([k, v]) => [k, k === 'follow_up_on' && !v ? null : v]))
  const added = kind === 'inquiries' && note.startsWith('Created')
  const result = added
    ? await db.from(kind).insert({ ...values, id: row.id } as never).select('id').single()
    : kind === 'inquiries'
    ? await db.from(kind).update(values).eq('id', row.id).select('id').single()
    : await db.from(kind).upsert(Object.fromEntries(columns.map((c) => [c, row[c]])) as never).select('id').single()
  if (result.error) return failed
  const item = saveRecord(kind, row, note)
  // History is secondary: the record is already saved.
  const log = await db.from('activity').insert(item)
  if (log.error) console.error('Activity not saved', log.error)
  return ''
}

/** Adds all the leads in one request, so either all are saved or none. */
export async function importLeads(leads: Inquiry[]) {
  const db = getClient()
  if (!db) return failed
  const columns = ['id', 'name', 'company', 'phone', 'email', 'source', 'notes', 'follow_up_on', 'message', 'website_type', 'budget', 'timeline', 'status'] as const
  const result = await db.from('inquiries').insert(leads.map((l) => Object.fromEntries(columns.map((c) => [c, l[c]]))) as never).select('id')
  if (result.error) return `Nothing was imported. ${result.error.message}`
  const items = leads.map((l) => ({ id: crypto.randomUUID(), text: `Imported lead: ${l.name}`, date: today(), ref: l.id }))
  updateAdminData((d) => ({ ...d, inquiries: [...leads, ...d.inquiries], activity: [...items, ...d.activity] }))
  const log = await db.from('activity').insert(items)
  if (log.error) console.error('Activity not saved', log.error)
  return ''
}

/** Each returns an error message, or an empty string on success. */
export async function deleteRecord(kind: Kind, id: string) {
  const result = await getClient()?.from(kind).delete().eq('id', id).select('id').single()
  if (!result || result.error) return 'Not deleted. Try again.'
  updateAdminData((d) => ({ ...d, [kind]: (d[kind] as { id: string }[]).filter((r) => r.id !== id) }))
  return ''
}

export const deleteInquiry = (id: string) => deleteRecord('inquiries', id)

/** Refuses while the client has projects, so sales and cost records are not lost. */
export async function deleteClient(id: string) {
  const db = getClient()
  if (!db) return 'Not deleted. Try again.'
  const projects = await db.from('projects').select('id').eq('clientId', id)
  if (projects.error) return 'Not deleted. Try again.'
  if (projects.data.length) return "Delete this client's projects first."
  // Keep their inquiries and leads, and allow converting them again.
  for (const [isLead, status] of [[false, 'contacted'], [true, 'interested']] as const) {
    const query = db.from('inquiries').update({ clientId: null, status }).eq('clientId', id)
    const result = await (isLead ? query.neq('source', 'website') : query.eq('source', 'website'))
    if (result.error) return 'Not deleted. Try again.'
  }
  updateAdminData((d) => ({ ...d, inquiries: d.inquiries.map((i) => (i.clientId === id ? { ...i, clientId: null, status: i.source === 'website' ? 'contacted' : 'interested' } : i)) }))
  return deleteRecord('clients', id)
}
