import type { Kind } from '../services/store'

export interface FieldDef { key: string; label: string; type?: string; options?: string[]; optional?: boolean }
export interface Module { title: string; one: string; fields: FieldDef[]; filters: string[]; search: string[]; columns: string[]; date?: string }

export const services = ['Web Development', 'E-commerce Solutions', 'Custom Web Applications', 'Integrations & Automation', 'Not sure yet']
export const inquiryStatuses = ['new', 'contacted', 'qualified', 'proposal-sent', 'converted', 'archived']
const notes: FieldDef = { key: 'notes', label: 'Internal notes', type: 'textarea', optional: true }
const name: FieldDef = { key: 'name', label: 'Name' }

export const modules: Record<Kind, Module> = {
  inquiries: {
    title: 'Inquiries', one: 'inquiry', date: 'created_at', search: ['name', 'email', 'company'], filters: ['status', 'website_type', 'starred'], columns: ['name', 'website_type', 'status', 'created_at'],
    fields: [name, { key: 'email', label: 'Email' }, { key: 'company', label: 'Company' }, { key: 'website_type', label: 'Service', options: services }, { key: 'budget', label: 'Budget' }, { key: 'timeline', label: 'Timeline' }, { key: 'message', label: 'Message' }, { key: 'created_at', label: 'Submitted' }, { key: 'starred', label: 'Saved' }, { key: 'status', label: 'Status', options: inquiryStatuses }, notes],
  },
  clients: {
    title: 'Clients', one: 'client', date: 'created_at', search: ['name', 'company', 'email'], filters: ['active'], columns: ['name', 'company', 'active', 'created_at'],
    fields: [name, { key: 'company', label: 'Company', optional: true }, { key: 'email', label: 'Email', type: 'email' }, { key: 'phone', label: 'Phone', type: 'tel', optional: true }, { key: 'active', label: 'Active client', type: 'checkbox' }, notes],
  },
  projects: {
    title: 'Projects', one: 'project', date: 'start', search: ['name', 'service'], filters: ['status', 'service'], columns: ['name', 'clientId', 'value', 'status', 'progress', 'due'],
    fields: [name, { key: 'clientId', label: 'Client' }, { key: 'service', label: 'Service', options: services }, { key: 'status', label: 'Status', options: ['planning', 'in-progress', 'review', 'completed', 'on-hold'] }, { key: 'value', label: 'Value (BDT)', type: 'number' }, { key: 'start', label: 'Start date', type: 'date' }, { key: 'due', label: 'Expected delivery', type: 'date' }, { key: 'progress', label: 'Progress (%)', type: 'number' }, notes],
  },
}
