export type WorkflowRun = { id: number; workflow: string; status: 'Success' | 'Failed'; duration: string; date: string }
export const workflows = [
  { id: 'inquiry', name: 'New inquiry received', description: 'Save a lead, send an email and alert the team.', trigger: 'Website form submitted', actions: ['Save to database', 'Send email', 'Notify team', 'Update sheet'] },
  { id: 'order', name: 'New order placed', description: 'Prepare an invoice and notify the customer.', trigger: 'Order created', actions: ['Create invoice', 'Send customer email', 'Notify fulfilment'] },
  { id: 'report', name: 'Daily summary', description: 'Collect activity and send a daily overview.', trigger: 'Every weekday at 09:00', actions: ['Collect activity', 'Update report', 'Send summary'] },
]
export const seedRuns: WorkflowRun[] = Array.from({ length: 8 }, (_, index) => ({ id: index + 1, workflow: workflows[index % 3].name, status: index === 2 || index === 6 ? 'Failed' : 'Success', duration: `${(1.2 + index * 0.37).toFixed(1)}s`, date: `${new Date(Date.now() - (index + 1) * 86400000).toISOString().slice(0, 10)} 09:00` }))
