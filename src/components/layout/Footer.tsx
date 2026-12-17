import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { socialLinks } from '../../config/socialLinks'
import './Footer.css'

const CURRENT_YEAR = new Date().getFullYear()

const footerLinks = [
  { label: 'Home', path: '/' },
  { label: 'Work', path: '/work' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
  { label: 'Privacy Policy', path: '/privacy-policy' },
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

        <div className="footer-social">
          <span className="footer-label">CONNECT WITH US</span>

          <div className="footer-social-links">
            {socialLinks.map(({ label, value, href, Icon, external }) => (
              <a
                key={label}
                href={href}
                {...(external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                aria-label={`${label}: ${value}`}
              >
                <Icon size={17} aria-hidden="true" />
                <span>{value}</span>
                <ArrowUpRight size={12} className="footer-social-arrow" />
              </a>
            ))}
          </div>
        </div>


      </div>

      <div className="footer-bottom container">
        <span>© {CURRENT_YEAR} ARCHIVED.</span>
        <span>Independent Digital Engineering Studio</span>
        <span>Designed with intention.</span>
      </div>
    </footer>
  )
}

export default Footer
