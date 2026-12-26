import { useCallback, useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from 'react'
import { DemoDeviceContext, type Device, type FrameMode } from './device'

function viewportDevice(): Device {
  if (window.matchMedia('(max-width: 650px)').matches) return 'phone'
  if (window.matchMedia('(max-width: 900px)').matches) return 'tablet'
  return 'desktop'
}

function subscribeToResize(onChange: () => void) {
  window.addEventListener('resize', onChange)
  return () => window.removeEventListener('resize', onChange)
}

function readFrameMode(): FrameMode {
  try {
    const saved = sessionStorage.getItem('archived-demo-device')
    return saved === 'desktop' || saved === 'tablet' || saved === 'phone' ? saved : 'auto'
  } catch {
    return 'auto'
  }
}

function DemoDeviceProvider({ children }: { children: ReactNode }) {
  const viewport = useSyncExternalStore<Device>(subscribeToResize, viewportDevice, () => 'desktop')
  const [frameMode, setFrameModeState] = useState<FrameMode>('auto')
  const [contentRoot, setContentRoot] = useState<HTMLElement | null>(null)
  const [guideRoot, setGuideRoot] = useState<HTMLElement | null>(null)

  useEffect(() => {
    setFrameModeState(readFrameMode())
  }, [])

  useEffect(() => {
    if (viewport !== 'desktop' && frameMode !== 'auto') setFrameModeState('auto')
  }, [viewport, frameMode])

  const setFrameMode = useCallback((mode: Exclude<FrameMode, 'auto'>) => {
    setFrameModeState(mode)
    try { sessionStorage.setItem('archived-demo-device', mode) } catch { /* Optional persistence. */ }
  }, [])

  const device = viewport === 'desktop' && frameMode !== 'auto' ? frameMode : viewport
  const value = useMemo(() => ({
    viewportDevice: viewport,
    device,
    frameMode: viewport === 'desktop' ? frameMode : 'auto',
    setFrameMode,
    contentRoot,
    guideRoot,
  }), [viewport, device, frameMode, setFrameMode, contentRoot, guideRoot])

  return (
    <DemoDeviceContext value={value}>
      {children}
      <div id="demo-portal-content" data-device={device} ref={setContentRoot} />
      <div id="demo-portal-guide" data-device={viewport} ref={setGuideRoot} />
    </DemoDeviceContext>
  )
}

export default DemoDeviceProvider
