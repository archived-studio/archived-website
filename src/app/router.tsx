import { Suspense } from 'react'
import { type RouteObject } from 'react-router-dom'
import { adminRoutes } from '../features/admin/routes'
import MainLayout from '../layouts/MainLayout'
import {
  AboutPage,
  AppDemo,
  AutomationDemo,
  BDCollectionCaseStudy,
  ContactPage,
  DemoIndexPage,
  DemoLayout,
  HomePage,
  NotFoundPage,
  PrivacyPolicyPage,
  ProjectConfigurator,
  ServicesPage,
  ShopDemo,
  WebAbout,
  WebContact,
  WebDemo,
  WebHome,
  WebServices,
  WorkPage,
} from './pages'

export const routes: RouteObject[] = [
  ...adminRoutes,
  {
    element: <MainLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/services', element: <ServicesPage /> },
      { path: '/start-project', element: <div className="page-enter"><ProjectConfigurator /></div> },
      { path: '/work', element: <WorkPage /> },
      { path: '/work/bd-collection', element: <BDCollectionCaseStudy /> },
      { path: '/about', element: <AboutPage /> },
      { path: '/contact', element: <ContactPage /> },
      { path: '/privacy-policy', element: <div className="page-enter"><PrivacyPolicyPage /></div> },
      { path: '*', element: <div className="page-enter"><NotFoundPage /></div> },
    ],
  },
  {
    path: '/demo',
    element: (
      // The shared demo CSS isn't loaded yet at this point, so the fallback is styled inline.
      <Suspense fallback={<div className="demo-loading" style={{ minHeight: '100dvh' }} aria-busy="true" />}>
        <DemoLayout />
      </Suspense>
    ),
    children: [
      { index: true, element: <DemoIndexPage /> },
      { path: 'shop/*', element: <ShopDemo /> },
      { path: 'app/*', element: <AppDemo /> },
      { path: 'automation/*', element: <AutomationDemo /> },
      {
        path: 'web',
        element: <WebDemo />,
        children: [
          { index: true, element: <WebHome /> },
          { path: 'services', element: <WebServices /> },
          { path: 'about', element: <WebAbout /> },
          { path: 'contact', element: <WebContact /> },
        ],
      },
    ],
  },
]
