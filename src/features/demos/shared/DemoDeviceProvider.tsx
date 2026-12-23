import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { DemoDeviceContext, type Device, type FrameMode } from './device'

function viewportDevice(): Device {
  if (window.matchMedia('(max-width: 650px)').matches) return 'phone'
  if (window.matchMedia('(max-width: 900px)').matches) return 'tablet'
  return 'desktop'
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
  const [viewport, setViewport] = useState<Device>(viewportDevice)
  const [frameMode, setFrameModeState] = useState<FrameMode>(readFrameMode)
  const [contentRoot, setContentRoot] = useState<HTMLElement | null>(null)
  const [guideRoot, setGuideRoot] = useState<HTMLElement | null>(null)

  useEffect(() => {
    const update = () => setViewport(viewportDevice())
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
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
