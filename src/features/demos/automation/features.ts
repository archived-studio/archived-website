import type { DemoFeaturePages } from '../shared/guide'

const features: DemoFeaturePages = {
  automation: [
    { id: 'flow-library', title: 'Workflow library', text: 'Reusable workflows connect common business events to practical actions.' },
  ],
  run: [
    { id: 'flow-runner', title: 'Visual workflow run', text: 'Submit a sample inquiry and watch each connected workflow step execute.' },
    { id: 'flow-failure', title: 'Error handling and retries', text: 'Simulate a failed step, observe retry attempts and review the resulting team alert.' },
  ],
  connections: [
    { id: 'flow-connections', title: 'Connected tools', text: 'Review the tools a workflow can connect to and distinguish connected services from available integrations.' },
  ],
  activity: [
    { id: 'flow-activity', title: 'Workflow activity log', text: 'Review successful and failed sample executions with their status and duration.' },
  ],
}

export default features
