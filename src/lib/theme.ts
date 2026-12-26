import { useEffect, useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'

const readTheme = (): Theme =>
  document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}

/** Current site theme. Pre-rendered HTML is always light, then this updates. */
export function useSiteTheme(): Theme {
  return useSyncExternalStore(subscribe, readTheme, () => 'light')
}

export function useTheme(): [Theme, () => void] {
  const theme = useSiteTheme()

  useEffect(() => {
    document.documentElement.style.colorScheme = theme
  }, [theme])

  const toggle = () => {
    const next: Theme = readTheme() === 'light' ? 'dark' : 'light'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('archived-theme', next)
    } catch {
      // Theme remains available for the current session.
    }
  }

  return [theme, toggle]
}
