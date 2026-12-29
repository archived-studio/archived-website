import { today, words } from './lead'
import type { Filter } from './ListView'

export const choices = (label: string, values: string[], all = 'All', initial?: string): Filter =>
  ({ label, initial, options: [['all', all], ...[...new Set(values.filter(Boolean))].map((v): [string, string] => [v, words(v)])] })

export const followUp: Filter = { label: 'Follow-up', options: [['all', 'Any'], ['due', 'Due now'], ['upcoming', 'Upcoming'], ['none', 'Not set']] }
export const followUpValues = (date: string | null) => ['all', !date ? 'none' : date <= today() ? 'due' : 'upcoming']
