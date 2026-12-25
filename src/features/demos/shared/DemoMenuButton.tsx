import { Menu, X } from 'lucide-react'

type Props = { open: boolean; controls: string; onClick: () => void }

/** Phone navigation toggle shared by the sample sites. */
function DemoMenuButton({ open, controls, onClick }: Props) {
  return (
    <button type="button" className="demo-site-menu" aria-label={open ? 'Close site menu' : 'Open site menu'} aria-expanded={open} aria-controls={controls} onClick={onClick}>
      {open ? <X size={20} /> : <Menu size={20} />}
    </button>
  )
}

export default DemoMenuButton
