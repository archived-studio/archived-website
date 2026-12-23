import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLocation } from 'react-router-dom'
import { useDemoDevice } from './device'
import { useFeatureGuide } from './guide'
import Sheet from './Sheet'

type PositionedFeature = { id: string; index: number; top: number; left: number; title: string; text: string }

function FeatureHotspots() {
  const { guideRoot, viewportDevice } = useDemoDevice()
  const { features, showFeatures, hintVisible, dismissHint, setPanelOpen, selectedFeatureId, setSelectedFeatureId } = useFeatureGuide()
  const location = useLocation()
  const [positions, setPositions] = useState<PositionedFeature[]>([])
  const [active, setActive] = useState<PositionedFeature | null>(null)
  const [sheetVisible, setSheetVisible] = useState(false)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const closeActive = useCallback(() => {
    setActive(null)
    window.requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }))
  }, [])
  const isPhone = viewportDevice === 'phone'

  useEffect(() => {
    if (!guideRoot) return
    const update = () => setSheetVisible(Boolean(guideRoot.querySelector('.demo-backdrop')))
    const observer = new MutationObserver(update)
    observer.observe(guideRoot, { childList: true, subtree: true })
    update()
    return () => observer.disconnect()
  }, [guideRoot])

  const updatePositions = useCallback(() => {
    if (!showFeatures || !features.length) { setPositions([]); return }
    const main = document.querySelector<HTMLElement>('.demo-root main')
    if (!main) { setPositions([]); return }
    const viewportHeight = window.innerHeight
    const viewportWidth = window.innerWidth
    const next: PositionedFeature[] = []
    features.forEach((feature, index) => {
      const element = document.querySelector<HTMLElement>(`.demo-root [data-feature="${CSS.escape(feature.id)}"]`)
      if (!element || window.getComputedStyle(element).visibility === 'hidden') return
      const rect = element.getBoundingClientRect()
      if (rect.bottom < 0 || rect.top > viewportHeight || rect.right < 0 || rect.left > viewportWidth) return
      let left = Math.min(viewportWidth - 30, Math.max(8, rect.right - 22))
      let top = Math.min(viewportHeight - 44, Math.max(4, rect.top - 11))
      const previous = next[next.length - 1]
      if (previous && Math.abs(previous.top - top) < 28) top = Math.min(viewportHeight - 44, previous.top + 24)
      next.push({ ...feature, index, top, left })
    })
    setPositions(next)
  }, [features, showFeatures])

  useEffect(() => {
    if (!showFeatures) { setPositions([]); setActive(null); return }
    let frame = 0
    const schedule = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(updatePositions)
    }
    schedule()
    window.addEventListener('scroll', schedule, true)
    window.addEventListener('resize', schedule)
    const frameElement = document.querySelector('.demo-frame')
    const main = document.querySelector('.demo-root main')
    const resizeObserver = new ResizeObserver(schedule)
    if (frameElement) resizeObserver.observe(frameElement)
    if (main) {
      const mutationObserver = new MutationObserver(schedule)
      mutationObserver.observe(main, { childList: true, subtree: true, attributes: true })
      document.fonts?.ready.then(schedule)
      return () => {
        window.cancelAnimationFrame(frame)
        window.removeEventListener('scroll', schedule, true)
        window.removeEventListener('resize', schedule)
        resizeObserver.disconnect()
        mutationObserver.disconnect()
      }
    }
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule, true)
      window.removeEventListener('resize', schedule)
      resizeObserver.disconnect()
    }
  }, [showFeatures, updatePositions, location.pathname])

  useEffect(() => {
    if (!hintVisible) return
    const dismiss = () => dismissHint()
    document.addEventListener('pointerdown', dismiss, { once: true, capture: true })
    document.addEventListener('keydown', dismiss, { once: true, capture: true })
    return () => {
      document.removeEventListener('pointerdown', dismiss, true)
      document.removeEventListener('keydown', dismiss, true)
    }
  }, [hintVisible, dismissHint])

  useEffect(() => {
    if (!active || isPhone) return
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') closeActive() }
    const outside = (event: PointerEvent) => {
      if (!(event.target as HTMLElement).closest('.demo-feature-popover, .demo-hotspot')) closeActive()
    }
    document.addEventListener('keydown', close)
    document.addEventListener('pointerdown', outside)
    return () => {
      document.removeEventListener('keydown', close)
      document.removeEventListener('pointerdown', outside)
    }
  }, [active, isPhone, closeActive])

  const activeIndex = active?.index ?? -1
  const step = (direction: -1 | 1) => {
    if (!active) return
    const next = features[activeIndex + direction]
    if (!next) return
    const nextFeature = { ...next, index: activeIndex + direction, top: active.top, left: active.left }
    setSelectedFeatureId(next.id)
    setActive(nextFeature)
    const target = document.querySelector<HTMLElement>(`.demo-root [data-feature="${CSS.escape(next.id)}"]`)
    target?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  const dots = useMemo(() => positions.map((item) => (
    <button
      key={item.id}
      type="button"
      className={`demo-hotspot ${selectedFeatureId === item.id ? 'is-selected' : ''} ${isPhone && (active || sheetVisible) ? 'is-suspended' : ''}`}
      style={{ top: item.top, left: item.left }}
      aria-label={`Feature ${item.index + 1}: ${item.title}`}
      aria-expanded={active?.id === item.id}
      onClick={(event) => { triggerRef.current = event.currentTarget; setSelectedFeatureId(item.id); setActive(item) }}
    ><span>{item.index + 1}</span></button>
  )), [positions, active, isPhone, selectedFeatureId, setSelectedFeatureId])

  if (!guideRoot) return null
  return createPortal(
    <>
      {showFeatures && <div className="demo-hotspot-layer">{dots}</div>}
      {hintVisible && <div className="demo-guide-hint"><span className="demo-guide-hint-tap">Tap</span><span className="demo-guide-hint-click">Click</span> the numbered dots to see what's included.</div>}
      {active && !isPhone && (
        <div className="demo-feature-popover" role="dialog" aria-label={active.title} style={{ top: Math.min(window.innerHeight - 150, active.top + 38), left: Math.min(window.innerWidth - 300, Math.max(12, active.left - 130)) }}>
          <span className="demo-feature-number">{String(active.index + 1).padStart(2, '0')}</span>
          <strong>{active.title}</strong>
          <p>{active.text}</p>
        </div>
      )}
      {active && isPhone && (
        <Sheet title={`Feature ${active.index + 1} / ${features.length}`} root={guideRoot} onClose={closeActive}>
          <div className="demo-feature-mobile-detail">
            <h2>{active.title}</h2>
            <p>{active.text}</p>
            <div>
              <button type="button" className="demo-menu-row" disabled={activeIndex <= 0} onClick={() => step(-1)}>← Previous</button>
              <button type="button" className="demo-menu-row" disabled={activeIndex >= features.length - 1} onClick={() => step(1)}>Next feature →</button>
            </div>
            <button type="button" className="demo-menu-row" onClick={() => { closeActive(); setPanelOpen(true) }}>View all features</button>
          </div>
        </Sheet>
      )}
    </>,
    guideRoot,
  )
}

export default FeatureHotspots
