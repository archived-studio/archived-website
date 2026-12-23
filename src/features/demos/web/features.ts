import type { DemoFeaturePages } from '../shared/guide'

const features: DemoFeaturePages = {
  home: [
    { id: 'sticky-cta', title: 'Always-available action', text: 'A compact call-to-action stays available after the main header scrolls away.' },
    { id: 'home-hero', title: 'Clear first impression', text: 'A focused headline and supporting copy explain what the business does straight away.' },
    { id: 'home-actions', title: 'Visible next steps', text: 'Primary actions make it easy to book a call or explore the services.' },
    { id: 'home-trust', title: 'Trust signals', text: 'Short reassurance points answer common concerns before a visitor gets in touch.' },
    { id: 'home-services', title: 'Service previews', text: 'A small selection of services helps visitors understand the offer quickly.' },
    { id: 'home-testimonial', title: 'Customer feedback', text: 'One concise testimonial adds a human proof point without distracting from the page.' },
  ],
  services: [
    { id: 'sticky-cta', title: 'Always-available action', text: 'A compact call-to-action stays available after the main header scrolls away.' },
    { id: 'services-list', title: 'Scannable service cards', text: 'Each service has a short description and a direct path to ask a question.' },
    { id: 'services-faq', title: 'Expandable answers', text: 'Visitors can open the questions they care about without leaving the page.' },
  ],
  about: [
    { id: 'sticky-cta', title: 'Always-available action', text: 'A compact call-to-action stays available after the main header scrolls away.' },
    { id: 'about-intro', title: 'Business story', text: 'A short introduction gives the business room to explain its approach.' },
    { id: 'about-values', title: 'Working principles', text: 'A simple set of values communicates how the team works.' },
    { id: 'about-team', title: 'Team section', text: 'A consistent team layout can introduce the people behind the service.' },
    { id: 'about-numbers', title: 'Key numbers', text: 'Useful business facts are easy to scan in a compact grid.' },
  ],
  contact: [
    { id: 'sticky-cta', title: 'Always-available action', text: 'A compact call-to-action stays available after the main header scrolls away.' },
    { id: 'contact-info', title: 'Contact options', text: 'Hours and contact methods are grouped together so visitors know how to reach the business.' },
    { id: 'contact-form', title: 'Validated enquiry form', text: 'The form checks required details locally and shows a demo-only confirmation.' },
  ],
}

export default features
