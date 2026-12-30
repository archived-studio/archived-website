import { useEffect, useRef, useSyncExternalStore, type CSSProperties } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import {
  Armchair, Coffee, Database, Flame, Flower2, Lamp, Soup, FileText, Mail, Search,
  ShoppingBag, Users, 
} from 'lucide-react'
import type { ServiceKey } from '../../config/demoStatus'
import './ServicePreview.css'

const urls: Record<ServiceKey, string> = {
  web: 'demo / web',
  commerce: 'demo / shop',
  app: 'demo / app',
  automation: 'demo / automation',
}

function subscribeToVisibility(onChange: () => void) {
  document.addEventListener('visibilitychange', onChange)
  return () => document.removeEventListener('visibilitychange', onChange)
}

const step = (index: number) => ({ '--i': index }) as CSSProperties

function WebSketch() {
  const cards = [['Design', 'Clear and modern'], ['Build', 'Fast on any screen'], ['Grow', 'Found on search']]
  return (
    <div className="svc-preview-web">
      <div className="svc-preview-web-nav">
        <strong><i />Your Business</strong>
        <span>Home</span><span>Services</span><span>Contact</span>
        <em>Book a call</em>
      </div>
      <div className="svc-preview-web-window">
        <div className="svc-preview-web-page">
          <div className="svc-preview-web-hero">
            <div>
              <b>Grow your business online.</b>
              <p>A fast website that turns visitors into customers.</p>
              <em>Get started</em><em className="is-ghost">Our work</em>
            </div>
            <div className="svc-preview-web-art"><i /><i /><i /></div>
          </div>
          <div className="svc-preview-web-cards">
            {cards.map(([title, text], i) => (
              <span key={title}><i>{i + 1}</i><b>{title}</b><small>{text}</small></span>
            ))}
          </div>
          <div className="svc-preview-web-band"><b>Ready to start?</b><em>Request a quote</em></div>
          <div className="svc-preview-web-cards">
            {['120+ visits a day', '24 new inquiries', '1.2s load time'].map((stat) => (
              <span key={stat}><b>{stat}</b><small>Sample figure</small></span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

const products = [
  { icon: Flower2, name: 'Product 1', price: '৳1,250' },
  { icon: Coffee, name: 'Product 2', price: '৳1,650' },
  { icon: Armchair, name: 'Product 3', price: '৳1,850' },
  { icon: Flame, name: 'Product 4', price: '৳1,100' },
  { icon: Lamp, name: 'Product 5', price: '৳2,100' },
  { icon: Soup, name: 'Product 6', price: '৳2,200' },
]

function CommerceSketch() {
  return (
    <div className="svc-preview-shop">
      <div className="svc-preview-shop-head">
        <strong>Your Business</strong>
        <span><Search />Search products</span>
        <div className="svc-preview-cart">
          <ShoppingBag />
          <b className="svc-preview-count-one">1</b>
          <b className="svc-preview-count-two">2</b>
        </div>
      </div>
      <div className="svc-preview-shop-grid">
        {products.map(({ icon: Icon, name, price }, i) => (
          <div className={`svc-preview-tile ${i === 1 ? 'is-picked' : ''}`} key={name}>
            <i><Icon strokeWidth={1.3} /></i>
            <span>{name}</span>
            <b>{price}<em>+</em></b>
          </div>
        ))}
      </div>
      <div className="svc-preview-toast">✓ Product 2 added to cart</div>
    </div>
  )
}

const records = [['#1024', 'Client A', 'Approved'], ['#1025', 'Client B', 'Review'], ['#1026', 'Client C', 'New']]

function AppSketch() {
  return (
    <div className="svc-preview-app">
      <div className="svc-preview-app-side">
        <strong><i />Your Business</strong>
        <span className="is-active">Dashboard</span><span>Records</span><span>Reports</span><span>Team</span>
      </div>
      <div className="svc-preview-app-main">
        <div className="svc-preview-app-stats">
          {[['Records', '128'], ['Pending', '12'], ['Approved', '96']].map(([label, value]) => (
            <span key={label}><small>{label}</small><b>{value}</b></span>
          ))}
        </div>
        <div className="svc-preview-app-bars">
          {[45, 70, 55, 90, 65, 80, 60, 95].map((height, i) => (
            <i key={i} style={{ height: `${height}%`, ...step(i) }} />
          ))}
        </div>
        <div className="svc-preview-app-rows">
          {records.map(([id, client, status], row) => (
            <span key={id} style={step(row)}><b>{id}</b>{client}<em>{status}</em></span>
          ))}
        </div>
      </div>
    </div>
  )
}

const nodes = [
  { label: 'Form', icon: FileText, log: 'New inquiry received' },
  { label: 'Data', icon: Database, log: 'Saved to database' },
  { label: 'Email', icon: Mail, log: 'Reply email sent' },
  { label: 'Team', icon: Users, log: 'Team notified' },
]

function AutomationSketch() {
  return (
    <div className="svc-preview-flow">
      <div className="svc-preview-flow-head"><strong>New inquiry workflow</strong><em>Active</em></div>
      <div className="svc-preview-flow-map">
        <div className="svc-preview-flow-line" />
        <div className="svc-preview-flow-track"><i /></div>
        {nodes.map(({ label, icon: Icon }, i) => (
          <div className={`svc-preview-node node-${i}`} key={label}>
            <i />
            <Icon strokeWidth={1.4} />
            <span>{label}</span>
          </div>
        ))}
      </div>
      <ul className="svc-preview-flow-log">
        {nodes.map(({ log }, i) => (
          <li key={log} className={`log-${i}`}><i>✓</i>{log}</li>
        ))}
      </ul>
    </div>
  )
}

const sketches = { web: WebSketch, commerce: CommerceSketch, app: AppSketch, automation: AutomationSketch }

/** Category Cative browser-frame sketch. Loops only while it is on screen. */
function ServicePreview({ kind, fast }: { kind: ServiceKey; fast: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const reducedMotion = useReducedMotion()
  const hidden = useSyncExternalStore(subscribeToVisibility, () => document.hidden, () => false)
  const playing = inView && !hidden && !reducedMotion
  const Sketch = sketches[kind]

  // Changing the playback rate speeds the loop up without restarting it.
  useEffect(() => {
    ref.current?.getAnimations?.({ subtree: true }).forEach((animation) => {
      animation.playbackRate = fast ? 1.8 : 1
    })
  }, [fast, playing])

  return (
    <div
      ref={ref}
      className={`svc-preview ${playing ? 'is-playing' : ''} ${reducedMotion ? 'is-static' : ''}`}
      aria-hidden="true"
    >
      <div className="svc-preview-bar">
        <i /><i /><i />
        <span>{urls[kind]}</span>
      </div>
      <div className="svc-preview-body">
        <Sketch />
      </div>
    </div>
  )
}

export default ServicePreview
