import { Armchair, BedDouble, Coffee, Flame, Flower, Flower2, Frame, Lamp, LayoutGrid, Package, RectangleHorizontal, Soup } from 'lucide-react'

/** Generated artwork in the same style as the service previews: no photos needed. Order follows seed product ids. */
const icons = [Flower2, Coffee, Soup, Flower, Armchair, BedDouble, RectangleHorizontal, LayoutGrid, Flame, Frame, Lamp, Package]

function ProductArt({ id }: { id: number }) {
  const Icon = icons[id - 1] ?? Package
  return <Icon className="shop-art-icon" strokeWidth={1.25} aria-hidden="true" />
}

export default ProductArt
