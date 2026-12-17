import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import ScrollToTop from '../components/layout/ScrollToTop'
import RouteMeta from '../seo/RouteMeta'

function MainLayout() {
  return (
    <>
      <ScrollToTop />
      <RouteMeta />
      <Navbar />
      <main>
        {/* min-height keeps the footer from jumping up while a page downloads */}
        <Suspense fallback={<div style={{ minHeight: '100vh' }} aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}

export default MainLayout
