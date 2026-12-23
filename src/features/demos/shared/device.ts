import { createContext, useContext } from 'react'

export type Device = 'desktop' | 'tablet' | 'phone'
export type FrameMode = 'auto' | Device

export type DemoDeviceValue = {
  /** The real viewport size, used by guide UI and responsive controls. */
  viewportDevice: Device
  /** The content portal follows the selected frame mode on wide screens. */
  device: Device
  frameMode: FrameMode
  setFrameMode: (mode: Exclude<FrameMode, 'auto'>) => void
  contentRoot: HTMLElement | null
  guideRoot: HTMLElement | null
}

export const DemoDeviceContext = createContext<DemoDeviceValue | null>(null)

export function useDemoDevice(): DemoDeviceValue {
  const value = useContext(DemoDeviceContext)
  if (!value) throw new Error('useDemoDevice must be used inside DemoDeviceProvider')
  return value
}
