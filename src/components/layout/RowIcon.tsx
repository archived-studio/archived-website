import type { LucideIcon } from 'lucide-react'

/** Decorative only: a soft tile, so it does not read as a link. */
function RowIcon({ icon: Icon }: { icon: LucideIcon }) {
  return <span className="row-icon" aria-hidden="true"><Icon size={18} /></span>
}

export default RowIcon
