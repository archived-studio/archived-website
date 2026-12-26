
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import { m, useReducedMotion } from 'framer-motion'
import './SelectedWork.css'

const technologies = [
  'React',
  'TypeScript',
  'Supabase',
  'PostgreSQL',
  'Tailwind CSS',
]

const capabilities = [
  'Product catalogue',
  'Admin CMS',
  'Customer inquiries',
]

type SelectedWorkProps = {
  /** 'page' renders the standalone /work page heading (h1) instead of the homepage section heading. */
  variant?: 'home' | 'page'
}

function SelectedWork({ variant = 'home' }: SelectedWorkProps) {
  const shouldReduceMotion = useReducedMotion()
  const isPage = variant === 'page'
  const Heading = isPage ? 'h1' : 'h2'
  const TitleTag = isPage ? 'h2' : 'h3'

  return (
    <section className={isPage ? 'work-section work-section-page' : 'work-section'} id="work">
      <div className="container">

        <m.div
          className="work-heading"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.7 }}
        >
          <div>
            <span className="section-eyebrow">
              SELECTED WORK <span>/</span> {isPage ? '01' : '02'}
            </span>

            <Heading>
              Built around
              <br />
              <span>real business needs.</span>
            </Heading>
          </div>

          <p>
            Practical digital solutions shaped around real business
            requirements, thoughtful design and purposeful engineering.
          </p>
        </m.div>

        <m.article
          className="project-card"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.8 }}
        >
          <a
            href="https://www.bd-collection.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="project-visual"
            aria-label="Visit the BD Collection website"
          >
            <div className="project-image-wrapper">
              <img
                src="/images/bd-collection-homepage-1200w.webp"
                srcSet="/images/bd-collection-homepage-640w.webp 640w, /images/bd-collection-homepage-1200w.webp 1200w"
                sizes="(max-width: 800px) 100vw, 772px"
                width={1900}
                height={946}
                alt="BD Collection fashion e-commerce storefront"
                className="project-image"
                loading={isPage ? 'eager' : 'lazy'}
              />

              <div className="project-image-overlay">
                <span>
                  VIEW LIVE WEBSITE
                  <ExternalLink size={15} />
                </span>
              </div>
            </div>

            <div className="project-image-caption">
              <span>BD COLLECTION — STOREFRONT</span>
              <span>2026</span>
            </div>
          </a>

          <div className="project-details">
            <div className="project-meta">
              <span>01 / CLIENT PROJECT</span>
              <span>FASHION & COMMERCE</span>
            </div>

            <div className="project-main-content">
              <span className="project-kicker">
                DIGITAL COMMERCE SYSTEM
              </span>

              <TitleTag>BD Collection</TitleTag>

              <p>
                A custom e-commerce platform built for a fashion
                business. The experience brings together product
                discovery, category navigation and customer inquiries,
                supported by an integrated admin system for managing
                products and storefront content.
              </p>

              <div className="project-capabilities">
                {capabilities.map((capability) => (
                  <span key={capability}>{capability}</span>
                ))}
              </div>

              <div className="project-tags">
                {technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>

            <div className="project-actions">
              <a
                href="https://www.bd-collection.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                Visit live website
                <ArrowUpRight size={17} />
              </a>

              <Link
                to="/work/bd-collection"
                className="project-secondary-link"
              >
                Explore case study
              </Link>
            </div>
          </div>
        </m.article>
      </div>
    </section>
  )
}

export default SelectedWork

