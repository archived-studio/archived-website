import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

function DemoBackToTop() {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const update = () => setShown(window.scrollY > 400)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  const goUp = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  return shown ? <button type="button" className="demo-to-top" onClick={goUp} aria-label="Back to top"><ArrowUp size={18} /></button> : null
}

export default DemoBackToTop
