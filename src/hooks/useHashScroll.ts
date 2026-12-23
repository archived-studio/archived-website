import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useReducedMotion } from 'framer-motion'

const RETRY_EVERY_MS = 50
const GIVE_UP_AFTER_MS = 500

/**
 * Scrolls to the element named in the URL hash (e.g. /services#automation).
 *
 * - Waits one frame first, because ScrollToTop (in the parent layout) runs its
 *   effect after this page's effects and would otherwise undo the scroll.
 * - Retries briefly in case the target renders a moment later.
 * - Runs on every navigation (location.key), so clicking the same hash again works.
 */
export function useHashScroll(onArrive?: (element: HTMLElement) => void) {
  const location = useLocation()
  const shouldReduceMotion = useReducedMotion()
  const onArriveRef = useRef(onArrive)

  useEffect(() => {
    onArriveRef.current = onArrive
  }, [onArrive])

  useEffect(() => {
    const id = decodeURIComponent(location.hash.replace(/^#/, ''))
    if (!id) return

    let cancelled = false
    let timer = 0
    const startedAt = performance.now()

    const tryScroll = () => {
      if (cancelled) return
      const element = document.getElementById(id)
      if (element) {
        // Measure the layout position (offsetTop ignores the entrance animation's
        // translateY, which scrollIntoView would include) and keep scroll-margin-top.
        let top = 0
        for (let node: HTMLElement | null = element; node; node = node.offsetParent as HTMLElement | null) {
          top += node.offsetTop
        }
        const margin = parseFloat(getComputedStyle(element).scrollMarginTop) || 0
        // html has scroll-behavior: smooth, so always pass an explicit behaviour.
        window.scrollTo({ top: Math.max(0, top - margin), behavior: shouldReduceMotion ? 'auto' : 'smooth' })
        onArriveRef.current?.(element)
        return
      }
      if (performance.now() - startedAt < GIVE_UP_AFTER_MS) {
        timer = window.setTimeout(tryScroll, RETRY_EVERY_MS)
      }
    }

    const frame = window.requestAnimationFrame(tryScroll)
    return () => {
      cancelled = true
      window.cancelAnimationFrame(frame)
      window.clearTimeout(timer)
    }
  }, [location.key, location.hash, shouldReduceMotion])
}
