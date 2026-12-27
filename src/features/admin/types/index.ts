export type InquiryStatus = 'new' | 'contacted' | 'qualified' | 'proposal-sent' | 'converted' | 'archived'
export type ProjectStatus = 'planning' | 'in-progress' | 'review' | 'completed' | 'on-hold'
// Mirrors the public `inquiries` insert, plus admin fields
export interface Inquiry { id: string; name: string; email: string; company: string | null; website_type: string; budget: string; timeline: string; message: string; status: InquiryStatus; notes: string; starred: boolean; clientId: string | null; created_at: string }
export interface Client { id: string; name: string; email: string; active: boolean; company: string; phone: string; notes: string; created_at: string }
export interface Project { id: string; clientId: string; name: string; status: ProjectStatus; progress: number; due: string; service: string; value: number; start: string; notes: string }
export interface ActivityItem { id: string; text: string; date: string; ref?: string }
export interface AdminData { inquiries: Inquiry[]; clients: Client[]; projects: Project[]; activity: ActivityItem[] }
