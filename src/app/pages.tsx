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

// Demos: every wrapper for one demo points at the same barrel, so each demo is one chunk.
export const DemoLayout = lazy(() => import('../features/demos/shared').then((module) => ({ default: module.DemoLayout })))
export const DemoIndexPage = lazy(() => import('../features/demos/shared').then((module) => ({ default: module.DemoIndexPage })))
export const WebDemo = lazy(() => import('../features/demos/web').then((module) => ({ default: module.WebDemo })))
export const WebHome = lazy(() => import('../features/demos/web').then((module) => ({ default: module.WebHome })))
export const WebServices = lazy(() => import('../features/demos/web').then((module) => ({ default: module.WebServices })))
export const WebAbout = lazy(() => import('../features/demos/web').then((module) => ({ default: module.WebAbout })))
export const WebContact = lazy(() => import('../features/demos/web').then((module) => ({ default: module.WebContact })))
export const ShopDemo = lazy(() => import('../features/demos/shop').then((module) => ({ default: module.ShopDemo })))
export const AppDemo = lazy(() => import('../features/demos/app').then((module) => ({ default: module.AppDemo })))
export const AutomationDemo = lazy(() => import('../features/demos/automation').then((module) => ({ default: module.AutomationDemo })))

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
