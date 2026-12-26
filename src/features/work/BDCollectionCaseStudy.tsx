
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { m, useReducedMotion } from 'framer-motion'
import './BDCollectionCaseStudy.css'

const storefrontImages = [
  {
    src: '/images/sharp/bd-collection-homepage.webp',
    title: 'Storefront homepage',
    description:
      'The main storefront experience, featuring promotional content and product discovery.',
  },

  {
    src: '/images/sharp/bd-collection-storefront-categories.webp',
    title: 'Shop by category',
    description:
      'A structured category browsing experience that helps customers explore collections.',
  },
  {
    src: '/images/sharp/bd-collection-product-search.webp',
    title: 'Product discovery',
    description:
      'Search and discovery tools that help customers find products across the catalogue.',
  },

  {
    src: '/images/sharp/bd-collection-contact-page.webp',
    title: 'Contact and inquiries',
    description:
      'A direct communication experience for customers interested in the products.',
  },
]


const adminImages = [
  {
    src: '/images/sharp/bd-collection-admin-dashboard.webp',
    title: 'Administration dashboard',
    description:
      'A central overview of the store, bringing key management areas into one workspace.',
  },
  {
    src: '/images/sharp/bd-collection-homepage-management.webp',
    title: 'Homepage management',
    description:
      'Create, update and organize the promotional slides displayed on the storefront.',
  },
  {
    src: '/images/sharp/bd-collection-product-editor.webp',
    title: 'Product management',
    description:
      'Create and update product information through the administration interface.',
  },
  {
    src: '/images/sharp/bd-collection-category-editor.webp',
    title: 'Category management',
    description:
      'Organize product categories and maintain their information.',
  },
  {
    src: '/images/sharp/bd-collection-inquiry-management.webp',
    title: 'Customer inquiry management',
    description:
      'Review incoming customer inquiries and manage their status.',
  },
  {
    src: '/images/sharp/bd-collection-site-settings.webp',
    title: 'Store settings',
    description:
      'Manage storefront branding and business information.',
  },
]


const technologies = [
  'React 19',
  'TypeScript',
  'Supabase',
  'PostgreSQL',
  'Tailwind CSS',
  'TanStack Router',
  'Framer Motion',
  'Vercel',
]

function ScreenshotGrid({
  images,
}: {
  images: {
    src: string
    title: string
    description: string
  }[]
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className="case-screenshot-grid">
      {images.map((image, index) => (
        <m.figure
          className="case-screenshot"
          key={image.src}
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 24 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.55,
            delay: shouldReduceMotion ? 0 : index * 0.06,
          }}
        >
          <a
            href={image.src}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open screenshot: ${image.title}`}
          >
            <img
              src={image.src.replace('.webp', '-1200w.webp')}
              srcSet={`${image.src.replace('.webp', '-640w.webp')} 640w, ${image.src.replace('.webp', '-1200w.webp')} 1200w`}
              sizes="(max-width: 800px) 100vw, 600px"
              width={1800}
              height={897}
              alt={image.title}
              loading="lazy"
            />

            <span className="case-image-open">
              <ExternalLink size={16} />
            </span>
          </a>

          <figcaption>
            <h3>{image.title}</h3>
            <p>{image.description}</p>
          </figcaption>
        </m.figure>
      ))}
    </div>
  )
}

function BDCollectionCaseStudy() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className="case-study-page">
      {/* Hero */}

      <section className="case-hero">
        <div className="case-container">

          <Link to="/work" className="case-back-link">
            <ArrowLeft size={16} />
            Back to selected work
          </Link>

          <m.div
            className="case-hero-content"
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: 28 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.7,
            }}
          >
            <span className="case-eyebrow">
              CLIENT PROJECT / 01
            </span>

            <h1>
              BD Collection<span>.</span>
            </h1>

            <p className="case-hero-description">
              A custom commerce experience, built for a fashion business.
            </p>

            <div className="case-hero-actions">
              <a
                href="https://www.bd-collection.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="case-primary-link"
              >
                Visit live website
                <ArrowUpRight size={17} />
              </a>

              <span className="case-project-type">
                FASHION E-COMMERCE
              </span>
            </div>
          </m.div>

          <m.div
            className="case-hero-image"
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: 30 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.8,
              delay: shouldReduceMotion ? 0 : 0.15,
            }}
          >
            <img
              src="/images/sharp/bd-collection-homepage-1200w.webp"
              srcSet="/images/sharp/bd-collection-homepage-640w.webp 640w, /images/sharp/bd-collection-homepage-1200w.webp 1200w"
              sizes="(max-width: 800px) 100vw, 772px"
              width={1900}
              height={946}
              alt="BD Collection online fashion storefront"
            />
          </m.div>

          <div className="case-project-overview">
            <div>
              <span>PROJECT</span>
              <p>Custom fashion storefront</p>
            </div>

            <div>
              <span>DELIVERY</span>
              <p>Frontend + CMS</p>
            </div>

            <div>
              <span>PLATFORM</span>
              <p>Web application</p>
            </div>

            <div>
              <span>STATUS</span>
              <p>Live website</p>
            </div>
          </div>

        </div>
      </section>

      {/* Project introduction */}

      <section className="case-section case-introduction">
        <div className="case-container case-two-column">

          <div>
            <span className="case-eyebrow">
              01 / THE PROJECT
            </span>

            <h2>
              A storefront and a management system in one platform.
            </h2>
          </div>

          <div className="case-body-copy">
            <p>
              BD Collection is a fashion business that needed a digital
              storefront to present its products and help customers explore
              its collections.
            </p>

            <p>
              We developed a full-stack e-commerce platform with a
              customer-facing website and a custom administration system.
              The business can manage products, categories, homepage
              content, store branding and customer inquiries through
              one interface.
            </p>
          </div>

        </div>
      </section>

      {/* Storefront gallery */}

      <section className="case-section case-storefront">
        <div className="case-container">

          <div className="case-section-heading">
            <div>
              <span className="case-eyebrow">
                02 / CUSTOMER EXPERIENCE
              </span>

              <h2>The storefront</h2>
            </div>

            <p>
              A customer-facing experience designed around product
              discovery, clear navigation and direct communication.
            </p>
          </div>

          <ScreenshotGrid images={storefrontImages} />

        </div>
      </section>

      {/* Admin gallery */}

      <section className="case-section case-admin">
        <div className="case-container">

          <div className="case-section-heading">
            <div>
              <span className="case-eyebrow">
                03 / CONTENT MANAGEMENT
              </span>

              <h2>Behind the storefront</h2>
            </div>

            <p>
              A dedicated admin interface gives the business control
              over its store content and catalogue.
            </p>
          </div>

          <ScreenshotGrid images={adminImages} />

        </div>
      </section>

      {/* Features */}

      <section className="case-section case-capabilities">
        <div className="case-container">

          <span className="case-eyebrow">
            04 / WHAT WAS BUILT
          </span>

          <h2>One platform. Multiple responsibilities.</h2>


          <div className="case-feature-grid">

            <article>
              <span>01</span>
              <h3>Product catalogue</h3>
              <p>
                Create, edit and organize product information
                and maintain a structured catalogue for the storefront.
              </p>
            </article>

            <article>
              <span>02</span>
              <h3>Homepage content</h3>
              <p>
                Manage promotional hero slides, update their content
                and control the order in which they appear.
              </p>
            </article>

            <article>
              <span>03</span>
              <h3>Store identity</h3>
              <p>
                Maintain storefront branding and business information
                through the administration interface.
              </p>
            </article>

            <article>
              <span>04</span>
              <h3>Customer inquiries</h3>
              <p>
                Access incoming customer inquiries, review their details
                and manage their status from one place.
              </p>
            </article>

          </div>

        </div>
      </section>

      {/* Technology */}

      <section className="case-section case-technology">
        <div className="case-container case-two-column">

          <div>
            <span className="case-eyebrow">
              05 / ENGINEERING
            </span>

            <h2>The technology behind it.</h2>

            <p>
              Built with React and TypeScript, supported by Supabase
              and PostgreSQL for backend services and data management.
              The interface uses Tailwind CSS and Framer Motion,
              with Vercel for deployment.
            </p>
          </div>

          <div className="case-tech-list">
            {technologies.map((technology) => (
              <span key={technology}>
                {technology}
              </span>
            ))}
          </div>

        </div>
      </section>

      {/* Closing CTA */}

      <section className="case-ending">
        <div className="case-container">

          <span className="case-eyebrow">
            HAVE A PROJECT IN MIND?
          </span>

          <h2>Let's build something meaningful.</h2>

          <Link to="/contact" className="case-primary-link">
            Start a project
            <ArrowUpRight size={17} />
          </Link>

        </div>
      </section>

    </div>
  )
}

export default BDCollectionCaseStudy
