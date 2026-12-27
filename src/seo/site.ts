/**
 * One place for the site's address and per-page search/social details.
 * When you move to a custom domain, change SITE_URL here only — the sitemap,
 * canonical links and social previews all follow it at build time.
 */
import { anyDemoReady, demoReady } from '../config/demoStatus.ts'

export const SITE_URL = 'https://archived-digital-solutions.vercel.app'
export const SITE_NAME = 'ARCHIVED'
export const DEFAULT_OG_IMAGE = '/og-image.jpg'

export type PageMeta = {
  path: string
  title: string
  description: string
  /** false = keep out of sitemap / search (e.g. 404) */
  index?: boolean
}

export const pages: PageMeta[] = [
  ...['', '/login', '/forgot-password', '/reset-password', '/inquiries', '/clients', '/projects', '/settings'].map((p) => ({ path: '/admin' + p, title: 'ARCHIVED admin', description: 'Private administration area.', index: false })),
  {
    path: '/',
    title: 'ARCHIVED — Building Digital Foundations',
    description:
      'ARCHIVED is an independent digital product and engineering studio building websites, e-commerce experiences and custom digital products for businesses.',
  },
  {
    path: '/services',
    title: 'Services & Pricing — ARCHIVED',
    description:
      'Web development, e-commerce, custom web applications and automation. Clear packages from ৳30,000 with ongoing care plans.',
  },
  {
    path: '/work',
    title: 'Selected Work — ARCHIVED',
    description:
      'Websites, online stores and digital products ARCHIVED has designed and engineered for real businesses.',
  },
  {
    path: '/work/bd-collection',
    title: 'BD Collection Case Study — ARCHIVED',
    description:
      'How ARCHIVED built a custom fashion storefront and admin system for BD Collection: product catalogue, CMS and customer inquiries.',
  },
  {
    path: '/about',
    title: 'About the Studio — ARCHIVED',
    description:
      'ARCHIVED is an independent digital engineering studio. Thoughtful design, purposeful engineering and digital experiences that matter.',
  },
  {
    path: '/contact',
    title: 'Contact — ARCHIVED',
    description:
      'Have a project in mind? Tell us about your idea, business or challenge and we will get back to you.',
  },
  {
    path: '/start-project',
    title: 'Start a Project — ARCHIVED',
    description:
      'Shape your next website, online store or digital product in a few steps and send us your project brief.',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy — ARCHIVED',
    description: 'How ARCHIVED collects, uses and protects the information you share with us.',
  },
  {
    path: '/demo',
    title: 'Service Demos — ARCHIVED',
    description: 'Click through sample products and see what ARCHIVED builds before your project starts.',
    index: anyDemoReady ? undefined : false,
  },
  {
    path: '/demo/web',
    title: 'Web Development Demo — ARCHIVED',
    description:
      'Click through a sample business website and see the features ARCHIVED builds into every site.',
    index: demoReady.web ? undefined : false,
  },
  {
    path: '/demo/web/services',
    title: 'Services · Web Development Demo — ARCHIVED',
    description: 'A sample services page with clear service blocks and answers to common questions.',
    index: false,
  },
  {
    path: '/demo/web/about',
    title: 'About · Web Development Demo — ARCHIVED',
    description: 'A sample about page that introduces a business, its team and its key numbers.',
    index: false,
  },
  {
    path: '/demo/web/contact',
    title: 'Contact · Web Development Demo — ARCHIVED',
    description: 'A sample contact page with a checked form and quick contact buttons.',
    index: false,
  },
  {
    path: '/demo/shop', title: 'E-commerce Demo — ARCHIVED', description: 'Explore a sample online store, catalogue, cart, checkout and store administration.', index: demoReady.commerce ? undefined : false,
  },
  { path: '/demo/shop/category', title: 'Browse · E-commerce Demo — ARCHIVED', description: 'Browse and filter a sample product catalogue.', index: false },
  { path: '/demo/shop/product', title: 'Product · E-commerce Demo — ARCHIVED', description: 'Explore a sample product and its options.', index: false },
  { path: '/demo/shop/cart', title: 'Cart · E-commerce Demo — ARCHIVED', description: 'Review a sample shopping cart.', index: false },
  { path: '/demo/shop/checkout', title: 'Checkout · E-commerce Demo — ARCHIVED', description: 'Complete a sample checkout flow.', index: false },
  { path: '/demo/shop/confirmation', title: 'Order confirmation · E-commerce Demo — ARCHIVED', description: 'Sample order confirmation.', index: false },
  { path: '/demo/shop/admin', title: 'Store admin · E-commerce Demo — ARCHIVED', description: 'Manage a sample store.', index: false },
  { path: '/demo/shop/admin/products', title: 'Products · Store admin — ARCHIVED', description: 'Manage sample products.', index: false },
  { path: '/demo/shop/admin/orders', title: 'Orders · Store admin — ARCHIVED', description: 'Track sample orders.', index: false },
  { path: '/demo/app', title: 'Web Application Demo — ARCHIVED', description: 'Sign in to a sample role-based workspace with dashboards, records and reports, the kind of tool ARCHIVED builds for teams.', index: demoReady.app ? undefined : false },
  { path: '/demo/app/dashboard', title: 'Dashboard · Web Application Demo — ARCHIVED', description: 'A sample workspace dashboard.', index: false },
  { path: '/demo/app/records', title: 'Records · Web Application Demo — ARCHIVED', description: 'Manage sample business records.', index: false },
  { path: '/demo/app/record', title: 'Record · Web Application Demo — ARCHIVED', description: 'Review a sample business record.', index: false },
  { path: '/demo/app/reports', title: 'Reports · Web Application Demo — ARCHIVED', description: 'Review sample workspace reports.', index: false },
  { path: '/demo/automation', title: 'Automation Demo — ARCHIVED', description: 'Watch sample workflows run: new inquiries, orders and daily summaries passed automatically between your tools.', index: demoReady.automation ? undefined : false },
  { path: '/demo/automation/run', title: 'Run · Automation Demo — ARCHIVED', description: 'Run a sample automated workflow.', index: false },
  { path: '/demo/automation/connections', title: 'Connections · Automation Demo — ARCHIVED', description: 'Explore sample workflow connections.', index: false },
  { path: '/demo/automation/activity', title: 'Activity · Automation Demo — ARCHIVED', description: 'Review sample automation activity.', index: false },
]

export const notFoundMeta: PageMeta = {
  path: '/404',
  title: 'Page not found — ARCHIVED',
  description: "This page doesn't exist.",
  index: false,
}

export function metaForPath(pathname: string): PageMeta {
  const clean = pathname.replace(/\/+$/, '') || '/'
  return pages.find((p) => p.path === clean) ?? notFoundMeta
}
