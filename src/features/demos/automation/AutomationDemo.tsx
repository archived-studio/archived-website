import DemoToast from '../shared/DemoToast'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowRight, Check, Circle, Clock3, PlugZap, Workflow } from 'lucide-react'
import { seedRuns, workflows, type WorkflowRun } from './data'
import DemoEndCTA from '../shared/DemoEndCTA'
import DemoMenuButton from '../shared/DemoMenuButton'
import './automation.css'

type FlowState = { version: 2; enabled: Record<string, boolean>; runs: WorkflowRun[] }
const KEY = 'archived-demo-automation'
function readFlow(): FlowState {
  try { const value = JSON.parse(sessionStorage.getItem(KEY) ?? 'null') as Partial<FlowState> | null; if (value?.version === 2 && Array.isArray(value.runs)) return { version: 2, enabled: value.enabled ?? { inquiry: true, order: true, report: false }, runs: value.runs } } catch { /* Seed data is the fallback. */ }
  return { version: 2, enabled: { inquiry: true, order: true, report: false }, runs: seedRuns }
}
function AutomationDemo() {
  const location = useLocation()
  const [menuOpenedAt, setMenuOpenedAt] = useState<string | null>(null)
  const menuOpen = menuOpenedAt === location.key
  const [state, setState] = useState<FlowState>(readFlow)
  const [failure, setFailure] = useState(false); const [running, setRunning] = useState(false); const [step, setStep] = useState(-1); const [notice, setNotice] = useState('')
  const [form, setForm] = useState({ name: 'Client A', email: 'client@example.com', message: 'I would like to learn more about your services.' })
  const [tasks, setTasks] = useState(12); const [minutes, setMinutes] = useState(15)
  const runToken = useRef(0)
  const path = location.pathname
  const flow = workflows.find((item) => item.id === new URLSearchParams(location.search).get('id')) ?? workflows[0]
  useEffect(() => { try { sessionStorage.setItem(KEY, JSON.stringify(state)) } catch { setNotice('Session storage is unavailable.') } }, [state])
  useEffect(() => { runToken.current += 1; setRunning(false); setStep(-1) }, [path, flow.id])
  useEffect(() => () => { runToken.current += 1 }, [])
  useEffect(() => { if (!notice) return; const timer = window.setTimeout(() => setNotice(''), 2800); return () => window.clearTimeout(timer) }, [notice])
  const run = async () => {
    if (!state.enabled[flow.id] || running) return
    const activeRun = runToken.current + 1
    runToken.current = activeRun
    setRunning(true); setStep(-1)
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const actions = flow.actions
    for (let index = 0; index < actions.length; index += 1) {
      if (failure && index === 1) {
        setStep(index); if (!prefersReduced) await new Promise((resolve) => window.setTimeout(resolve, 700))
        setNotice(`${flow.actions[1]} failed. Retrying twice…`)
        if (!prefersReduced) await new Promise((resolve) => window.setTimeout(resolve, 1000))
        if (runToken.current !== activeRun) return
        setNotice('Retry 1/2 — attempting the step again.')
        if (!prefersReduced) await new Promise((resolve) => window.setTimeout(resolve, 1000))
        if (runToken.current !== activeRun) return
        setNotice('Retry 2/2 — final attempt.')
        if (!prefersReduced) await new Promise((resolve) => window.setTimeout(resolve, 1000))
        if (runToken.current !== activeRun) return
        break
      }
      setStep(index)
      if (!prefersReduced) await new Promise((resolve) => window.setTimeout(resolve, 700))
      if (runToken.current !== activeRun) return
    }
    const failed = failure
    setState((current) => ({ ...current, runs: [{ id: Math.max(0, ...current.runs.map((item) => item.id)) + 1, workflow: flow.name, status: failed ? 'Failed' : 'Success', duration: failed ? '3.4s' : '2.8s', date: new Date().toISOString().replace('T', ' ').slice(0, 16) }, ...current.runs] }))
    setRunning(false); setNotice(failed ? 'Run failed after two retries. Team alert created.' : 'Automation completed successfully.')
  }
  const nav = <nav id="flow-nav" className={`flow-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Flow"><NavLink to="/demo/automation" end>Workflows</NavLink><NavLink to="/demo/automation/run">Run</NavLink><NavLink to="/demo/automation/connections">Connections</NavLink><NavLink to="/demo/automation/activity">Activity</NavLink></nav>
  const savedHoursMonth = tasks * minutes * 52 / 12 / 60
  return <main className="flow-demo"><header className="flow-header demo-site-header"><Link to="/demo/automation" className="flow-brand"><span><Workflow size={17} /></span>Flow</Link>{nav}<DemoMenuButton open={menuOpen} controls="flow-nav" onClick={() => setMenuOpenedAt(menuOpen ? null : location.key)} /></header><DemoToast message={notice} />
    {path.endsWith('/run') ? <section className="flow-page"><span className="flow-eyebrow">AUTOMATION / RUN</span><h1>See a workflow<br /><em>in motion.</em></h1><p className="flow-intro">Start a sample run and watch each connected step complete.</p><div className="flow-run-layout"><form className="flow-form" onSubmit={(event) => { event.preventDefault(); void run() }}><h2>Sample trigger</h2><label>Name<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required /></label><label>Email<input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required /></label><label>Message<textarea value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} required /></label><label className="flow-check"><input type="checkbox" checked={failure} onChange={(event) => setFailure(event.target.checked)} />Simulate failure</label>{!state.enabled[flow.id] && <small>Turn this workflow on to run it.</small>}<button className="flow-primary" disabled={running || !state.enabled[flow.id]}> {running ? 'Running…' : 'Run automation'} <ArrowRight size={15} /></button><small>Demo only — nothing was sent.</small></form><section className="flow-run-view" data-feature="flow-runner"><h2>Workflow execution</h2><div className="flow-trigger">{flow.name} <small>Trigger</small></div><div className="flow-steps">{flow.actions.map((action, index) => <div key={action} className={`flow-step ${step >= index ? 'is-active' : ''} ${failure && index === 1 && step >= index ? 'is-failed' : ''}`}><span>{failure && index === 1 && step >= index ? '!' : step > index || (step === index && !running) ? <Check size={15} /> : <Circle size={13} />}</span><div><b>{action}</b><small>{failure && index === 1 && step >= index ? 'Failed · Retry 1/2 · Retry 2/2' : step >= index ? 'Completed' : 'Waiting'}</small></div></div>)}</div><div className={`flow-output ${step >= 0 && failure ? 'is-warning' : ''}`} data-feature="flow-failure">{step < 0 ? 'Run the workflow to inspect its sample output, retry behavior and team notification.' : failure ? `Team alerted: "${flow.actions[1]}" failed after 2 retries.` : 'All steps completed with sample data.'}</div>{!running && step === flow.actions.length - 1 && !failure && <div className="flow-result"><small>Message preview</small><b>To: {form.email}</b><p>Hi {form.name}, thank you for contacting Your Business. We received: “{form.message}”</p><small>Demo only — nothing was sent.</small></div>}</section></div></section>
    : path.endsWith('/connections') ? <section className="flow-page"><span className="flow-eyebrow">AUTOMATION / CONNECTIONS</span><h1>Connected tools.<br /><em>One workflow.</em></h1><p className="flow-intro">A single place to manage the services your workflows depend on.</p><div className="flow-connection-grid" data-feature="flow-connections">{['Payments','Email','CRM','Spreadsheet','Team chat','Storage','Webhooks'].map((name, index) => <article key={name}><span className="flow-connection-icon"><PlugZap size={19} /></span><div><b>{name}</b><small>{index < 3 ? 'Connected' : 'Available'}</small></div>{index < 3 ? <span className="flow-connected">Connected</span> : <button onClick={() => setNotice('Demo only — no connection was made.')}>Connect</button>}</article>)}</div></section>
    : path.endsWith('/activity') ? <section className="flow-page"><span className="flow-eyebrow">AUTOMATION / ACTIVITY</span><h1>Every run,<br /><em>accounted for.</em></h1><p className="flow-intro">Review successful and failed workflow executions.</p><div className="flow-activity" data-feature="flow-activity">{state.runs.map((item) => <article key={item.id}><span className={`flow-run-status ${item.status.toLowerCase()}`}>{item.status === 'Success' ? <Check size={15} /> : '!'}</span><div><b>{item.workflow}</b><small>{item.date}</small></div><span>{item.duration}</span><strong className={item.status === 'Failed' ? 'is-failed' : ''}>{item.status}</strong></article>)}</div><DemoEndCTA service="automation" /></section>
    : <section className="flow-page is-first"><span className="flow-eyebrow">AUTOMATION / WORKFLOWS</span><h1>Less repetition.<br /><em>More momentum.</em></h1><p className="flow-intro">Connect the events in your business to the actions that keep work moving.</p><div className="flow-workflow-grid" data-feature="flow-library">{workflows.map((workflow) => <article key={workflow.id}><div className="flow-workflow-top"><span><Workflow size={18} /></span><label className="flow-toggle"><input type="checkbox" aria-label={`Enable ${workflow.name} workflow`} checked={state.enabled[workflow.id] ?? false} onChange={(event) => setState((current) => ({ ...current, enabled: { ...current.enabled, [workflow.id]: event.target.checked } }))} /><i /></label></div><h2>{workflow.name}</h2><p>{workflow.description}</p><div className="flow-trigger-label">TRIGGER / {workflow.trigger}</div><div className="flow-card-footer"><span><Clock3 size={14} />Last run: {state.runs.find((item) => item.workflow === workflow.name)?.date ?? 'Not run yet'}</span><Link to={`/demo/automation/run?id=${workflow.id}`}>Open workflow <ArrowRight size={14} /></Link></div></article>)}</div><section className="flow-calculator"><div><span className="flow-eyebrow">TIME SAVED / ESTIMATE</span><h2>What could automation give back?</h2><p>Estimate the time spent on a repetitive task.</p></div><label>Tasks per week<input type="number" min="0" value={tasks} onChange={(event) => setTasks(Math.max(0, Number(event.target.value)))} /></label><label>Minutes per task<input type="number" min="0" value={minutes} onChange={(event) => setMinutes(Math.max(0, Number(event.target.value)))} /></label><div className="flow-saved"><strong>{savedHoursMonth.toFixed(1)}h</strong><span>estimated hours saved per month</span><small>{(savedHoursMonth * 12).toFixed(1)} hours per year</small></div></section><DemoEndCTA service="automation" /></section>}
    <footer className="flow-footer"><span>FLOW / SAMPLE AUTOMATION EXPERIENCE</span><span>BUILT AROUND YOUR PROCESS</span></footer>
  </main>
}
export default AutomationDemo
