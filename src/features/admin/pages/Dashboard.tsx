import { Link } from 'react-router-dom'
import { PageHeader, Panel, StatusBadge } from '../components/ui'
import { useAdminData } from '../services/store'
import { bdt } from './display'
import { isOpen } from './lead'

export default function Dashboard() {
  const { inquiries, clients, projects, activity } = useAdminData()
  const website = inquiries.filter((i) => !i.source || i.source === 'website')
  const stats = [
    ['Website inquiries', website.length], ['New inquiries', website.filter((i) => i.status === 'new').length], ['Open leads', inquiries.filter(isOpen).length],
    ['Active clients', clients.filter((c) => c.active).length], ['Active projects', projects.filter((p) => ['planning', 'in-progress', 'review'].includes(p.status)).length],
    ['Completed projects', projects.filter((p) => p.status === 'completed').length],
  ]
  const cost = (p: (typeof projects)[number]) => Number(p.cost_domain || 0) + Number(p.cost_hosting || 0) + Number(p.cost_database || 0) + Number(p.cost_other || 0)
  const spent = projects.reduce((sum, p) => sum + cost(p), 0)
  const sales = projects.reduce((sum, p) => sum + Number(p.value || 0), 0)
  const due = inquiries.filter((i) => i.follow_up_on && i.follow_up_on <= new Date().toLocaleDateString('en-CA') && !['converted', 'not-interested', 'archived'].includes(i.status))
  return (
    <>
      <PageHeader title="Dashboard" note="Your live business overview." actions={<><Link className="adm-button is-secondary" to="/admin/clients/new">New client</Link><Link className="adm-button" to="/admin/projects/new">New project</Link></>} />
      <Panel title="Follow-ups due">{!due.length && <p className="adm-muted">Nothing due today.</p>}{due.map((i) => <Link key={i.id} className="adm-row" to={`/admin/${i.source === 'website' ? 'inquiries' : 'leads'}/${i.id}`}><span>{i.name}<small>{i.source} · {i.status.replaceAll('-', ' ')}</small></span><strong>{i.follow_up_on}</strong></Link>)}</Panel>
      <dl className="adm-stats adm-money">{[['Total sales', bdt(sales)], ['Total costs', bdt(spent)], ['Profit', bdt(sales - spent)]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <dl className="adm-stats">{stats.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <div className="adm-grid">
        <Panel title="Recent inquiries">{!website.length && <p className="adm-muted">No inquiries yet.</p>}{[...website].sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 5).map((i) => <Link key={i.id} className="adm-row" to={`/admin/inquiries/${i.id}`}><span>{i.name}<small>{i.website_type}</small></span><StatusBadge status={i.status} /></Link>)}</Panel>
        <Panel title="Active projects">{!projects.some((p) => ['planning', 'in-progress', 'review'].includes(p.status)) && <p className="adm-muted">No active projects.</p>}{projects.filter((p) => ['planning', 'in-progress', 'review'].includes(p.status)).slice(0, 5).map((p) => <Link key={p.id} className="adm-row" to={`/admin/projects/${p.id}`}><span>{p.name}<small>Due {p.due} · {p.progress}%</small></span><strong>{bdt(p.value)}</strong></Link>)}</Panel>
        <div className="adm-wide"><Panel title="Recent activity">{!activity.length && <p className="adm-muted">No activity yet.</p>}{activity.slice(0, 5).map((a) => <p key={a.id} className="adm-row"><span>{a.text}</span><small>{a.date}</small></p>)}</Panel></div>
      </div>
    </>
  )
}
