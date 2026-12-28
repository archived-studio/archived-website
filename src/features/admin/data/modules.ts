import type { Kind } from '../services/store'

export interface FieldDef { key: string; label: string; type?: string; options?: string[]; optional?: boolean }
export interface Module { title: string; one: string; fields: FieldDef[]; filters: string[]; search: string[]; columns: string[]; date?: string }

export const services = ['Web Development', 'E-commerce Solutions', 'Custom Web Applications', 'Integrations & Automation', 'Not sure yet']
export const inquiryStatuses = ['new', 'contacted', 'follow-up', 'final-follow-up', 'interested', 'proposal-sent', 'converted', 'not-interested', 'archived']
export const sources = ['website', 'email', 'phone', 'whatsapp', 'social', 'referral']
const notes: FieldDef = { key: 'notes', label: 'Internal notes', type: 'textarea', optional: true }
const name: FieldDef = { key: 'name', label: 'Name' }

export const modules: Record<Kind, Module> = {
  inquiries: {
    title: 'Inquiries', one: 'inquiry', date: 'created_at', search: ['name', 'email', 'company'], filters: ['status', 'source', 'starred'], columns: ['name', 'source', 'status', 'follow_up_on', 'created_at'],
    fields: [name, { key: 'email', label: 'Email', type: 'email', optional: true }, { key: 'phone', label: 'Phone / WhatsApp', type: 'tel', optional: true }, { key: 'source', label: 'Source', options: sources }, { key: 'follow_up_on', label: 'Next follow-up', type: 'date', optional: true }, { key: 'company', label: 'Company', optional: true }, { key: 'website_type', label: 'Service', options: services }, { key: 'budget', label: 'Budget' }, { key: 'timeline', label: 'Timeline' }, { key: 'message', label: 'Message', type: 'textarea', optional: true }, { key: 'created_at', label: 'Submitted' }, { key: 'starred', label: 'Saved' }, { key: 'status', label: 'Status', options: inquiryStatuses }, notes],
  },
  clients: {
    title: 'Clients', one: 'client', date: 'created_at', search: ['name', 'company', 'email'], filters: ['active'], columns: ['name', 'company', 'active', 'created_at'],
    fields: [name, { key: 'company', label: 'Company', optional: true }, { key: 'email', label: 'Email', type: 'email', optional: true }, { key: 'phone', label: 'Phone', type: 'tel', optional: true }, { key: 'active', label: 'Active client', type: 'checkbox' }, notes],
  },
  projects: {
    title: 'Projects', one: 'project', date: 'start', search: ['name', 'service'], filters: ['status', 'service'], columns: ['name', 'clientId', 'value', 'status', 'progress', 'due'],
    fields: [name, { key: 'clientId', label: 'Client' }, { key: 'service', label: 'Service', options: services }, { key: 'status', label: 'Status', options: ['planning', 'in-progress', 'review', 'completed', 'on-hold'] }, { key: 'value', label: 'Value (BDT)', type: 'number' }, ...['domain', 'hosting', 'database', 'other'].map((c) => ({ key: `cost_${c}`, label: `${c[0].toUpperCase()}${c.slice(1)} cost (BDT)`, type: 'number' })), { key: 'start', label: 'Start date', type: 'date' }, { key: 'due', label: 'Expected delivery', type: 'date' }, { key: 'progress', label: 'Progress (%)', type: 'number' }, notes],
  },
}
