import type { LucideIcon } from 'lucide-react'
import { Code2, Layers3, ShoppingBag, Workflow } from 'lucide-react'
import { demoReady, type ServiceKey } from './demoStatus'

export type { ServiceKey }

/** Names shown to visitors. `title` stays as the value saved in the database. */
export const serviceNames: Record<string, string> = {
  'Web Development': 'Business Websites',
  'E-commerce Solutions': 'E-commerce Stores',
  'Custom Web Applications': 'Web Applications',
  'Integrations & Automation': 'Automation & Integrations',
}

export type Service = {
  name: string
  key: ServiceKey
  number: string
  category: string
  /** Must match the service names /start-project accepts in location.state.service. */
  title: string
  /** Short label for the Services page jump links. */
  shortLabel: string
  /** id of the section on /services. */
  anchor: string
  demoUrl: string
  demoName: string
  demoShortName: string
  chips: [string, string, string]
  icon: LucideIcon
  demoReady: boolean
  /** Homepage card text. */
  summary: string
  /** Services page text. */
  description: string
  image: string
  imageAlt: string
  deliverables: string[]
}

/** One source for the homepage cards, the Services page and the demos. */
export const services: Service[] = [
  {
    key: 'web',
    number: '01',
    category: 'DIGITAL PRESENCE',
    title: 'Web Development',
    name: 'Business Websites',
    shortLabel: 'Web',
    anchor: 'web-development',
    demoUrl: '/demo/web',
    demoName: 'Business Website Demo',
    demoShortName: 'WEB DEMO',
    chips: ['RESPONSIVE', 'SEO READY', 'CONTACT FORMS'],
    icon: Code2,
    demoReady: demoReady.web,
    summary:
      'Build a professional online presence that helps customers discover your business, understand your value and take action.',
    description:
      'Build a professional online presence that helps customers discover your business, understand your value and take action.',
    image: '/images/services/service-web.webp',
    imageAlt: 'ARCHIVED business website displayed on a desktop monitor',
    deliverables: [
      'Business and company websites',
      'Portfolio and personal websites',
      'Landing pages',
      'Responsive design',
      'Performance and SEO foundations',
    ],
  },
  {
    key: 'commerce',
    number: '02',
    category: 'COMMERCE SYSTEMS',
    title: 'E-commerce Solutions',
    name: 'E-commerce Stores',
    shortLabel: 'Commerce',
    anchor: 'ecommerce',
    demoUrl: '/demo/shop',
    demoName: 'E-commerce Store Demo',
    demoShortName: 'SHOP DEMO',
    chips: ['CATALOGUE', 'CART & CHECKOUT', 'ORDER ADMIN'],
    icon: ShoppingBag,
    demoReady: demoReady.commerce,
    summary:
      'Launch an online store that showcases your products, simplifies management and makes it easier for customers to place inquiries or orders.',
    description:
      'Build a complete online store where customers can discover products, add items to a cart, check out securely and place orders.',
    image: '/images/services/service-commerce.webp',
    imageAlt: 'BD Collection online clothing storefront displayed on a laptop',
    deliverables: [
      'Online storefronts and product catalogues',
      'Product and category management',
      'Shopping cart and checkout',
      'Payment gateway integration',
      'Order management and administration',
    ],
  },
  {
    key: 'app',
    number: '03',
    category: 'DIGITAL PRODUCTS',
    title: 'Custom Web Applications',
    name: 'Web Applications',
    shortLabel: 'Apps',
    anchor: 'web-applications',
    demoUrl: '/demo/app',
    demoName: 'Web Application Demo',
    demoShortName: 'APP DEMO',
    chips: ['DASHBOARDS', 'WORKFLOWS', 'PORTALS'],
    icon: Layers3,
    demoReady: demoReady.app,
    summary:
      'Turn complex business processes into practical web applications designed around the way your organization works.',
    description:
      'Turn complex business processes into practical web applications designed around the way your organization works.',
    image: '/images/services/service-app.webp',
    imageAlt: 'CareerOS web application dashboard with analytics and project data',
    deliverables: [
      'Custom dashboards',
      'Internal business tools',
      'Client and user portals',
      'Database-backed applications',
      'Purpose-built workflows',
    ],
  },
  {
    key: 'automation',
    number: '04',
    category: 'CONNECTED SYSTEMS',
    title: 'Integrations & Automation',
    name: 'Automation & Integrations',
    shortLabel: 'Automation',
    anchor: 'automation',
    demoUrl: '/demo/automation',
    demoName: 'Automation & Integrations Demo',
    demoShortName: 'FLOW DEMO',
    chips: ['API LINKS', 'WORKFLOWS', 'NOTIFICATIONS'],
    icon: Workflow,
    demoReady: demoReady.automation,
    summary:
      'Connect your digital tools and automate repetitive workflows to save time and keep business operations running smoothly.',
    description:
      'Connect your digital tools and automate repetitive workflows to save time and keep business operations running smoothly.',
    image: '/images/services/service-integration.webp',
    imageAlt: 'Diagram showing connected website, database, email and API systems',
    deliverables: [
      'Third-party API integrations',
      'Workflow automation',
      'Data synchronization',
      'Form and notification integrations',
      'Operational process improvements',
    ],
  },
]

export function serviceByKey(key: ServiceKey): Service {
  const service = services.find((item) => item.key === key)
  if (!service) throw new Error(`Unknown service: ${key}`)
  return service
}
