import type { ServiceKey } from '../../../config/demoStatus'

/** Keep prices in step with the packages in ProjectConfigurator. */
export const offers: Record<ServiceKey, { packageId: string; price: string }> = {
  web: { packageId: 'essential', price: 'From ৳30,000' },
  commerce: { packageId: 'commerce', price: 'From ৳65,000' },
  app: { packageId: 'custom', price: 'From ৳100,000' },
  automation: { packageId: 'custom', price: 'From ৳100,000' },
}
