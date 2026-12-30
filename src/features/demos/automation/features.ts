import type { DemoFeaturePages } from '../shared/guide'

const features: DemoFeaturePages = {
  automation: [
    { id: 'flow-library', title: 'Stop repeating the same tasks', text: 'Switch routine jobs on once and let them run.' },
  ],
  run: [
    { id: 'flow-runner', title: 'Watch the work happen', text: 'See each step complete, from the inquiry to your team.' },
    { id: 'flow-failure', title: 'Problems do not go unnoticed', text: 'A failed step is retried, then your team is told.' },
  ],
  connections: [
    { id: 'flow-connections', title: 'Your tools work together', text: 'Information moves between services without copying it by hand.' },
  ],
  activity: [
    { id: 'flow-activity', title: 'Check what ran and when', text: 'Every run is listed with its result.' },
  ],
}

export default features
