/**
 * One place for the site's address and per-page search/social details.
 * When you move to a custom domain, change SITE_URL here only — the sitemap,
 * canonical links and social previews all follow it at build time.
 */
export const SITE_URL = 'https://archived-website-seven.vercel.app'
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
