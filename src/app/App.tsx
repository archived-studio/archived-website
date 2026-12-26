import { LazyMotion } from 'framer-motion'
import { RouterProvider, type createBrowserRouter } from 'react-router-dom'

const loadMotion = () => import('./motionFeatures').then((mod) => mod.default)

function App({ router }: { router: ReturnType<typeof createBrowserRouter> }) {
  return (
    <LazyMotion features={loadMotion} strict>
      <RouterProvider router={router} />
    </LazyMotion>
  )
}

export default App
