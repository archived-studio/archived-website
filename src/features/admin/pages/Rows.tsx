import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, StatusBadge } from '../components/ui'

export interface Item { id: string; title: string; sub: unknown[]; status: string; text: string }
const size = 20

export default function Rows({ items, empty }: { items: Item[]; empty: string }) {
  const [page, setPage] = useState(0)
  const pages = Math.max(1, Math.ceil(items.length / size))
  const current = Math.min(page, pages - 1)
  if (!items.length) return <div className="adm-panel adm-empty">{empty}</div>
  return <>
    <div className="adm-panel adm-list">{items.slice(current * size, (current + 1) * size).map((i) => <Link key={i.id} to={i.id} className="adm-row"><span>{i.title}<small>{i.sub.filter(Boolean).join(' · ')}</small></span><StatusBadge status={i.status} /></Link>)}</div>
    {pages > 1 && <div className="adm-tools">
      <Button disabled={current === 0} onClick={() => setPage(current - 1)}>Previous</Button>
      <span>Page {current + 1} of {pages}</span>
      <Button disabled={current >= pages - 1} onClick={() => setPage(current + 1)}>Next</Button>
    </div>}
  </>
}
