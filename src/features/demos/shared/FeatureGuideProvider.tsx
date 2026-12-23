import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import type { ServiceKey } from '../../../config/demoStatus'
import type { DemoFeature, DemoFeaturePages } from './guide'
import { FeatureGuideContext } from './guide'

type SessionGuide = { v: 1; show: boolean; seen: ServiceKey[] }
const STORAGE_KEY = 'archived-demo-guide'
const emptySession: SessionGuide = { v: 1, show: false, seen: [] }
const HINT_KEY = 'archived-demo-guide-hint-dismissed'

function readSession(): SessionGuide {
  try {
    const value = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? 'null') as Partial<SessionGuide> | null
    if (value?.v === 1 && Array.isArray(value.seen)) {
      return { v: 1, show: Boolean(value.show), seen: value.seen }
    }
  } catch {
    // Storage can be unavailable; the guide still works for this visit.
  }
  return emptySession
}

const EMPTY_FEATURES: DemoFeature[] = []

function pageFromPath(pathname: string, serviceKey: ServiceKey | null): string {
  const routeParts = pathname.split('/').filter(Boolean).slice(2)
  if (!routeParts.length) return serviceKey === 'web' ? 'home' : serviceKey === 'commerce' ? 'shop' : serviceKey ?? 'home'

  if (serviceKey === 'commerce' && routeParts[0] === 'admin' && routeParts[1]) {
    return `admin-${routeParts[1]}`
  }

  return routeParts[0]
}

type Props = { serviceKey: ServiceKey | null; featurePages?: DemoFeaturePages; children: ReactNode }

function FeatureGuideProvider({ serviceKey, featurePages = {}, children }: Props) {
  const location = useLocation()
  const [session, setSession] = useState<SessionGuide>(readSession)
  const [hintDismissed, setHintDismissed] = useState(() => {
    try { return sessionStorage.getItem(HINT_KEY) === '1' } catch { return false }
  })
  const [panelOpen, setPanelOpen] = useState(false)
  const [selectedFeatureId, setSelectedFeatureId] = useState<string | null>(null)
  const pageId = pageFromPath(location.pathname, serviceKey)
  const features = featurePages[pageId] ?? EMPTY_FEATURES

  useEffect(() => {
    if (!serviceKey || session.seen.includes(serviceKey)) return
    setSession((current) => ({ ...current, show: true, seen: [...current.seen, serviceKey] }))
  }, [serviceKey, session.seen])

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session))
    } catch {
      // Session persistence is optional.
    }
  }, [session])

  const dismissHint = useCallback(() => {
    setHintDismissed(true)
    try { sessionStorage.setItem(HINT_KEY, '1') } catch { /* Optional persistence. */ }
  }, [])

  const setShowFeatures = useCallback((show: boolean) => {
    setSession((current) => ({ ...current, show }))
    if (!show) setSelectedFeatureId(null)
  }, [])

  const value = useMemo(() => ({
    serviceKey,
    pageId,
    features,
    showFeatures: session.show,
    setShowFeatures,
    panelOpen,
    setPanelOpen,
    selectedFeatureId,
    setSelectedFeatureId,
    hintVisible: Boolean(serviceKey && !hintDismissed && session.show && features.length),
    dismissHint,
  }), [serviceKey, pageId, features, session.show, hintDismissed, setShowFeatures, panelOpen, selectedFeatureId, dismissHint])

  return <FeatureGuideContext value={value}>{children}</FeatureGuideContext>
}

export default FeatureGuideProvider
