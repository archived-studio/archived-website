import { Suspense, type CSSProperties } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { serviceByKey, type Service } from '../../../config/services'
import type { ServiceKey } from '../../../config/demoStatus'
import RouteMeta from '../../../seo/RouteMeta'
import DemoBar from './DemoBar'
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
import type { DemoTab } from './DemoMenuSheet'
import './demo.css'
import './demo-polish.css'

// Each later phase adds its demo here.
const demos: Record<string, { service: Service; tabs: DemoTab[] }> = {
  web: {
    service: serviceByKey('web'),
    tabs: [
      { label: 'Home', to: '/demo/web' },
      { label: 'Services', to: '/demo/web/services' },
      { label: 'About', to: '/demo/web/about' },
      { label: 'Contact', to: '/demo/web/contact' },
    ],
  },
  shop: {
    service: serviceByKey('commerce'),
    tabs: [
      { label: 'Shop', to: '/demo/shop' },
      { label: 'Browse', to: '/demo/shop/category' },
      { label: 'Product', to: '/demo/shop/product?id=1' },
      { label: 'Cart', to: '/demo/shop/cart' },
      { label: 'Admin', to: '/demo/shop/admin' },
    ],
  },
  app: {
    service: serviceByKey('app'),
    tabs: [
      { label: 'Sign in', to: '/demo/app' },
      { label: 'Dashboard', to: '/demo/app/dashboard' },
      { label: 'Records', to: '/demo/app/records' },
      { label: 'Reports', to: '/demo/app/reports' },
    ],
  },
  automation: {
    service: serviceByKey('automation'),
    tabs: [
      { label: 'Workflows', to: '/demo/automation' },
      { label: 'Run', to: '/demo/automation/run' },
      { label: 'Connections', to: '/demo/automation/connections' },
      { label: 'Activity', to: '/demo/automation/activity' },
    ],
  },
}

function DemoLayoutContent() {
  const { pathname } = useLocation()
  const { frameMode } = useDemoDevice()
  const key = pathname.split('/')[2] ?? ''
  const demo = demos[key]

  const frameWidth = frameMode === 'tablet' ? '768px' : frameMode === 'phone' ? '390px' : 'min(100%, 1240px)'

  return (
      <div className="demo-root" data-demo={key || 'index'} data-frame-mode={frameMode} style={{ '--demo-bar-height': '48px', '--demo-frame-width': frameWidth } as CSSProperties}>
        <DemoScrollToTop />
        <RouteMeta />
        <DemoBar service={demo?.service} tabs={demo?.tabs ?? []} />
        <FeatureHotspots />
        <FeaturePanel />
        <div className="demo-stage">
          <div className="demo-frame" style={{ width: frameWidth }}>
            <Suspense fallback={<div className="demo-loading" aria-busy="true" />}>
              <Outlet />
            </Suspense>
          </div>
        </div>
      </div>
  )
}

function DemoLayout() {
  const { pathname } = useLocation()
  const key = pathname.split('/')[2] ?? ''
  const serviceKey: ServiceKey | null =
    key === 'shop' ? 'commerce' : key === 'web' || key === 'app' || key === 'automation' ? key : null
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
