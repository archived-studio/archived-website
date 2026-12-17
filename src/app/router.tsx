import { createBrowserRouter } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import {
  AboutPage,
  BDCollectionCaseStudy,
  ContactPage,
  HomePage,
  NotFoundPage,
  PrivacyPolicyPage,
  ProjectConfigurator,
  ServicesPage,
  WorkPage,
} from './pages'

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/services', element: <ServicesPage /> },
      { path: '/start-project', element: <ProjectConfigurator /> },
      { path: '/work', element: <WorkPage /> },
      { path: '/work/bd-collection', element: <BDCollectionCaseStudy /> },
      { path: '/about', element: <AboutPage /> },
      { path: '/contact', element: <ContactPage /> },
      { path: '/privacy-policy', element: <PrivacyPolicyPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
