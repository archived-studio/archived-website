import { useEffect, useRef, type PointerEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'

type SheetProps = {
  title: string
  onClose: () => void
  /** Portal root from useDemoDevice(). */
  root: HTMLElement | null
  children: ReactNode
}

const focusable = 'a[href], button:not(:disabled), input, select, textarea, [tabindex]:not([tabindex="-1"])'

/** Shared sheet: scroll lock, focus trap, and closes by button, backdrop, Esc or swipe down. */
function Sheet({ title, onClose, root, children }: SheetProps) {
  const panel = useRef<HTMLDivElement>(null)
  const dragStart = useRef<number | null>(null)
  const close = useRef(onClose)

  useEffect(() => {
    close.current = onClose
  })

  useEffect(() => {
    if (!root) return
    const trigger = document.activeElement as HTMLElement | null
    const overflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    panel.current?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') return close.current()
      if (event.key !== 'Tab' || !panel.current) return
      const items = [...panel.current.querySelectorAll<HTMLElement>(focusable)]
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement
      if (event.shiftKey && (active === first || active === panel.current)) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first?.focus()
      }
    }
    document.addEventListener('keydown', onKey)

    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = overflow
      trigger?.focus({ preventScroll: true })
    }
  }, [root])

  const endDrag = (event: PointerEvent) => {
    if (dragStart.current !== null && event.clientY - dragStart.current > 60) onClose()
    dragStart.current = null
  }

  if (!root) return null

  return createPortal(
    <div className="demo-backdrop" onClick={(event) => event.target === event.currentTarget && onClose()}>
      <div className="demo-sheet" role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} ref={panel}>
        <div
          className="demo-sheet-handle"
          aria-hidden="true"
          onPointerDown={(event) => {
            dragStart.current = event.clientY
            event.currentTarget.setPointerCapture(event.pointerId)
          }}
          onPointerUp={endDrag}
        />
        <div className="demo-sheet-head">
          <p>{title}</p>
          <button type="button" className="demo-icon-button" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>,
    root,
  )
}

export default Sheet
