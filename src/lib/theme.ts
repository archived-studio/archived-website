import { useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

function getInitialTheme(): Theme {
  try {
    return localStorage.getItem('archived-theme') === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

/** Used by Navbar and DemoBar. They never mount together, so reading on mount keeps them in sync. */
export function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    try {
      localStorage.setItem('archived-theme', theme)
    } catch {
      // Theme remains available for the current session.
    }
  }, [theme])

  return [theme, () => setTheme((current) => (current === 'light' ? 'dark' : 'light'))]
}
