import { useState } from 'react'
import { Button } from '../components/ui'
import type { Kind } from '../services/store'
import Rows, { type Item } from './Rows'

/** `values` lists what a row matches for each filter, by filter label. */
export type ListItem = Item & { values: Record<string, string[]>; date: string }
export interface Filter { label: string; options: [string, string][]; initial?: string }

export default function ListView({ items, filters, kind, one, empty }: { items: ListItem[]; filters: Filter[]; kind: Kind; one: string; empty: string }) {
  const start = Object.fromEntries(filters.map((f) => [f.label, f.initial ?? 'all']))
  const [picked, setPicked] = useState<Record<string, string>>(start)
  const [search, setSearch] = useState('')
  const [oldest, setOldest] = useState(false)
  const found = items.filter((i) => i.text.toLowerCase().includes(search.trim().toLowerCase()))
  const matches = (i: ListItem, label: string, value: string) => i.values[label]?.includes(value)
  const rows = found.filter((i) => filters.every((f) => matches(i, f.label, picked[f.label])))
    .sort((a, b) => String(a.date).localeCompare(String(b.date)) * (oldest ? 1 : -1))
  // Each count shows what you get with the other filters as they are.
  const count = (label: string, value: string) => found.filter((i) => matches(i, label, value) && filters.every((f) => f.label === label || matches(i, f.label, picked[f.label]))).length
  const changed = !!search || filters.some((f) => picked[f.label] !== start[f.label])

  return <>
    <div className="adm-searchbar">
      <input className="adm-search" type="search" aria-label="Search" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
      <Button className="adm-light" onClick={() => setOldest(!oldest)}>{oldest ? 'Oldest first' : 'Newest first'}</Button>
    </div>
    <div className="adm-filterbar">
      {filters.map((f) => <label key={f.label} className="adm-filter">{f.label}
        <select className="adm-select" value={picked[f.label]} onChange={(e) => setPicked({ ...picked, [f.label]: e.target.value })}>{f.options.map(([value, text]) => <option key={value} value={value}>{text} ({count(f.label, value)})</option>)}</select>
      </label>)}
      {changed && <Button className="adm-light" onClick={() => { setPicked(start); setSearch('') }}>Clear filters</Button>}
    </div>
    <Rows key={`${JSON.stringify(picked)}-${search}`} items={rows} kind={kind} one={one} empty={items.length ? 'Nothing matches. Try other filters or search.' : empty} />
  </>
}
