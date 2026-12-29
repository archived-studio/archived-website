import { sources } from '../data/modules'
import type { Inquiry } from '../types'
import { words } from './lead'

export default function LeadFields({ lead }: { lead?: Inquiry }) {
  return <>
    <h3>Contact</h3>
    <label className="adm-field">Name *<input name="name" required minLength={2} maxLength={100} defaultValue={lead?.name} /></label>
    <label className="adm-field">Company<input name="company" maxLength={120} defaultValue={lead?.company ?? ''} /></label>
    <label className="adm-field">Phone / WhatsApp<input name="phone" type="tel" defaultValue={lead?.phone} /></label>
    <label className="adm-field">Email<input name="email" type="email" defaultValue={lead?.email} /></label>
    <h3>Source and follow-up</h3>
    <label className="adm-field">Found through *<select name="source" defaultValue={lead?.source ?? 'phone'}>{sources.slice(1).map((s) => <option key={s} value={s}>{words(s)}</option>)}</select></label>
    <label className="adm-field">Next follow-up<input name="follow_up_on" type="date" defaultValue={lead?.follow_up_on ?? ''} /></label>
    <label className="adm-field adm-full">Notes<textarea name="notes" rows={4} maxLength={3000} defaultValue={lead?.notes} /></label>
  </>
}
