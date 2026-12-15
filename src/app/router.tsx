
import { createBrowserRouter } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'

import Hero from '../features/home/Hero'
import ServicesOverview from '../features/home/ServicesOverview'
import SelectedWork from '../features/home/SelectedWork'
import Process from '../features/home/Process'
import StudioIntro from '../features/home/StudioIntro'
import ContactCTA from '../features/home/ContactCTA'
import ContactPage from '../features/contact/ContactPage'
import AboutPage from '../features/about/AboutPage'
import BDCollectionCaseStudy from '../features/work/BDCollectionCaseStudy'
import ServicesPage from '../features/services/ServicesPage'
import ProjectConfigurator from '../features/project/ProjectConfigurator'
import PrivacyPolicyPage from '../features/legal/PrivacyPolicyPage'
import NotFoundPage from '../features/not-found/NotFoundPage'

function HomePage() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <SelectedWork />
      <Process />
      <StudioIntro />
      <ContactCTA />
    </>
  )
}

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/services', element: <ServicesPage /> },
      { path: '/start-project', element: <ProjectConfigurator /> },
      { path: '/work', element: <SelectedWork /> },
      { path: '/work/bd-collection', element: <BDCollectionCaseStudy /> },
      { path: '/about', element: <AboutPage /> },
      { path: '/contact', element: <ContactPage /> },
      { path: '/privacy-policy', element: <PrivacyPolicyPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
