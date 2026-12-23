import { createContext, useContext } from 'react'
import type { ServiceKey } from '../../../config/demoStatus'

export type DemoFeature = { id: string; title: string; text: string }
export type DemoFeaturePages = Record<string, DemoFeature[]>

export type FeatureGuideValue = {
  serviceKey: ServiceKey | null
  pageId: string
  features: DemoFeature[]
  showFeatures: boolean
  setShowFeatures: (show: boolean) => void
  panelOpen: boolean
  setPanelOpen: (open: boolean) => void
  selectedFeatureId: string | null
  setSelectedFeatureId: (id: string | null) => void
  hintVisible: boolean
  dismissHint: () => void
}

export const FeatureGuideContext = createContext<FeatureGuideValue | null>(null)

export function useFeatureGuide(): FeatureGuideValue {
  const value = useContext(FeatureGuideContext)
  if (!value) throw new Error('useFeatureGuide must be used inside FeatureGuideProvider')
  return value
}
