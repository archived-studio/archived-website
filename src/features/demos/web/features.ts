import type { DemoFeaturePages } from '../shared/guide'

const features: DemoFeaturePages = {
  home: [
    { id: 'home-hero', title: 'Visitors know what you do', text: 'The first screen says what you offer and what to do next.' },
    { id: 'home-actions', title: 'More people get in touch', text: 'Quote and service buttons are where visitors look.' },
    { id: 'home-trust', title: 'Build confidence early', text: 'Short promises answer doubts before they are asked.' },
    { id: 'home-services', title: 'Show your main services', text: 'Visitors spot what they need and read more.' },
    { id: 'home-testimonial', title: 'Let customers vouch for you', text: 'A space for genuine reviews from your clients.' },
  ],
  services: [
    { id: 'services-list', title: 'Easy to compare services', text: 'Each service is explained briefly with a way to ask.' },
    { id: 'services-faq', title: 'Fewer repeat phone calls', text: 'Common questions are answered before people ring you.' },
  ],
  about: [
    { id: 'about-intro', title: 'Tell people who you are', text: 'Your story makes the business feel real and approachable.' },
    { id: 'about-values', title: 'Explain how you work', text: 'Customers know what to expect from you.' },
    { id: 'about-team', title: 'Show the people behind it', text: 'Familiar faces make first contact easier.' },
    { id: 'about-numbers', title: 'Show your experience', text: 'A few true figures say more than long text.' },
  ],
  contact: [
    { id: 'contact-info', title: 'Reach you their way', text: 'Phone, email, hours and location sit together.' },
    { id: 'contact-form', title: 'Receive usable inquiries', text: 'The form checks details so you can reply.' },
  ],
}

export default features
