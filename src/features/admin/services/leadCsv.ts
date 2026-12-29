import type { Inquiry } from '../types'

export const csvColumns = ['name', 'company', 'phone', 'email', 'source', 'follow_up_date', 'notes']
const allowed = ['phone', 'whatsapp', 'email', 'social', 'referral']
export interface ImportRow { line: number; name: string; contact: string; problem: string; lead: Inquiry }

/** Reads CSV text, including quoted commas and line breaks. */
export function parseCsv(text: string) {
  const rows: string[][] = [[]]
  let cell = ''
  let quoted = false
  const input = text.replace(/^\uFEFF/, '')
  for (let i = 0; i < input.length; i++) {
    const c = input[i]
    if (quoted) {
      if (c !== '"') cell += c
      else if (input[i + 1] === '"') { cell += '"'; i++ }
      else quoted = false
    } else if (c === '"' && !cell) quoted = true
    else if (c === ',') { rows[rows.length - 1].push(cell); cell = '' }
    else if (c === '\n') { rows[rows.length - 1].push(cell); cell = ''; rows.push([]) }
    else if (c !== '\r') cell += c
  }
  rows[rows.length - 1].push(cell)
  return rows
}

// Compares the last 10 digits, so 01712..., +8801712... and 1712... match.
const phoneKey = (p: string) => p.replace(/\D/g, '').slice(-10)
const validDate = (d: string) => /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(d)) && new Date(d).toISOString().startsWith(d)

/** Checks each row. A row with a problem is not imported. */
export function readLeads(text: string, existing: Inquiry[]): { error: string; rows: ImportRow[] } {
  const [header, ...body] = parseCsv(text)
  const names = header.map((h) => h.trim().toLowerCase())
  if (!names.includes('name') || !(names.includes('phone') || names.includes('email'))) return { error: `The first row must be: ${csvColumns.join(',')}`, rows: [] }
  const phones = new Set(existing.map((l) => phoneKey(l.phone ?? '')).filter(Boolean))
  const emails = new Set(existing.map((l) => (l.email ?? '').toLowerCase()).filter(Boolean))
  const rows: ImportRow[] = []
  body.forEach((cells, index) => {
    if (cells.every((c) => !c.trim())) return
    const get = (key: string) => (cells[names.indexOf(key)] ?? '').trim()
    let phone = get('phone')
    // Excel drops the leading zero from Bangladeshi mobile numbers.
    if (/^1[3-9]\d{8}$/.test(phone)) phone = `0${phone}`
    const [name, company, email, notes, date] = [get('name'), get('company'), get('email'), get('notes'), get('follow_up_date')]
    const source = get('source').toLowerCase() || 'phone'
    const key = phoneKey(phone)
    const problem = name.length < 2 || name.length > 100 ? 'Name must be 2 to 100 characters'
      : !phone && !email ? 'Add a phone number or an email'
      : /e\+/i.test(phone) || (phone && key.length < 6) ? 'Check the phone number'
      : email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Check the email'
      : !allowed.includes(source) ? `Source must be ${allowed.join(', ')}`
      : date && !validDate(date) ? 'Date must be YYYY-MM-DD'
      : company.length > 120 || notes.length > 3000 ? 'Company or notes too long'
      : (key && phones.has(key)) || (email && emails.has(email.toLowerCase())) ? 'Already in your list or repeated in the file'
      : ''
    if (!problem) {
      if (key) phones.add(key)
      if (email) emails.add(email.toLowerCase())
    }
    rows.push({ line: index + 2, name, contact: phone || email, problem, lead: { id: crypto.randomUUID(), name, company, phone, email, source, notes, follow_up_on: date || null, last_contacted: null, message: '', website_type: 'Not sure yet', budget: 'Not discussed', timeline: 'Not discussed', status: 'new', starred: false, clientId: null, created_at: new Date().toISOString() } })
  })
  return { error: rows.length > 500 ? 'Import at most 500 leads at a time.' : '', rows: rows.length > 500 ? [] : rows }
}
