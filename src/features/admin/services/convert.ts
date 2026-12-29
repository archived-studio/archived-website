import type { Client, Inquiry } from '../types'
import { persist } from './db'
import type { Row } from './store'

const phoneKey = (p: unknown) => String(p ?? '').replace(/\D/g, '').slice(-10)

/** Matches by email or phone, so one person does not become two clients. */
export function findClient(clients: Client[], person: { email?: string; phone?: string }) {
  const email = (person.email ?? '').toLowerCase()
  const phone = phoneKey(person.phone)
  return clients.find((c) => (email && c.email?.toLowerCase() === email) || (phone.length === 10 && phoneKey(c.phone) === phone))
}

export async function convertToClient(record: Inquiry, clients: Client[]) {
  let clientId = findClient(clients, record)?.id
  if (!clientId) {
    clientId = crypto.randomUUID()
    const client = { id: clientId, name: record.name, company: record.company ?? '', email: (record.email ?? '').toLowerCase(), phone: record.phone ?? '', active: true, notes: record.notes ?? '', created_at: new Date().toISOString() }
    const error = await persist('clients', client, client, 'Created client')
    if (error) return { error, clientId: '' }
  }
  const changes = { status: 'converted' as const, clientId }
  const error = await persist('inquiries', { ...record, ...changes } as unknown as Row, changes, 'Converted to client')
  return { error, clientId }
}
