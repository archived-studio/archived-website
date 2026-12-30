export type AppRecord = { id: number; title: string; client: string; status: 'Submitted' | 'Review' | 'Approved' | 'Done'; priority: 'Low' | 'Normal' | 'High'; date: string }
export const seedRecords: AppRecord[] = Array.from({ length: 40 }, (_, index) => ({
  id: 1024 + index,
  title: ['Website refresh', 'Quarterly report', 'Client onboarding', 'Inventory review', 'Campaign assets'][index % 5],
  client: index % 5 === 0 ? 'Client A' : ['Client A', 'Client B', 'Client C', 'Client D'][index % 4],
  status: (['Submitted', 'Review', 'Approved', 'Done'] as const)[index % 4],
  priority: (['Normal', 'High', 'Low'] as const)[index % 3],
  date: new Date(Date.now() - (index % 20) * 86400000).toISOString().slice(0, 10),
}))
