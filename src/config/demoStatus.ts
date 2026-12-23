/**
 * Which service demos are live. Kept free of imports so `src/seo/site.ts`
 * (loaded by vite.config.ts in Node) can read it too.
 *
 * Set a key to true only in the PR that ships that demo, after its
 * Services page image has been replaced with a screenshot of the demo.
 */
export type ServiceKey = 'web' | 'commerce' | 'app' | 'automation'

export const demoReady: Record<ServiceKey, boolean> = {
  web: false,
  commerce: false,
  app: false,
  automation: false,
}

export const anyDemoReady = Object.values(demoReady).some(Boolean)
