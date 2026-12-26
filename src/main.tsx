import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router-dom'
import './index.css'
import App from './app/App.tsx'
import { routes } from './app/router.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App router={createBrowserRouter(routes)} />
  </StrictMode>
)

// Pre-rendered pages already contain HTML; every other page starts empty.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
