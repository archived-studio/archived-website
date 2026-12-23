import { Suspense, useEffect, useState, type CSSProperties } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { serviceByKey, type Service } from '../../../config/services'
import RouteMeta from '../../../seo/RouteMeta'
import DemoBar from './DemoBar'
import DemoDeviceProvider from './DemoDeviceProvider'
import DemoScrollToTop from './DemoScrollToTop'
import type { DemoTab } from './DemoMenuSheet'
import './demo.css'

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
}

/** True after scrolling down, false again on scroll up or near the top. */
function useTabsHidden(pathname: string) {
  const [hiddenOn, setHiddenOn] = useState<string | null>(null)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (y <= 96) setHiddenOn(null)
      else if (Math.abs(y - last) <= 8) return
      else setHiddenOn(y > last ? pathname : null)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  return hiddenOn === pathname
}

function DemoLayout() {
  const { pathname } = useLocation()
  const key = pathname.split('/')[2] ?? ''
  const demo = demos[key]
  const tabsHidden = useTabsHidden(pathname)

  // demo.css turns this into --demo-sticky-top, which depends on the screen size.
  const state = !demo ? 'no-tabs' : tabsHidden ? 'tabs-hidden' : 'tabs'

  return (
    <DemoDeviceProvider>
      <div className="demo-root" data-demo={key || 'index'} data-tabs={state} style={{ '--demo-bar-height': '48px' } as CSSProperties}>
        <DemoScrollToTop />
        <RouteMeta />
        <DemoBar service={demo?.service} tabs={demo?.tabs ?? []} tabsHidden={tabsHidden} />
        <div className="demo-stage">
          <div className="demo-frame">
            <Suspense fallback={<div className="demo-loading" aria-busy="true" />}>
              <Outlet />
            </Suspense>
          </div>
        </div>
      </div>
    </DemoDeviceProvider>
  )
}

export default DemoLayout
