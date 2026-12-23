import { createContext, useContext } from 'react'

export type Device = 'desktop' | 'tablet' | 'phone'

export type DemoDeviceValue = {
  /** Follows the real viewport for now; the device switcher arrives with the feature guide. */
  device: Device
  /** Portal roots. Sheets render into these, never inside .demo-frame. */
  contentRoot: HTMLElement | null
  guideRoot: HTMLElement | null
}

export const DemoDeviceContext = createContext<DemoDeviceValue | null>(null)

export function useDemoDevice(): DemoDeviceValue {
  const value = useContext(DemoDeviceContext)
  if (!value) throw new Error('useDemoDevice must be used inside DemoDeviceProvider')
  return value
}
