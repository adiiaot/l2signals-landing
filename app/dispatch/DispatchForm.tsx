'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { ArrowRight, Check, Loader2 } from 'lucide-react'
import { DISPATCH_CONSENT_WORDING, DISPATCH_PRIVACY_LINE } from '@/lib/dispatch/wording'

const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || 'https://app.l2signals.com').replace(/\/$/, '')
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function DispatchForm() {
  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState<'pending' | 'already' | null>(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('confirmed') !== '1') return
    params.delete('confirmed')
    const query = params.toString()
    window.history.replaceState({}, '', `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`)
  }, [])

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    if (!firstName.trim()) return setError('Enter your first name.')
    if (!EMAIL_RE.test(email.trim())) return setError('Enter a valid email address.')
    if (!consent) return setError('Tick the box so we can email you.')
    setBusy(true)
    try {
      const response = await fetch('/api/dispatch/subscribe', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ firstName: firstName.trim(), email: email.trim().toLowerCase(), consent: true, interests: [], company: honeypot }),
      })
      const data = (await response.json().catch(() => null)) as { ok?: boolean; state?: string; error?: string } | null
      if (!response.ok || !data?.ok) {
        setError(data?.error || 'Something went wrong. Try again in a moment.')
        return
      }
      setDone(data.state === 'already' ? 'already' : 'pending')
    } catch {
      setError('We could not reach the server. Check your connection and try again.')
    } finally {
      setBusy(false)
    }
  }

  if (done) {
    return (
      <div className="rounded-2xl border p-5" style={{ borderColor: 'var(--glass-border)', background: 'rgb(var(--surface-raised-rgb) / 0.75)' }}>
        <h2 className="text-lg font-bold">{done === 'already' ? 'You are already on the list.' : 'Check your inbox to confirm.'}</h2>
        <p className="mt-2 text-sm text-text-secondary leading-relaxed">
          {done === 'already'
            ? 'That address is already subscribed to L2 Dispatch.'
            : 'We sent a confirmation link. You are not subscribed until you open it and click the link.'}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border p-5 sm:p-6 space-y-4" style={{ borderColor: 'var(--glass-border)', background: 'rgb(var(--surface-raised-rgb) / 0.75)' }}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          First name
          <input
            value={firstName}
            onChange={(event) => setFirstName(event.target.value)}
            autoComplete="given-name"
            className="mt-1.5 w-full rounded-xl border px-3 py-3 text-base bg-surface-overlay min-h-[48px]"
            style={{ borderColor: 'var(--glass-border)' }}
          />
        </label>
        <label className="block text-sm font-medium">
          Email address
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            className="mt-1.5 w-full rounded-xl border px-3 py-3 text-base bg-surface-overlay min-h-[48px]"
            style={{ borderColor: 'var(--glass-border)' }}
          />
        </label>
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="dispatch-company">Company</label>
        <input id="dispatch-company" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} />
      </div>
      <label className="flex items-start gap-2.5 text-xs sm:text-sm text-text-secondary leading-relaxed">
        <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} className="mt-1 h-4 w-4 accent-accent-gold" />
        <span>
          {DISPATCH_CONSENT_WORDING}{' '}
          <a href={`${APP_URL}/legal/privacy`} className="text-accent-gold underline underline-offset-2">Privacy policy</a>.
        </span>
      </label>
      {error && <p className="text-sm text-status-loss" role="alert">{error}</p>}
      <button type="submit" disabled={busy} className="btn-primary rounded-full px-6 min-h-[48px] text-sm w-full sm:w-auto">
        {busy ? <><Loader2 className="w-4 h-4 animate-spin" aria-hidden /> Sending…</> : <>Subscribe <ArrowRight className="w-4 h-4" aria-hidden /></>}
      </button>
      <p className="text-xs text-text-muted">{DISPATCH_PRIVACY_LINE}</p>
    </form>
  )
}
