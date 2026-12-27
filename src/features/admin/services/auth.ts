import { useSyncExternalStore } from 'react'
import { createClient, type Session, type SupabaseClient } from '@supabase/supabase-js'

// The archived-admin project only. The public inquiry client is separate.
const url = import.meta.env.VITE_ADMIN_SUPABASE_URL
const key = import.meta.env.VITE_ADMIN_SUPABASE_PUBLISHABLE_KEY
const adminId = import.meta.env.VITE_ADMIN_USER_ID

export interface AuthState { status: 'loading' | 'signed-out' | 'signed-in' | 'unconfigured'; email: string; name: string }
const loading: AuthState = { status: 'loading', email: '', name: '' }
let state = loading
let client: SupabaseClient | null = null
const listeners = new Set<() => void>()
const set = (status: AuthState['status'], email = '', name = '') => { state = { status, email, name: name || 'Administrator' }; listeners.forEach((l) => l()) }

function apply(session: Session | null) {
  if (session && session.user.id === adminId) return set('signed-in', session.user.email, String(session.user.user_metadata.name ?? ''))
  set('signed-out')
  // Drop any other account. Deferred: Supabase calls must not run inside its auth callback.
  if (session) setTimeout(() => void client?.auth.signOut({ scope: 'local' }))
}

/** Browser only: never runs during SSR or pre-rendering. */
function start() {
  if (client || state.status === 'unconfigured') return
  if (!url || !key || !adminId) return set('unconfigured')
  client = createClient(url, key, { auth: { storageKey: 'archived-admin-auth', detectSessionInUrl: window.location.pathname === '/admin/reset-password' } })
  client.auth.onAuthStateChange((_event, session) => apply(session))
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  start()
  return () => { listeners.delete(listener) }
}
export const useAuth = () => useSyncExternalStore(subscribe, () => state, () => loading)

export const getClient = () => client

/** Returns an error message, or an empty string on success. */
export async function signIn(email: string, password: string) {
  if (!client) return 'Admin login is not configured.'
  try {
    const { data, error } = await client.auth.signInWithPassword({ email, password })
    if (error) return error.status === 400 ? 'Incorrect email or password.' : 'Could not log in. Try again shortly.'
    if (data.user.id !== adminId) {
      await client.auth.signOut({ scope: 'local' })
      return 'This account does not have admin access.'
    }
    return ''
  } catch {
    return 'Could not reach the server. Check your connection.'
  }
}

/** Each returns an error message, or an empty string on success. */
export async function sendReset(email: string) {
  if (!client) return 'Admin login is not configured.'
  const { error } = await client.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/admin/reset-password` })
  return error ? (error.status === 429 ? 'Too many requests. Try again later.' : 'Could not send the email. Try again.') : ''
}

export async function setPassword(password: string, repeat: string) {
  if (password.length < 8) return 'Use at least 8 characters.'
  if (password !== repeat) return 'The new passwords do not match.'
  const result = await client?.auth.updateUser({ password })
  return !result ? 'Not signed in.' : result.error?.message ?? ''
}

export async function changePassword(current: string, password: string, repeat: string) {
  const check = await client?.auth.signInWithPassword({ email: state.email, password: current })
  return !check || check.error ? 'Current password is incorrect.' : setPassword(password, repeat)
}

export async function saveName(name: string) {
  const result = await client?.auth.updateUser({ data: { name } })
  return !result || result.error ? 'Name not saved. Try again.' : ''
}

export async function signOut() {
  const result = await client?.auth.signOut({ scope: 'local' })
  if (result?.error) window.alert('Logout may not have completed. Check your connection.')
}
