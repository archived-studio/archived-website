import { lazy, Suspense, type ReactNode } from 'react'
import type { RouteObject } from 'react-router-dom'

const Auth = lazy(() => import('./pages/Auth'))
const AdminLayout = lazy(() => import('./layouts/AdminLayout'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const List = lazy(() => import('./pages/List'))
const Record = lazy(() => import('./pages/Record'))
const Leads = lazy(() => import('./pages/Leads'))
const Settings = lazy(() => import('./pages/Settings'))
const wait = (node: ReactNode) => <Suspense fallback={<p aria-busy="true">Loading…</p>}>{node}</Suspense>

export const adminRoutes: RouteObject[] = [
  ...['login', 'forgot-password', 'reset-password'].map((p) => ({ path: `/admin/${p}`, element: wait(<Auth />) })),
  {
    path: '/admin',
    element: wait(<AdminLayout />),
    children: [
      { index: true, element: wait(<Dashboard />) },
      ...(['inquiries', 'clients', 'projects'] as const).flatMap((kind) => [
        { path: kind, element: wait(<List key={kind} kind={kind} />) },
        { path: `${kind}/:id`, element: wait(<Record key={kind} kind={kind} />) },
      ]),
      { path: 'leads', element: wait(<Leads key="list" />) },
      { path: 'leads/:id', element: wait(<Leads key="record" />) },
      { path: 'settings', element: wait(<Settings />) },
    ],
  },
]
