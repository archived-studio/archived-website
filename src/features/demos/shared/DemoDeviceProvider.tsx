import { useEffect, useState, type ReactNode } from 'react'
import { DemoDeviceContext, type Device } from './device'

function viewportDevice(): Device {
  if (window.matchMedia('(max-width: 650px)').matches) return 'phone'
  if (window.matchMedia('(max-width: 900px)').matches) return 'tablet'
  return 'desktop'
}

function DemoDeviceProvider({ children }: { children: ReactNode }) {
  const [device, setDevice] = useState<Device>(viewportDevice)
  const [contentRoot, setContentRoot] = useState<HTMLElement | null>(null)
  const [guideRoot, setGuideRoot] = useState<HTMLElement | null>(null)

  useEffect(() => {
    const update = () => setDevice(viewportDevice())
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return (
    <DemoDeviceContext value={{ device, contentRoot, guideRoot }}>
      {children}
      <div id="demo-portal-content" data-device={device} ref={setContentRoot} />
      <div id="demo-portal-guide" data-device={device} ref={setGuideRoot} />
    </DemoDeviceContext>
  )
}

export default DemoDeviceProvider
