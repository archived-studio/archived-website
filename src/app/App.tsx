import { LazyMotion } from 'framer-motion'
import { RouterProvider } from 'react-router-dom'
import { router } from './router'

const loadMotion = () => import('./motionFeatures').then((mod) => mod.default)

function App() {
  return (
    <LazyMotion features={loadMotion} strict>
      <RouterProvider router={router} />
    </LazyMotion>
  )
}

export default App