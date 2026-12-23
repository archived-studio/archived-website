import { useCallback } from 'react'
import { Link } from 'react-router-dom'
import { useDemoDevice } from './device'
import { useFeatureGuide } from './guide'
import DeviceSwitcher from './DeviceSwitcher'
import Sheet from './Sheet'

function FeaturePanel() {
  const { guideRoot, viewportDevice } = useDemoDevice()
  const { features, panelOpen, setPanelOpen, showFeatures, setShowFeatures, serviceKey, selectedFeatureId, setSelectedFeatureId } = useFeatureGuide()

  const jumpToFeature = useCallback((id: string) => {
    setSelectedFeatureId(id)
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
  }, [setPanelOpen, setSelectedFeatureId, viewportDevice])

  if (!panelOpen) return null

  const selectedIndex = features.findIndex((feature) => feature.id === selectedFeatureId)
  const selectRelativeFeature = (direction: -1 | 1) => {
    const nextIndex = selectedIndex < 0 ? (direction === 1 ? 0 : features.length - 1) : selectedIndex + direction
    const nextFeature = features[nextIndex]
    if (nextFeature) jumpToFeature(nextFeature.id)
  }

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
          <button
            key={feature.id}
            type="button"
            className={`demo-feature-row ${selectedFeatureId === feature.id ? 'is-selected' : ''}`}
            aria-current={selectedFeatureId === feature.id ? 'step' : undefined}
            onClick={() => jumpToFeature(feature.id)}
          >
            <span className="demo-feature-number">{String(index + 1).padStart(2, '0')}</span>
            <span><strong>{feature.title}</strong><small>{feature.text}</small></span>
          </button>
        ))}
        {features.length === 0 && <p className="demo-guide-empty">No guided features on this page yet.</p>}
      </div>
      {features.length > 0 && (
        <div className="demo-feature-navigation">
          <span>{selectedIndex >= 0 ? `FEATURE ${String(selectedIndex + 1).padStart(2, '0')} / ${String(features.length).padStart(2, '0')}` : `${features.length} FEATURES ON THIS PAGE`}</span>
          <div>
            <button type="button" disabled={selectedIndex <= 0} onClick={() => selectRelativeFeature(-1)}>Previous</button>
            <button type="button" disabled={selectedIndex >= features.length - 1} onClick={() => selectRelativeFeature(1)}>Next feature</button>
          </div>
        </div>
      )}
      {serviceKey === 'commerce' && <div className="demo-guide-tools"><p className="demo-guide-tools-label">STORE VIEW</p><div><Link to="/demo/shop" onClick={() => setPanelOpen(false)}>Storefront</Link><Link to="/demo/shop/admin" onClick={() => setPanelOpen(false)}>Admin</Link></div><button type="button" onClick={() => { try { localStorage.removeItem('archived-demo-shop') } catch { /* Storage is optional. */ } window.location.reload() }}>Reset demo</button></div>}
      {serviceKey === 'automation' && <div className="demo-guide-tools"><p className="demo-guide-tools-label">TIME SAVED CALCULATOR</p><Link to="/demo/automation" onClick={() => setPanelOpen(false)}>Open calculator</Link></div>}
      {viewportDevice === 'desktop' && <DeviceSwitcher />}
    </Sheet>
  )
}

export default FeaturePanel
