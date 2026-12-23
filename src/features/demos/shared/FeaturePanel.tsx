import { useCallback } from 'react'
import { useDemoDevice } from './device'
import { useFeatureGuide } from './guide'
import DeviceSwitcher from './DeviceSwitcher'
import Sheet from './Sheet'

function FeaturePanel() {
  const { guideRoot, viewportDevice } = useDemoDevice()
  const { features, panelOpen, setPanelOpen, showFeatures, setShowFeatures } = useFeatureGuide()

  const jumpToFeature = useCallback((id: string) => {
    if (viewportDevice === 'phone') setPanelOpen(false)
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const target = document.querySelector<HTMLElement>(`.demo-root [data-feature="${CSS.escape(id)}"]`)
        if (!target) return
        target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' })
        target.classList.remove('is-targeted')
        void target.offsetWidth
        target.classList.add('is-targeted')
        window.setTimeout(() => target.classList.remove('is-targeted'), 1600)
      })
    })
  }, [setPanelOpen, viewportDevice])

  if (!panelOpen) return null

  return (
    <Sheet title={`Features in this page / ${String(features.length).padStart(2, '0')}`} root={guideRoot} onClose={() => setPanelOpen(false)}>
      {viewportDevice === 'phone' && (
        <label className="demo-guide-switch">
          <span>Show features</span>
          <input type="checkbox" checked={showFeatures} onChange={(event) => setShowFeatures(event.target.checked)} />
        </label>
      )}
      <div className="demo-feature-list">
        {features.map((feature, index) => (
          <button key={feature.id} type="button" className="demo-feature-row" onClick={() => jumpToFeature(feature.id)}>
            <span className="demo-feature-number">{String(index + 1).padStart(2, '0')}</span>
            <span><strong>{feature.title}</strong><small>{feature.text}</small></span>
          </button>
        ))}
        {features.length === 0 && <p className="demo-guide-empty">No guided features on this page yet.</p>}
      </div>
      {viewportDevice === 'desktop' && <DeviceSwitcher />}
    </Sheet>
  )
}

export default FeaturePanel
