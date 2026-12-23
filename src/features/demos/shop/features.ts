import type { DemoFeaturePages } from '../shared/guide'

const features: DemoFeaturePages = {
  shop: [
    { id: 'shop-banner', title: 'Storefront introduction', text: 'A focused campaign area introduces the store and gives visitors a clear route into the catalogue.' },
    { id: 'shop-catalogue', title: 'Featured product catalogue', text: 'Visitors can explore featured products and continue into the full searchable catalogue.' },
    { id: 'shop-cart', title: 'Connected shopping journey', text: 'Product discovery, cart, checkout and order management work together as one sample commerce flow.' },
  ],
  category: [
    { id: 'shop-catalogue', title: 'Search and filter products', text: 'Search the catalogue, narrow by category or price, sort results and filter by stock availability.' },
  ],
  product: [
    { id: 'shop-product', title: 'Product details and variants', text: 'Choose product options, check availability and add the selected item to the live cart.' },
  ],
  cart: [
    { id: 'shop-cart', title: 'Live cart and order summary', text: 'Update quantities, remove items and review the order total before checkout.' },
  ],
  checkout: [
    { id: 'shop-checkout', title: 'Checkout form', text: 'Enter sample delivery details, choose a payment method and place a demo order.' },
  ],
  admin: [
    { id: 'shop-admin', title: 'Store administration', text: 'Review store performance, recent orders and catalogue activity from one admin overview.' },
  ],
  'admin-products': [
    { id: 'shop-products', title: 'Product management', text: 'Add sample products and update the catalogue without connecting a real store.' },
  ],
  'admin-orders': [
    { id: 'shop-orders', title: 'Order management', text: 'Review sample orders and change their fulfilment status.' },
  ],
}

export default features
