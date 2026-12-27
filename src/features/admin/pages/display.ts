import type { AdminData } from '../types'

export const bdt = (n: unknown) => `BDT ${Number(n || 0).toLocaleString('en-IN')}`

export function display(key: string, value: unknown, data: AdminData) {
  if (key === 'status') { const s = String(value).replace('-', ' '); return s[0].toUpperCase() + s.slice(1) }
  if (key === 'created_at') return String(value).slice(0, 10)
  if (key === 'starred') return String(value) === 'true' ? 'Saved' : 'Not saved'
  if (key === 'clientId') return data.clients.find((c) => c.id === value)?.name ?? 'Unknown client'
  if (key === 'active') return String(value) === 'true' ? 'Active' : 'Inactive'
  if (key === 'value') return bdt(value)
  if (key === 'progress') return `${value}%`
  return String(value ?? '') || 'None'
}
