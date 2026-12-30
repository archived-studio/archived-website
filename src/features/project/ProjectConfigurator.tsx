import { serviceNames } from '../../config/services'
import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, CheckCircle2 } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { m } from 'framer-motion'
import './ProjectConfigurator.css'

type ServiceName =
  | 'Web Development'
  | 'E-commerce Solutions'
  | 'Custom Web Applications'
  | 'Integrations & Automation'

type PackageOption = {
  id: string
  name: string
  price: number
  priceLabel: string
  description: string
  features: string[]
  services: ServiceName[]
}

const serviceOptions: { name: ServiceName; description: string }[] = [
  { name: 'Web Development', description: 'Business websites, landing pages and professional digital presence.' },
  { name: 'E-commerce Solutions', description: 'Online stores, product catalogues, checkout and order management.' },
  { name: 'Custom Web Applications', description: 'Purpose-built dashboards, portals and business software.' },
  { name: 'Integrations & Automation', description: 'APIs, connected tools and automated business workflows.' },
]

const packageOptions: PackageOption[] = [
  {
    id: 'essential', name: 'Essential Website', price: 30000, priceLabel: '৳30,000',
    description: 'A focused, professional website that gives your business a clear digital home.',
    features: ['Up to 5 pages', 'Responsive design', 'Essential SEO foundations', '1–2 week estimated delivery'],
    services: ['Web Development'],
  },
  {
    id: 'commerce', name: 'Commerce Website', price: 65000, priceLabel: '৳65,000',
    description: 'A complete online store with the tools to sell products and manage orders.',
    features: ['Up to 8 pages and 30 products', 'Shopping cart and checkout', 'One payment gateway integration*', 'Product and order management', '3–5 week estimated delivery'],
    services: ['E-commerce Solutions'],
  },
  {
    id: 'custom', name: 'Custom Solutions', price: 100000, priceLabel: '৳100,000+',
    description: 'A discovery-led engagement for custom software, integrations and complex requirements.',
    features: ['Discovery-led scope', 'Custom workflows and dashboards', 'Integrations and automation', 'Timeline based on project scope'],
    services: ['Web Development', 'E-commerce Solutions', 'Custom Web Applications', 'Integrations & Automation'],
  },
]

// Add-on pricing is intentionally not hard-coded until ARCHIVED formally confirms rates.
const addOnOptions = [
  { id: 'extra-pages', label: 'Additional website pages', detail: 'Extend the site beyond the package page allowance.', services: ['Web Development', 'E-commerce Solutions', 'Custom Web Applications'] },
  { id: 'more-products', label: 'Additional product upload', detail: 'Add products beyond the included catalogue allowance.', services: ['E-commerce Solutions'] },
  { id: 'extra-gateway', label: 'Additional payment gateway', detail: 'Connect another supported payment provider.', services: ['E-commerce Solutions'] },
  { id: 'cms-blog', label: 'Blog or extended CMS', detail: 'Manage articles, content collections or additional content types.', services: ['Web Development', 'E-commerce Solutions', 'Custom Web Applications'] },
  { id: 'api-integration', label: 'Third-party API integration', detail: 'Connect external platforms, services or business tools.', services: ['Web Development', 'E-commerce Solutions', 'Custom Web Applications', 'Integrations & Automation'] },
  { id: 'automation', label: 'Workflow automation', detail: 'Reduce repetitive tasks with connected workflows.', services: ['Custom Web Applications', 'Integrations & Automation'] },
  { id: 'whatsapp', label: 'WhatsApp or notification integration', detail: 'Connect inquiry, order or notification workflows.', services: ['Web Development', 'E-commerce Solutions', 'Custom Web Applications', 'Integrations & Automation'] },
  { id: 'multilingual', label: 'Additional language', detail: 'Prepare the experience for another language.', services: ['Web Development', 'E-commerce Solutions', 'Custom Web Applications'] },
]

function ProjectConfigurator() {
  const location = useLocation()
  const navigate = useNavigate()
  const incomingService = (location.state as { service?: string } | null)?.service
  const validIncomingService = serviceOptions.some((item) => item.name === incomingService)
  const [service, setService] = useState<ServiceName | ''>(validIncomingService ? incomingService as ServiceName : '')
  const incomingPackage = (location.state as { packageId?: string } | null)?.packageId
  const validIncomingPackage = validIncomingService && packageOptions.some((item) => item.id === incomingPackage)
  const [packageId, setPackageId] = useState(validIncomingPackage ? (incomingPackage as string) : '')
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([])
  const [notes, setNotes] = useState('')
  const [step, setStep] = useState(validIncomingPackage ? 2 : validIncomingService ? 1 : 0)

  const availablePackages = useMemo(
    () => packageOptions.filter((item) => !service || item.services.includes(service)),
    [service],
  )
  const selectedPackage = packageOptions.find((item) => item.id === packageId)
  const availableAddOns = addOnOptions.filter((item) => !service || item.services.includes(service))
  const selectedAddOnLabels = availableAddOns.filter((item) => selectedAddOns.includes(item.id)).map((item) => item.label)

  function chooseService(value: ServiceName) {
    setService(value)
    setPackageId('')
    setSelectedAddOns([])
    setStep(1)
  }

  function toggleAddOn(id: string) {
    setSelectedAddOns((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  }

  function continueToContact() {
    if (!service || !selectedPackage) return
    navigate('/contact', {
      state: {
        service,
        projectConfig: {
          service,
          packageName: selectedPackage.name,
          packagePrice: selectedPackage.priceLabel,
          packageId: selectedPackage.id,
          addOns: selectedAddOnLabels,
          additionalNotes: notes.trim(),
          estimateLabel: selectedPackage.priceLabel,
        },
      },
    })
  }

  return (
    <div className="project-configurator">
      <div className="container">
        <header className="configurator-header">
          <span className="section-eyebrow">BUILD YOUR PROJECT <span>/</span> 01—03</span>
          <h1>Let's shape your<br /><span>next digital project.</span></h1>
          <p>Choose a direction, select a starting package and tell us what else you need. We'll review the details before confirming a final quote.</p>
          <div className="configurator-progress" aria-label={`Step ${step + 1} of 3`}>
            {['Service', 'Package', 'Add-ons'].map((label, index) => (
              <div className={`configurator-progress-step ${step >= index ? 'is-active' : ''}`} key={label} aria-current={step === index ? 'step' : undefined}>
                <span>{`0${index + 1}`}</span>{label}
              </div>
            ))}
          </div>
        </header>

        {step === 0 && (
          <m.section className="configurator-section" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <div className="configurator-section-heading">
              <span className="section-eyebrow">STEP 01 / SERVICE</span>
              <h2>What do you want to build?</h2>
              <p>Start with the capability that best describes your project.</p>
            </div>
            <div className="configurator-service-grid">
              {serviceOptions.map((item, index) => (
                <button className="configurator-choice-card" type="button" key={item.name} onClick={() => chooseService(item.name)}>
                  <span className="configurator-choice-number">0{index + 1}</span>
                  <strong>{serviceNames[item.name] ?? item.name}</strong>
                  <span>{item.description}</span>
                  <span className="configurator-choice-action">Choose service <ArrowRight size={15} /></span>
                </button>
              ))}
            </div>
          </m.section>
        )}

        {step === 1 && (
          <m.section className="configurator-section" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <div className="configurator-section-heading">
              <span className="section-eyebrow">STEP 02 / PACKAGE</span>
              <h2>Choose your starting point.</h2>
              <p>Selected service: <strong>{serviceNames[service]}</strong>. Choose a suitable package or a discovery-led custom engagement.</p>
            </div>
            <div className="configurator-package-grid">
              {availablePackages.map((item) => (
                <button type="button" key={item.id} className={`configurator-package-card ${packageId === item.id ? 'is-selected' : ''}`} onClick={() => setPackageId(item.id)} aria-pressed={packageId === item.id}>
                  <span className="configurator-choice-number">{item.id === 'essential' ? '01' : item.id === 'commerce' ? '02' : '03'} / PACKAGE</span>
                  <strong>{serviceNames[item.name] ?? item.name}</strong>
                  <span className="configurator-package-price">{item.priceLabel}</span>
                  <span className="configurator-package-description">{item.description}</span>
                  <span className="configurator-package-features">{item.features.map((feature) => <span key={feature}><Check size={14} />{feature}</span>)}</span>
                  <span className="configurator-select-indicator">{packageId === item.id ? <><CheckCircle2 size={16} /> Selected</> : 'Select package'}</span>
                </button>
              ))}
            </div>
            <div className="configurator-actions">
              <button className="configurator-back-button" type="button" onClick={() => setStep(0)}><ArrowLeft size={16} /> Change service</button>
              <button className="configurator-next-button" type="button" disabled={!packageId} onClick={() => setStep(2)}>Continue to add-ons <ArrowRight size={16} /></button>
            </div>
          </m.section>
        )}

        {step === 2 && selectedPackage && (
          <m.section className="configurator-section" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <div className="configurator-section-heading">
              <span className="section-eyebrow">STEP 03 / CUSTOMIZE</span>
              <h2>Anything else to include?</h2>
              <p>Select any additional requirements. We'll confirm availability, scope and pricing with you before work begins.</p>
            </div>
            <div className="configurator-addons-layout">
              <div className="configurator-addon-list">
                {availableAddOns.map((item) => (
                  <label className={`configurator-addon ${selectedAddOns.includes(item.id) ? 'is-selected' : ''}`} key={item.id}>
                    <input type="checkbox" checked={selectedAddOns.includes(item.id)} onChange={() => toggleAddOn(item.id)} />
                    <span className="configurator-addon-check"><Check size={14} /></span>
                    <span className="configurator-addon-copy"><strong>{item.label}</strong><small>{item.detail}</small></span>
                    <span className="configurator-addon-quote">Custom quote</span>
                  </label>
                ))}
                <label className="configurator-notes-field">
                  <span>Other requirements <small>Optional</small></span>
                  <textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={4} placeholder="Describe any other features, integrations or requirements..." />
                </label>
              </div>
              <aside className="configurator-summary">
                <span className="section-eyebrow">YOUR PROJECT</span>
                <h3>Project summary</h3>
                <div><small>Service</small><strong>{serviceNames[service]}</strong></div>
                <div><small>Package</small><strong>{selectedPackage.name}</strong></div>
                <div><small>Starting price</small><strong>{selectedPackage.priceLabel}</strong></div>
                <div><small>Additional requirements</small><strong>{selectedAddOnLabels.length ? selectedAddOnLabels.length : 'None selected'}</strong></div>
                <p>Add-ons and custom requirements are quoted after reviewing the scope. The package price is a starting price, not a final quotation.</p>
                <button type="button" className="configurator-next-button" onClick={continueToContact}>Continue to inquiry <ArrowRight size={16} /></button>
              </aside>
            </div>
            <div className="configurator-actions configurator-actions-back">
              <button className="configurator-back-button" type="button" onClick={() => setStep(1)}><ArrowLeft size={16} /> Change package</button>
            </div>
          </m.section>
        )}
        <div className="configurator-footer-note">* Payment gateway integration is subject to provider eligibility, approval and third-party fees. Final scope and pricing are confirmed after discussion.</div>
      </div>
    </div>
  )
}

export default ProjectConfigurator
