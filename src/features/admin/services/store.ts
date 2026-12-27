import { useSyncExternalStore } from 'react'
import { mockData } from '../data/mock'
import type { AdminData } from '../types'

// On-screen copy of the database records.
let data = mockData
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l) } }
export const useAdminData = () => useSyncExternalStore(subscribe, () => data, () => data)
export const updateAdminData = (change: (current: AdminData) => AdminData) => { data = change(data); emit() }
export type Kind = 'inquiries' | 'clients' | 'projects' 
export type Row = Record<string, string | number | boolean | null | undefined> & { id: string }
export const today = () => new Date().toISOString().slice(0, 10)

/** Updates the on-screen copy and returns the activity entry. */
export function saveRecord(kind: Kind, row: Row, note: string) {
  const item = { id: crypto.randomUUID(), text: `${note}: ${row.name}`, date: today(), ref: row.id }
  updateAdminData((d) => {
    const list = d[kind] as unknown as Row[]
    const next = list.some((r) => r.id === row.id) ? list.map((r) => (r.id === row.id ? row : r)) : [row, ...list]
    return { ...d, [kind]: next, activity: [item, ...d.activity] }
  })
  return item
}
