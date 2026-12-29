import { useState, type ChangeEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, PageHeader } from '../components/ui'
import { importLeads } from '../services/db'
import { csvColumns, readLeads, type ImportRow } from '../services/leadCsv'
import { useAdminData } from '../services/store'

export default function ImportLeads() {
  const { inquiries } = useAdminData()
  const navigate = useNavigate()
  const [rows, setRows] = useState<ImportRow[]>([])
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const ready = rows.filter((r) => !r.problem)

  const choose = async (e: ChangeEvent<HTMLInputElement>) => {
    const input = e.target
    const file = input.files?.[0]
    if (!file) return
    const result = readLeads(await file.text(), inquiries)
    setRows(result.rows)
    setMessage(result.error || (result.rows.length ? '' : 'No leads found in this file.'))
    input.value = '' // Allows choosing the corrected file again.
  }
  const run = async () => {
    setBusy(true)
    const error = await importLeads(ready.map((r) => r.lead))
    setBusy(false)
    if (error) return setMessage(error)
    navigate('/admin/leads', { replace: true })
  }

  return <>
    <Link to="/admin/leads">← Leads</Link>
    <PageHeader title="Import leads" note="Save your Excel sheet as CSV UTF-8, then choose it here." />
    <div className="adm-panel adm-form">
      <label className="adm-field adm-full">CSV file<input type="file" accept=".csv" disabled={busy} onChange={(e) => void choose(e)} /></label>
      <p className="adm-muted adm-full">First row: {csvColumns.join(', ')}</p>
      <p role="alert" className="adm-full">{message}</p>
    </div>
    {!!rows.length && <div className="adm-panel">
      <p>{ready.length} ready to import, {rows.length - ready.length} skipped.</p>
      {rows.map((r) => <p key={r.line} className="adm-row"><span>{r.name || 'No name'}<small>Row {r.line}{r.contact && ` · ${r.contact}`}</small></span><small>{r.problem || 'Ready'}</small></p>)}
      <div className="adm-tools"><Button disabled={busy || !ready.length} onClick={() => void run()}>Import {ready.length} {ready.length === 1 ? 'lead' : 'leads'}</Button></div>
    </div>}
  </>
}
