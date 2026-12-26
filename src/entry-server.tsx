import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { createMemoryRouter } from 'react-router-dom'
import App from './app/App.tsx'
import { routes } from './app/router.tsx'

export async function render(url: string) {
  const router = createMemoryRouter(routes, { initialEntries: [url] })
  const { prelude } = await prerender(
    <StrictMode>
      <App router={router} />
    </StrictMode>,
    // Keep all content inline, so no extra inline scripts are needed (CSP).
    { progressiveChunkSize: Infinity, onError: (error) => { throw error } },
  )
  return new Response(prelude).text()
}
