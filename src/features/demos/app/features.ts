import type { DemoFeaturePages } from '../shared/guide'

const features: DemoFeaturePages = {
  app: [
    { id: 'app-roles', title: 'Role-based access', text: 'Switch between Admin, Staff and Client views to explore role-aware navigation and actions.' },
  ],
  dashboard: [
    { id: 'app-overview', title: 'Live workspace overview', text: 'A dashboard brings key records, progress metrics and recent activity together.' },
  ],
  records: [
    { id: 'app-records', title: 'Searchable business records', text: 'Search, filter and review structured records, then open an individual record.' },
  ],
  reports: [
    { id: 'app-reports', title: 'Reports and data export', text: 'Review workspace summaries and export a local CSV sample.' },
  ],
  record: [
    { id: 'app-record-detail', title: 'Record detail and progress', text: 'Inspect an individual record, follow its progress and add an internal note.' },
  ],
}

export default features
