export const isOpen = (l: { source?: string; status: string }) => !!l.source && l.source !== 'website' && !['converted', 'not-interested', 'archived'].includes(l.status)

export const stages = ['new', 'contacted', 'follow-up', 'final-follow-up', 'interested', 'proposal-sent']
export const words = (s: string) => s.replaceAll('-', ' ').replace(/^./, (c) => c.toUpperCase())
export const today = () => new Date().toLocaleDateString('en-CA')
