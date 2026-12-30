import type { DemoFeaturePages } from '../shared/guide'

const features: DemoFeaturePages = {
  app: [
    { id: 'app-roles', title: 'Everyone sees only their part', text: 'Clients, staff and admins get their own view, so private work stays private.' },
  ],
  dashboard: [
    { id: 'app-overview', title: 'Know what needs attention', text: 'Open one screen to see what is waiting, approved and finished.' },
  ],
  records: [
    { id: 'app-records', title: 'Find any job in seconds', text: 'Search and filter instead of digging through chats and paper.' },
  ],
  reports: [
    { id: 'app-reports', title: 'Answers without manual counting', text: 'See progress by status and download it for your accounts.' },
  ],
  record: [
    { id: 'app-record-detail', title: 'No more "where is my order?"', text: 'Each job shows its stage, notes and history in one place.' },
  ],
}

export default features
