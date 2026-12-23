import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Unlike the site's ScrollToTop, this also reacts to ?id= changes. */
function DemoScrollToTop() {
  const { pathname, search } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, search])

  return null
}

export default DemoScrollToTop
