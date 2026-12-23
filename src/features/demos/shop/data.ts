export type ShopProduct = { id: number; name: string; category: string; price: number; stock: number; description: string; sizes: string[]; colours: string[] }
export const seedProducts: ShopProduct[] = Array.from({ length: 12 }, (_, index) => ({
  id: index + 1,
  name: `Product ${['One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve'][index]}`,
  category: ['Category A', 'Category B', 'Category C'][Math.floor(index / 4)],
  price: [1250, 1650, 2200, 950, 1850, 2450, 1350, 2950, 1100, 1750, 2100, 3200][index],
  stock: [12, 3, 0, 8, 2, 16, 5, 0, 24, 3, 9, 7][index],
  description: 'A thoughtfully selected item with a considered finish, made for everyday use.',
  sizes: ['S', 'M', 'L'],
  colours: ['Sage', 'Charcoal', 'Sand'],
}))
export type ShopOrder = { id: number; name: string; total: number; status: 'Pending' | 'Packed' | 'Shipped' | 'Delivered'; date: string }
export const seedOrders: ShopOrder[] = [
  { id: 1006, name: 'Client A', total: 2850, status: 'Pending', date: '2026-12-21' },
  { id: 1005, name: 'Client B', total: 1750, status: 'Packed', date: '2026-12-20' },
  { id: 1004, name: 'Client C', total: 4100, status: 'Shipped', date: '2026-12-19' },
  { id: 1003, name: 'Client A', total: 1250, status: 'Delivered', date: '2026-12-18' },
  { id: 1002, name: 'Client D', total: 2200, status: 'Delivered', date: '2026-12-17' },
  { id: 1001, name: 'Client B', total: 950, status: 'Delivered', date: '2026-12-16' },
]
