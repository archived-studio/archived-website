import DemoToast from '../shared/DemoToast'
import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { seedOrders, seedProducts, type ShopOrder, type ShopProduct } from './data'
import DemoEndCTA from '../shared/DemoEndCTA'
import DemoMenuButton from '../shared/DemoMenuButton'
import ProductArt from './ProductArt'
import './shop.css'

type CartLine = { productId: number; qty: number; size: string; colour: string }
type PersistedShop = { version: 3; products: ShopProduct[]; cart: CartLine[]; orders: ShopOrder[] }
const STORAGE_KEY = 'archived-demo-shop'
function readShop(): PersistedShop {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as Partial<PersistedShop> | null
    if (raw?.version === 3 && Array.isArray(raw.products) && Array.isArray(raw.cart) && Array.isArray(raw.orders)) {
      return { version: 3, products: raw.products, cart: raw.cart.filter((line) => raw.products?.some((product) => product.id === line.productId)), orders: raw.orders }
    }
  } catch { /* Corrupt or unavailable storage falls back to seed data. */ }
  return { version: 3, products: seedProducts, cart: [], orders: seedOrders }
}
const money = (value: number) => `৳${value.toLocaleString('en-US')}`

function ShopDemo() {
  const location = useLocation()
  const [menuOpenedAt, setMenuOpenedAt] = useState<string | null>(null)
  const menuOpen = menuOpenedAt === location.key
  const navigate = useNavigate()
  const [shop, setShop] = useState<PersistedShop>(readShop)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('featured')
  const [priceRange, setPriceRange] = useState('Any')
  const [inStockOnly, setInStockOnly] = useState(false)
  const [notice, setNotice] = useState('')
  const [newName, setNewName] = useState('')
  const [newPrice, setNewPrice] = useState('1500')
  const [newStock, setNewStock] = useState('8')
  const [customer, setCustomer] = useState({ name: '', phone: '', email: '', address: '', city: '' })
  const [area, setArea] = useState<'Inside Dhaka' | 'Outside Dhaka'>('Inside Dhaka')
  const [payment, setPayment] = useState('Cash on delivery')
  const fee = area === 'Inside Dhaka' ? 70 : 130
  const [variant, setVariant] = useState({ size: 'M', colour: 'Sage', qty: 1 })
  const path = location.pathname
  const productId = Number(new URLSearchParams(location.search).get('id') ?? '1')
  const selected = shop.products.find((product) => product.id === productId)
  const cartCount = shop.cart.reduce((sum, line) => sum + line.qty, 0)
  const cartLines = shop.cart.map((line) => ({ ...line, product: shop.products.find((product) => product.id === line.productId) })).filter((line): line is CartLine & { product: ShopProduct } => Boolean(line.product))
  const subtotal = cartLines.reduce((sum, line) => sum + line.product.price * line.qty, 0)
  const total = subtotal + (cartLines.length ? fee : 0)
  const products = useMemo(() => {
    const filtered = shop.products.filter((product) => (category === 'All' || product.category === category) && product.name.toLowerCase().includes(search.toLowerCase()) && (!inStockOnly || product.stock > 0) && (priceRange === 'Any' || product.price <= Number(priceRange)))
    if (sort === 'price-up') return [...filtered].sort((a, b) => a.price - b.price)
    if (sort === 'price-down') return [...filtered].sort((a, b) => b.price - a.price)
    if (sort === 'newest') return [...filtered].sort((a, b) => b.id - a.id)
    return filtered
  }, [shop.products, category, search, sort, priceRange, inStockOnly])

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(shop)) } catch { setNotice('Storage is unavailable. Changes will last for this visit only.') }
  }, [shop])
  useEffect(() => { if (!notice) return; const timer = window.setTimeout(() => setNotice(''), 3000); return () => window.clearTimeout(timer) }, [notice])

  const addToCart = (product: ShopProduct) => {
    if (product.stock < 1) return
    setShop((current) => {
      const existing = current.cart.find((line) => line.productId === product.id && line.size === variant.size && line.colour === variant.colour)
      if (existing && existing.qty >= product.stock) return current
      return { ...current, cart: existing ? current.cart.map((line) => line === existing ? { ...line, qty: Math.min(product.stock, line.qty + variant.qty) } : line) : [...current.cart, { productId: product.id, size: variant.size, colour: variant.colour, qty: Math.min(variant.qty, product.stock) }] }
    })
    setNotice('Added to cart')
  }
  const updateQty = (line: CartLine, qty: number) => setShop((current) => ({ ...current, cart: qty <= 0 ? current.cart.filter((item) => !(item.productId === line.productId && item.size === line.size && item.colour === line.colour)) : current.cart.map((item) => item.productId === line.productId && item.size === line.size && item.colour === line.colour ? { ...item, qty: Math.min(qty, current.products.find((product) => product.id === item.productId)?.stock ?? qty) } : item) }))
  const reset = () => { setShop({ version: 3, products: seedProducts, cart: [], orders: seedOrders }); setNotice('Demo store reset') }
  const placeOrder = () => {
    if (!customer.name.trim() || !customer.phone.trim() || !customer.address.trim() || !cartLines.length) { setNotice('Complete the required fields and add a product first.'); return }
    const wanted = (id: number) => cartLines.reduce((sum, line) => sum + (line.productId === id ? line.qty : 0), 0)
    const short = shop.products.find((product) => wanted(product.id) > product.stock)
    if (short) { setNotice(`Only ${short.stock} of ${short.name} left. Update your cart.`); return }
    const order: ShopOrder = { id: Math.max(1000, ...shop.orders.map((item) => item.id)) + 1, name: customer.name.trim(), total, payment, area, status: 'Pending', date: new Date().toISOString().slice(0, 10) }
    setShop((current) => ({ ...current, orders: [order, ...current.orders], cart: [], products: current.products.map((product) => ({ ...product, stock: product.stock - wanted(product.id) })) }))
    navigate(`/demo/shop/confirmation?id=${order.id}`)
  }

  const header = <header className="shop-header demo-site-header"><Link to="/demo/shop" className="shop-brand"><span className="shop-mark" />Your Business</Link><nav id="shop-nav" className={menuOpen ? 'is-open' : ''} aria-label="Store"><NavLink to="/demo/shop/category">Shop</NavLink><NavLink to="/demo/shop/admin">Admin</NavLink></nav><Link to="/demo/shop/cart" className="shop-cart"><ShoppingBag size={17} /> Cart <b>{cartCount}</b></Link><DemoMenuButton open={menuOpen} controls="shop-nav" onClick={() => setMenuOpenedAt(menuOpen ? null : location.key)} /></header>
  const footer = <footer className="shop-footer"><span>YOUR BUSINESS / SAMPLE STORE</span><Link to="/demo/shop">Back to store <ArrowRight size={14} /></Link></footer>

  return <main className="shop-demo">
    {header}
    <DemoToast message={notice} />
    {path.endsWith('/admin') || path.includes('/admin/') ? <>
      <div className="shop-admin-head"><div><span className="shop-eyebrow">STORE MANAGEMENT / DEMO</span><h1>Store overview</h1><p>Manage a sample catalogue and track customer orders.</p></div><button className="shop-secondary" onClick={reset}>Reset demo</button></div>
      <div className="shop-admin-layout" data-feature="shop-admin"><aside className="shop-admin-nav"><Link to="/demo/shop/admin">Overview</Link><Link to="/demo/shop/admin/products">Products</Link><Link to="/demo/shop/admin/orders">Orders</Link><Link to="/demo/shop">View storefront ↗</Link></aside><section className="shop-admin-content" data-feature={path.endsWith('/products') ? 'shop-products' : path.endsWith('/orders') ? 'shop-orders' : undefined}>
        {path.endsWith('/products') ? <><div className="shop-section-heading"><h2>Products</h2><span>{shop.products.length} items</span></div><div className="shop-add-form"><input aria-label="Product name" placeholder="Product name" value={newName} onChange={(event) => setNewName(event.target.value)} /><input aria-label="Price" type="number" min="1" value={newPrice} onChange={(event) => setNewPrice(event.target.value)} /><input aria-label="Stock" type="number" min="0" value={newStock} onChange={(event) => setNewStock(event.target.value)} /><button onClick={() => { if (!newName.trim() || Number(newPrice) <= 0) return; const product: ShopProduct = { id: Math.max(0, ...shop.products.map((item) => item.id)) + 1, name: newName.trim(), category: 'Category A', price: Number(newPrice), stock: Math.max(0, Number(newStock)), description: 'A newly added sample product.', sizes: ['S','M','L'], colours: ['Sage','Charcoal','Sand'] }; setShop((current) => ({ ...current, products: [...current.products, product] })); setNewName(''); setNotice('Product added to storefront') }}>Add product</button></div><div className="shop-admin-table">{shop.products.map((product) => <div key={product.id}><b>{product.name}</b><span>{product.category}</span><span>{money(product.price)}</span><span>{product.stock} in stock</span></div>)}</div></> : path.endsWith('/orders') ? <><div className="shop-section-heading"><h2>Orders</h2><span>{shop.orders.length} orders</span></div><div className="shop-admin-table">{shop.orders.map((order) => <div key={order.id}><b>#{order.id} · {order.name}</b><span>{order.date}{order.payment ? ` · ${order.payment} · ${order.area}` : ''}</span><span>{money(order.total)}</span><select aria-label={`Order ${order.id} status`} value={order.status} onChange={(event) => setShop((current) => ({ ...current, orders: current.orders.map((item) => item.id === order.id ? { ...item, status: event.target.value as ShopOrder['status'] } : item) }))}><option>Pending</option><option>Packed</option><option>Shipped</option><option>Delivered</option></select></div>)}</div></> : <><div className="shop-stats"><article><span>Products</span><strong>{shop.products.length}</strong></article><article><span>Orders</span><strong>{shop.orders.length}</strong></article><article><span>Pending</span><strong>{shop.orders.filter((order) => order.status === 'Pending').length}</strong></article><article><span>Low stock</span><strong>{shop.products.filter((product) => product.stock > 0 && product.stock <= 3).length}</strong></article></div><h2>Recent orders</h2><div className="shop-admin-table">{shop.orders.slice(0, 5).map((order) => <div key={order.id}><b>#{order.id} · {order.name}</b><span>{order.date}{order.payment ? ` · ${order.payment} · ${order.area}` : ''}</span><span>{money(order.total)}</span><span className="shop-status">{order.status}</span></div>)}</div></>}
      </section></div>
    </> : path.endsWith('/confirmation') ? <section className="shop-confirmation"><span className="shop-eyebrow">ORDER RECEIVED / DEMO</span><h1>Thank you.</h1><p>Your sample order #{new URLSearchParams(location.search).get('id')} has been placed.</p><p className="shop-demo-note">Demo only — nothing was sent.</p><div className="shop-actions"><Link className="shop-primary" to="/demo/shop">Continue shopping</Link><Link className="shop-secondary" to="/demo/shop/admin/orders">View in admin</Link></div><DemoEndCTA service="commerce" /></section>
    : path.endsWith('/category') ? <section className="shop-page shop-category-page" data-feature="shop-catalogue"><span className="shop-eyebrow">THE CATALOGUE / 02</span><h1>Find your next<br /><em>favourite.</em></h1><div className="shop-filters"><input aria-label="Search products" placeholder="Search products" value={search} onChange={(event) => setSearch(event.target.value)} /><select aria-label="Category" value={category} onChange={(event) => setCategory(event.target.value)}><option>All</option><option>Category A</option><option>Category B</option><option>Category C</option></select><select aria-label="Price range" value={priceRange} onChange={(event) => setPriceRange(event.target.value)}><option value="Any">Any price</option><option value="1500">Under ৳1,500</option><option value="2500">Under ৳2,500</option></select><select aria-label="Sort products" value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="price-up">Price ↑</option><option value="price-down">Price ↓</option><option value="newest">Newest</option></select><label className="shop-stock-filter"><input type="checkbox" checked={inStockOnly} onChange={(event) => setInStockOnly(event.target.checked)} /> In stock only</label></div><p className="shop-result-count">{products.length} products</p><div className="shop-product-grid">{products.map((product) => <Link className="shop-product-card" key={product.id} to={`/demo/shop/product?id=${product.id}`} onClick={() => setVariant({ size: 'M', colour: 'Sage', qty: 1 })}><div className="shop-product-art"><span>{product.stock === 0 ? 'OUT OF STOCK' : product.stock <= 3 ? 'LOW STOCK' : 'AVAILABLE'}</span><ProductArt id={product.id} /></div><div><b>{product.name}</b><small>{product.category} · {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</small><strong>{money(product.price)}</strong></div></Link>)}{!products.length && <p>No products match. <button className="shop-text-button" onClick={() => { setSearch(''); setCategory('All') }}>Clear filters</button></p>}</div></section>
    : path.endsWith('/checkout') ? <section className="shop-page" data-feature="shop-checkout"><span className="shop-eyebrow">CHECKOUT / 04</span><h1>Complete your order.</h1>{!cartLines.length ? <p>Your cart is empty. <Link to="/demo/shop/category">Browse products</Link></p> : <div className="shop-checkout"><form onSubmit={(event) => { event.preventDefault(); placeOrder() }}><h2>Delivery details</h2>{(['name','phone','email','address','city'] as const).map((field) => <label key={field}>{field[0].toUpperCase() + field.slice(1)}{field === 'address' ? <textarea required value={customer[field]} onChange={(event) => setCustomer({ ...customer, [field]: event.target.value })} /> : <input required={field !== 'email'} type={field === 'email' ? 'email' : 'text'} value={customer[field]} onChange={(event) => setCustomer({ ...customer, [field]: event.target.value })} />}</label>)}<label>Delivery area<select value={area} onChange={(event) => setArea(event.target.value as typeof area)}><option>Inside Dhaka</option><option>Outside Dhaka</option></select></label><h2>Payment method</h2><label className="shop-radio"><input type="radio" name="payment" checked={payment === 'Cash on delivery'} onChange={() => setPayment('Cash on delivery')} /> Cash on delivery</label><label className="shop-radio"><input type="radio" name="payment" checked={payment === 'bKash'} onChange={() => setPayment('bKash')} /> bKash</label><label className="shop-radio"><input type="radio" name="payment" checked={payment === 'Card'} onChange={() => setPayment('Card')} /> Card</label><small>Payment gateways are connected per client, subject to provider approval.</small><button className="shop-primary" type="submit">Place order</button></form><aside className="shop-order-summary"><h2>Order summary</h2><p>Subtotal <b>{money(subtotal)}</b></p><p>Delivery <b>{money(fee)}</b></p><hr /><p>Total <strong>{money(total)}</strong></p></aside></div>}</section>
    : path.endsWith('/cart') ? <section className="shop-page" data-feature="shop-cart"><span className="shop-eyebrow">YOUR CART / 03</span><h1>Review your selection.</h1>{!cartLines.length ? <div className="shop-empty"><p>Your cart is empty.</p><Link className="shop-primary" to="/demo/shop/category">Browse products</Link></div> : <div className="shop-cart-layout"><div>{cartLines.map((line) => <article className="shop-cart-line" key={`${line.productId}-${line.size}-${line.colour}`}><div className="shop-product-art"><ProductArt id={line.productId} /></div><div><b>{line.product.name}</b><small>{line.size} · {line.colour}</small><strong>{money(line.product.price)}</strong><div className="shop-qty"><button aria-label="Decrease quantity" onClick={() => updateQty(line, line.qty - 1)}><Minus size={14} /></button><span>{line.qty}</span><button aria-label="Increase quantity" onClick={() => updateQty(line, line.qty + 1)}><Plus size={14} /></button><button aria-label="Remove item" onClick={() => updateQty(line, 0)}><Trash2 size={14} /></button></div></div></article>)}</div><aside className="shop-order-summary"><h2>Order summary</h2><p>Subtotal <b>{money(subtotal)}</b></p><p>Delivery estimate <b>{money(fee)}</b></p><hr /><p>Total <strong>{money(total)}</strong></p><Link className="shop-primary" to="/demo/shop/checkout">Checkout <ArrowRight size={15} /></Link></aside></div>}</section>
    : path.endsWith('/product') ? <section className="shop-product-page" data-feature="shop-product"><div className="shop-product-art shop-product-art-large"><ProductArt id={selected?.id ?? 0} /></div><div><span className="shop-eyebrow">PRODUCT / 02</span>{selected ? <><h1>{selected.name}</h1><strong className="shop-price">{money(selected.price)}</strong><p>{selected.description}</p><p className="shop-stock">{selected.stock === 0 ? 'Out of stock' : selected.stock <= 3 ? `Only ${selected.stock} left` : 'In stock'}</p><label>Size<select value={variant.size} onChange={(event) => setVariant({ ...variant, size: event.target.value })}>{selected.sizes.map((size) => <option key={size}>{size}</option>)}</select></label><label>Colour<select value={variant.colour} onChange={(event) => setVariant({ ...variant, colour: event.target.value })}>{selected.colours.map((colour) => <option key={colour}>{colour}</option>)}</select></label><label>Quantity<input type="number" min="1" max={Math.max(1, selected.stock)} value={variant.qty} onChange={(event) => setVariant({ ...variant, qty: Math.max(1, Number(event.target.value)) })} /></label><button className="shop-primary" disabled={selected.stock < 1} onClick={() => addToCart(selected)}>Add to cart</button><button className="shop-secondary" onClick={() => setNotice('Demo only — nothing was sent.')}>Ask about this product</button></> : <><h1>Product not found.</h1><Link to="/demo/shop/category">Back to shop</Link></>}</div></section>
    : <><section className="shop-hero" data-feature="shop-banner"><span className="shop-eyebrow">A CONSIDERED COLLECTION / {new Date().getFullYear()}</span><h1>Objects for<br /><em>everyday living.</em></h1><p>Explore a thoughtful selection of pieces, made to fit your everyday.</p><Link className="shop-primary" to="/demo/shop/category">Explore collection <ArrowRight size={15} /></Link><span className="shop-hero-index">01 — 04</span></section><section className="shop-page" data-feature="shop-catalogue"><div className="shop-section-heading"><div><span className="shop-eyebrow">THE COLLECTION / 01</span><h2>Featured products</h2></div><Link to="/demo/shop/category">View all products <ArrowRight size={14} /></Link></div><div className="shop-product-grid">{shop.products.slice(0, 8).map((product) => <Link className="shop-product-card" key={product.id} to={`/demo/shop/product?id=${product.id}`} onClick={() => setVariant({ size: 'M', colour: 'Sage', qty: 1 })}><div className="shop-product-art"><span>{product.stock === 0 ? 'OUT OF STOCK' : product.stock <= 3 ? 'LOW STOCK' : 'AVAILABLE'}</span><ProductArt id={product.id} /></div><div><b>{product.name}</b><small>{product.category}</small><strong>{money(product.price)}</strong></div></Link>)}</div></section><section className="shop-page shop-demo-explainer" data-feature="shop-cart"><h2>A complete store experience.</h2><p>Product discovery, checkout and order management work together in one sample commerce flow.</p><Link to="/demo/shop/admin">Explore store admin <ArrowRight size={14} /></Link></section><section className="shop-page"><DemoEndCTA service="commerce" /></section></>}
    {footer}
  </main>
}
export default ShopDemo
