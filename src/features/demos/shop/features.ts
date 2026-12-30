import type { DemoFeaturePages } from '../shared/guide'

const features: DemoFeaturePages = {
  shop: [
    { id: 'shop-banner', title: 'Show what you sell at once', text: 'Visitors understand the store and reach products in one tap.' },
    { id: 'shop-catalogue', title: 'Put best sellers first', text: 'Highlight the products you most want people to see.' },
    { id: 'shop-cart', title: 'Sell without back-and-forth messages', text: 'Customers order themselves and you receive the details.' },
  ],
  category: [
    { id: 'shop-catalogue', title: 'Shoppers find items faster', text: 'Search, filter and sort to reach the right product.' },
  ],
  product: [
    { id: 'shop-product', title: 'Fewer questions before buying', text: 'Price, stock, size and colour are clear on one page.' },
  ],
  cart: [
    { id: 'shop-cart', title: 'No surprise costs', text: 'Items and totals update before the customer commits.' },
  ],
  checkout: [
    { id: 'shop-checkout', title: 'Complete orders, first time', text: 'Delivery area, address and payment are collected together.' },
  ],
  admin: [
    { id: 'shop-admin', title: 'Run the store from one place', text: 'See orders and low stock without spreadsheets.' },
  ],
  'admin-products': [
    { id: 'shop-products', title: 'Add products yourself', text: 'New items appear in the store straight away.' },
  ],
  'admin-orders': [
    { id: 'shop-orders', title: 'Keep every order moving', text: 'Update the status from pending to delivered.' },
  ],
}

export default features
