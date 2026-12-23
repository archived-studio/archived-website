/**
 * Which service demos are live. Kept free of imports so `src/seo/site.ts`
 * (loaded by vite.config.ts in Node) can read it too.
 *
 * Set a key to true when its demo route is ready for visitors. This also
 * enables the matching links on the homepage and Services page.
 */
export type ServiceKey = 'web' | 'commerce' | 'app' | 'automation'

export const demoReady: Record<ServiceKey, boolean> = {
  web: true,
  commerce: true,
  app: true,
  automation: true,
}

export const anyDemoReady = Object.values(demoReady).some(Boolean)
