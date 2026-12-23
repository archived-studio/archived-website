export type AppRecord = { id: number; title: string; client: string; status: 'Submitted' | 'Review' | 'Approved' | 'Done'; priority: 'Low' | 'Normal' | 'High'; date: string }
export const seedRecords: AppRecord[] = Array.from({ length: 40 }, (_, index) => ({
  id: 1024 + index,
  title: ['Website refresh', 'Quarterly report', 'Client onboarding', 'Inventory review', 'Campaign assets'][index % 5],
  client: index % 5 === 0 ? 'Client A' : `Client ${String.fromCharCode(65 + (index % 4))}`,
  status: (['Submitted', 'Review', 'Approved', 'Done'] as const)[index % 4],
  priority: (['Normal', 'High', 'Low'] as const)[index % 3],
  date: `2026-12-${String(23 - (index % 20)).padStart(2, '0')}`,
}))
