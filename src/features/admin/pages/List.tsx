import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, EmptyState, PageHeader, StatusBadge } from '../components/ui'
import { modules } from '../data/modules'
import { useAdminData, type Kind, type Row } from '../services/store'
import { display } from './display'

const size = 5

export default function List({ kind }: { kind: Kind }) {
  const module = modules[kind]
  const data = useAdminData()
  const [query, setQuery] = useState('')
  const [picked, setPicked] = useState<Record<string, string>>({})
  const [oldest, setOldest] = useState(false)
  const [page, setPage] = useState(0)
  const all = (kind === 'inquiries' ? data.inquiries.filter((i) => !i.source || i.source === 'website') : data[kind]) as unknown as Row[]
  const label = (key: string) => module.fields.find((f) => f.key === key)?.label ?? key
  const rows = all
    .filter((r) => module.search.some((k) => String(r[k] ?? '').toLowerCase().includes(query.trim().toLowerCase())))
    .filter((r) => module.filters.every((k) => !picked[k] || String(r[k]) === picked[k]))
  if (module.date) rows.sort((a, b) => String(a[module.date!]).localeCompare(String(b[module.date!])) * (oldest ? 1 : -1))
  const pages = Math.max(1, Math.ceil(rows.length / size))
  const current = Math.min(page, pages - 1)
  const clear = () => { setQuery(''); setPicked({}); setPage(0) }

  return (
    <>
      <PageHeader title={module.title} note={`${rows.length} result${rows.length === 1 ? '' : 's'}`} actions={kind !== 'inquiries' && <Link className="adm-button" to="new">New {module.one}</Link>} />
      <div className="adm-tools adm-filters">
        <input aria-label={`Search ${module.title}`} type="search" placeholder="Search" value={query} onChange={(e) => { setQuery(e.target.value); setPage(0) }} />
        {module.filters.map((key) => (
          <select key={key} aria-label={`Filter by ${label(key)}`} value={picked[key] ?? ''} onChange={(e) => { setPicked({ ...picked, [key]: e.target.value }); setPage(0) }}>
            <option value="">{label(key)}: all</option>
            {[...new Set([...(module.fields.find((f) => f.key === key)?.options ?? []), ...all.map((r) => String(r[key]))])].map((v) => <option key={v} value={v}>{display(key, v, data)}</option>)}
          </select>
        ))}
        {module.date && <Button onClick={() => setOldest(!oldest)}>{oldest ? 'Oldest first' : 'Newest first'}</Button>}
        <Button onClick={clear}>Clear filters</Button>
      </div>
      {rows.length === 0 ? <EmptyState>Nothing matches. Clear the filters or add a record.</EmptyState> : (
        <table className="adm-table">
          <thead><tr>{module.columns.map((c) => <th key={c}>{label(c)}</th>)}<th>Action</th></tr></thead>
          <tbody>{rows.slice(current * size, (current + 1) * size).map((row) => (
            <tr key={row.id}>{module.columns.map((c, i) => (
              <td key={c} data-label={label(c)}>{i === 0 ? <Link to={row.id}>{String(row[c])}</Link> : c === 'status' ? <StatusBadge status={String(row[c])} /> : display(c, row[c], data)}</td>
            ))}<td><Link to={row.id}>View details</Link></td></tr>
          ))}</tbody>
        </table>
      )}
      <div className="adm-tools">
        <Button disabled={current === 0} onClick={() => setPage(current - 1)}>Previous</Button>
        <span>Page {current + 1} of {pages}</span>
        <Button disabled={current >= pages - 1} onClick={() => setPage(current + 1)}>Next</Button>
      </div>
    </>
  )
}
