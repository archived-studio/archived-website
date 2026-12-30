import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from 'react'

export const Button = (props: ButtonHTMLAttributes<HTMLButtonElement>) => <button type="button" {...props} className={`adm-button ${props.className ?? ''}`} />
export const Field = ({ label, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string }) => <label className="adm-field">{label}<input {...props} /></label>
export const PageHeader = ({ title, note, actions }: { title: string; note?: string; actions?: ReactNode }) => <header className="adm-head"><div><h1>{title}</h1>{note && <p className="adm-muted">{note}</p>}</div>{actions && <div className="adm-tools">{actions}</div>}</header>
export const StatusBadge = ({ status }: { status: string }) => <span className={`adm-badge is-${status}`}>{status.replace('-', ' ')}</span>
export const EmptyState = ({ children }: { children: ReactNode }) => <div className="adm-panel adm-muted">{children}</div>
export const Panel = ({ title, icon, tone = '', children }: { title: string; icon?: ReactNode; tone?: string; children: ReactNode }) => <section className={`adm-panel ${tone}`}><h2>{icon && <span className="adm-chip">{icon}</span>}{title}</h2>{children}</section>
