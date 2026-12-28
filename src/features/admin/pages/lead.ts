export const isOpen = (l: { source?: string; status: string }) => !!l.source && l.source !== 'website' && !['converted', 'not-interested', 'archived'].includes(l.status)
