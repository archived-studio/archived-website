import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import './NotFoundPage.css'

function NotFoundPage() {
  return (
    <main className="not-found-page">
      <div className="container">
        <div className="not-found-content">
          <span className="not-found-eyebrow">ARCHIVED — PAGE NOT FOUND</span>

          <div className="not-found-number" aria-label="Error 404">
            404<span>.</span>
          </div>

          <h1>This page doesn't exist.</h1>

          <p>
            The page you're looking for may have moved, been removed,
            or the address may be incorrect.
          </p>

          <div className="not-found-actions">
            <Link to="/" className="not-found-home">
              <ArrowLeft size={16} />
              Back to home
            </Link>

            <Link to="/contact" className="not-found-contact">
              Contact us
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <div className="not-found-footer">
          <span>YOUR BUSINESS. OUR DIGITAL EXPERTISE.</span>
          <span>ARCHIVED — ARCHIVED DIGITAL SOLUTIONS</span>
        </div>
      </div>
    </main>
  )
}

export default NotFoundPage
