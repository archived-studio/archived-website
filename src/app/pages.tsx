import { lazy } from 'react'

// The homepage loads up front for the fastest first view.
import Hero from '../features/home/Hero'
import ServicesOverview from '../features/home/ServicesOverview'
import SelectedWork from '../features/home/SelectedWork'
import Process from '../features/home/Process'
import StudioIntro from '../features/home/StudioIntro'
import ContactCTA from '../features/home/ContactCTA'

// Every other page is downloaded only when it's opened.
export const ServicesPage = lazy(() => import('../features/services/ServicesPage'))
export const WorkPage = lazy(() => import('../features/work/WorkPage'))
export const BDCollectionCaseStudy = lazy(() => import('../features/work/BDCollectionCaseStudy'))
export const AboutPage = lazy(() => import('../features/about/AboutPage'))
export const ContactPage = lazy(() => import('../features/contact/ContactPage'))
export const ProjectConfigurator = lazy(() => import('../features/project/ProjectConfigurator'))
export const PrivacyPolicyPage = lazy(() => import('../features/legal/PrivacyPolicyPage'))
export const NotFoundPage = lazy(() => import('../features/not-found/NotFoundPage'))

export function HomePage() {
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
