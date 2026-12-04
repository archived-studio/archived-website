
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import './Footer.css'

const footerLinks = [
  { label: 'Home', path: '/' },
  { label: 'Work', path: '/work' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
]

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main container">

        <div className="footer-intro">
          <Link to="/" className="footer-brand" aria-label="ARCHIVED home">
            <span>ARCHIVED<span className="brand-period">.</span></span>
          </Link>

          <p>
            Thoughtful design.
            <br />
            Purposeful engineering.
            <br />
            Digital experiences that matter.
          </p>

          <Link to="/contact" className="footer-contact-link">
            Start a conversation <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="footer-navigation">
          <span className="footer-label">EXPLORE</span>

          {footerLinks.map((link) => (
            <Link key={link.path} to={link.path}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="footer-details">
          <span className="footer-label">GET IN TOUCH</span>

          <Link to="/contact">
            Have a project in mind?
          </Link>

          <p>
            Let's discuss how we can
            build something meaningful.
          </p>
        </div>

      </div>

      <div className="footer-bottom container">
        <span>© {new Date().getFullYear()} ARCHIVED.</span>
        <span>Independent Digital Engineering Studio</span>
        <span>Designed with intention.</span>
      </div>
    </footer>
  )
}

export default Footer
