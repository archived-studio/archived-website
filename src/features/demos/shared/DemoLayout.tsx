import { Suspense, type CSSProperties } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import type { ServiceKey } from '../../../config/demoStatus'
import RouteMeta from '../../../seo/RouteMeta'
import DemoRail from './DemoRail'
import Navbar from '../../../components/layout/Navbar'
import Footer from '../../../components/layout/Footer'
import DemoDeviceProvider from './DemoDeviceProvider'
import FeatureGuideProvider from './FeatureGuideProvider'
import FeatureHotspots from './FeatureHotspots'
import FeaturePanel from './FeaturePanel'
import webFeatures from '../web/features'
import shopFeatures from '../shop/features'
import appFeatures from '../app/features'
import automationFeatures from '../automation/features'
import { useDemoDevice } from './device'
import DemoScrollToTop from './DemoScrollToTop'
import './demo.css'
import DemoBackToTop from './DemoBackToTop'

const demoKeys: Record<string, ServiceKey> = { web: 'web', shop: 'commerce', app: 'app', automation: 'automation' }

function DemoLayoutContent() {
  const { pathname } = useLocation()
  const { frameMode } = useDemoDevice()
  const key = pathname.split('/')[2] ?? ''
  const serviceKey = demoKeys[key]

  const frameWidth = frameMode === 'tablet' ? '768px' : frameMode === 'phone' ? '390px' : '100%'

  return (
      <div className="demo-root" data-demo={key || 'index'} data-frame-mode={frameMode} style={{ '--demo-frame-width': frameWidth } as CSSProperties}>
        <DemoScrollToTop />
        <RouteMeta />
        <div className="demo-sticky-shell">
          <Navbar />
        </div>
        <FeatureHotspots />
        <FeaturePanel />
        <div className="demo-stage">
          {serviceKey && <DemoRail key={key} serviceKey={serviceKey} />}
          <div className="demo-frame" style={{ width: frameWidth }}>
            <Suspense fallback={<div className="demo-loading" aria-busy="true" />}>
              <div className="page-enter" key={serviceKey ?? 'index'}><Outlet /></div>
            </Suspense>
          </div>
        </div>
        <Footer />
        {serviceKey && <DemoBackToTop key="to-top" />}
      </div>
  )
}

function DemoLayout() {
  const { pathname } = useLocation()
  const key = pathname.split('/')[2] ?? ''
  const serviceKey: ServiceKey | null = demoKeys[key] ?? null
  const featurePages = serviceKey === 'web' ? webFeatures : serviceKey === 'commerce' ? shopFeatures : serviceKey === 'app' ? appFeatures : serviceKey === 'automation' ? automationFeatures : {}
  return (
    <DemoDeviceProvider>
      <FeatureGuideProvider serviceKey={serviceKey} featurePages={featurePages}>
        <DemoLayoutContent />
      </FeatureGuideProvider>
    </DemoDeviceProvider>
  )
}

export default DemoLayout
