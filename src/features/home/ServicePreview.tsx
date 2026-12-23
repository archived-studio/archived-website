import { useEffect, useRef, useSyncExternalStore, type CSSProperties } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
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
  return (
    <div className="svc-preview-web">
      <div className="svc-preview-web-nav"><i /><span /><span /><span /></div>
      <div className="svc-preview-web-window">
        <div className="svc-preview-web-page">
          <div className="svc-preview-web-hero"><b /><b /><em /></div>
          <div className="svc-preview-web-cards"><span /><span /><span /></div>
          <div className="svc-preview-web-band" />
          <div className="svc-preview-web-cards"><span /><span /><span /></div>
        </div>
      </div>
    </div>
  )
}

function CommerceSketch() {
  return (
    <div className="svc-preview-shop">
      <div className="svc-preview-shop-head">
        <span />
        <div className="svc-preview-cart">
          <i />
          <b className="svc-preview-count-one">1</b>
          <b className="svc-preview-count-two">2</b>
        </div>
      </div>
      <div className="svc-preview-shop-grid">
        {[0, 1, 2, 3, 4, 5].map((tile) => (
          <div className={`svc-preview-tile ${tile === 1 ? 'is-picked' : ''}`} key={tile}><i /><span /></div>
        ))}
      </div>
    </div>
  )
}

function AppSketch() {
  return (
    <div className="svc-preview-app">
      <div className="svc-preview-app-side"><i /><span /><span /><span /></div>
      <div className="svc-preview-app-main">
        <div className="svc-preview-app-stats"><span /><span /><span /></div>
        <div className="svc-preview-app-bars">
          {[45, 70, 55, 90, 65, 80].map((height, i) => (
            <i key={i} style={{ height: `${height}%`, ...step(i) }} />
          ))}
        </div>
        <div className="svc-preview-app-rows">
          {[0, 1, 2].map((row) => <span key={row} style={step(row)} />)}
        </div>
      </div>
    </div>
  )
}

function AutomationSketch() {
  return (
    <div className="svc-preview-flow">
      <div className="svc-preview-flow-line" />
      <div className="svc-preview-flow-track"><i /></div>
      {['Form', 'Data', 'Email', 'Team'].map((label, i) => (
        <div className={`svc-preview-node node-${i}`} key={label} style={step(i)}>
          <i />
          <span>{label}</span>
        </div>
      ))}
    </div>
  )
}

const sketches = { web: WebSketch, commerce: CommerceSketch, app: AppSketch, automation: AutomationSketch }

/** Decorative browser-frame sketch. Loops only while it is on screen. */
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
