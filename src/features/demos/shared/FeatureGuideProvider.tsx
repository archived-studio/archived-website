import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import type { ServiceKey } from '../../../config/demoStatus'
import type { DemoFeaturePages } from './guide'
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

function pageFromPath(pathname: string): string {
  const parts = pathname.split('/').filter(Boolean)
  return parts[2] ?? 'home'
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
  const pageId = pageFromPath(location.pathname)
  const features = featurePages[pageId] ?? []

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
