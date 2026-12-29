import { useState } from 'react'
import { Link } from 'react-router-dom'
import { DeleteButton, Toast } from '../components/record'
import { Button, StatusBadge } from '../components/ui'
import { deleteClient, deleteRecord } from '../services/db'
import type { Kind } from '../services/store'

export interface Item { id: string; title: string; sub: unknown[]; status: string; text: string }
const size = 20

export default function Rows({ items, empty, kind, one }: { items: Item[]; empty: string; kind: Kind; one: string }) {
  const [page, setPage] = useState(0)
  const [picked, setPicked] = useState<string[]>([])
  const [selecting, setSelecting] = useState(false)
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const pages = Math.max(1, Math.ceil(items.length / size))
  const current = Math.min(page, pages - 1)
  const selected = items.filter((i) => picked.includes(i.id))
  const many = `${one === 'inquiry' ? 'inquiries' : `${one}s`}`
  const note = kind === 'clients' ? 'Clients with projects are not deleted.' : ''

  // One at a time, so the client safeguards apply to each.
  const remove = async (ids: string[]) => {
    setBusy(true)
    let failed = 0
    let reason = ''
    for (const id of ids) {
      const error = await (kind === 'clients' ? deleteClient(id) : deleteRecord(kind, id))
      if (error) { failed++; reason = error }
    }
    setBusy(false)
    setPicked([])
    setMessage(failed ? `Deleted ${ids.length - failed}, not deleted ${failed}. ${reason}` : `Deleted ${ids.length}`)
  }

  const toast = <Toast message={message} clear={() => setMessage('')} />
  if (!items.length) return <><div className="adm-panel adm-empty">{empty}</div>{toast}</>
  return <>
    <div className="adm-panel adm-list">
      <div className="adm-row adm-bulk">
        {!selecting ? <><span className="adm-muted">{items.length} shown</span><Button className="adm-light" onClick={() => setSelecting(true)}>Select</Button></> : <>
          <label><input type="checkbox" disabled={busy} checked={selected.length === items.length} onChange={(e) => setPicked(e.target.checked ? items.map((i) => i.id) : [])} /> {selected.length ? `${selected.length} selected` : `Select all ${items.length}`}</label>
          <div className="adm-actions">
            {!!selected.length && <DeleteButton what={selected.length === 1 ? one : many} title={`Delete ${selected.length} ${selected.length === 1 ? one : many}?`} label="Delete selected" note={note} busy={busy} onConfirm={() => void remove(selected.map((i) => i.id))} />}
            <Button className="adm-light" disabled={busy} onClick={() => { setSelecting(false); setPicked([]) }}>Cancel</Button>
          </div>
        </>}
      </div>
      {items.slice(current * size, (current + 1) * size).map((i) => <div key={i.id} className="adm-row">
        {selecting && <input type="checkbox" aria-label={`Select ${i.title}`} disabled={busy} checked={picked.includes(i.id)} onChange={(e) => setPicked(e.target.checked ? [...picked, i.id] : picked.filter((p) => p !== i.id))} />}
        <Link to={i.id} className="adm-item"><span>{i.title}<small>{i.sub.filter(Boolean).join(' · ')}</small></span><StatusBadge status={i.status} /></Link>
        {!selecting && <div className="adm-actions"><DeleteButton what={one} note={note} busy={busy} onConfirm={() => void remove([i.id])} /></div>}
      </div>)}
    </div>
    {pages > 1 && <div className="adm-tools">
      <Button disabled={current === 0} onClick={() => setPage(current - 1)}>Previous</Button>
      <span>Page {current + 1} of {pages}</span>
      <Button disabled={current >= pages - 1} onClick={() => setPage(current + 1)}>Next</Button>
    </div>}
    {toast}
  </>
}
