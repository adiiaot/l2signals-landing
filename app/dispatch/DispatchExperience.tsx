'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, Check, Loader2, MailCheck, ShieldCheck } from 'lucide-react'
import { DISPATCH_INTERESTS } from '@/lib/dispatch/interests'
import { DISPATCH_CONSENT_WORDING, DISPATCH_PRIVACY_LINE } from '@/lib/dispatch/wording'

/**
 * The L2 Dispatch signup.
 *
 * Client responsibilities are limited to what only the browser can do: hold the
 * draft, tell the visitor which field needs attention, and show the outcome. It
 * never decides a list, a tier or a status — the route owns all of that, and a
 * tampered request can only ever send a name, an address, an interest selection
 * and a ticked box.
 *
 * `company` is a honeypot: invisible to a person, invisible to a screen reader,
 * and left empty by every real submission.
 */

type Status = 'idle' | 'sending' | 'pending' | 'already'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

interface FieldError {
  field: 'firstName' | 'email' | 'consent' | 'interests'
  message: string
}

export default function DispatchExperience() {
  const [status, setStatus] = useState<Status>('idle')
  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [selected, setSelected] = useState<string[]>([])
  const [honeypot, setHoneypot] = useState('')
  const [fieldError, setFieldError] = useState<FieldError | null>(null)
  const [formError, setFormError] = useState<string | null>(null)
  const [message, setMessage] = useState('')
  const [confirmed, setConfirmed] = useState(false)

  /**
   * Brevo sends the visitor back to /dispatch?confirmed=1 after they click the
   * link. The parameter is stripped immediately so a reload — or a link shared
   * from the address bar — cannot replay a confirmation banner for someone else.
   */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('confirmed') !== '1') return

    setConfirmed(true)
    params.delete('confirmed')
    const query = params.toString()
    window.history.replaceState(
      {},
      '',
      `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`
    )
  }, [])

  function toggleInterest(id: string) {
    setSelected((current) => {
      if (id === 'all') return current.includes('all') ? [] : ['all']
      const withoutAll = current.filter((entry) => entry !== 'all')
      return withoutAll.includes(id)
        ? withoutAll.filter((entry) => entry !== id)
        : [...withoutAll, id]
    })
  }

  function errorFor(field: FieldError['field']): string | null {
    return fieldError?.field === field ? fieldError.message : null
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return

    setFormError(null)
    setFieldError(null)

    const name = firstName.replace(/\s+/g, ' ').trim()
    const address = email.trim().toLowerCase()

    if (!name) {
      setFieldError({ field: 'firstName', message: 'Enter your first name.' })
      return
    }
    if (!EMAIL_RE.test(address)) {
      setFieldError({ field: 'email', message: 'Enter a valid email address.' })
      return
    }
    if (!consent) {
      setFieldError({
        field: 'consent',
        message: 'Tick the box so we have your permission to email you.',
      })
      return
    }

    setStatus('sending')

    try {
      const response = await fetch('/api/dispatch/subscribe', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          firstName: name,
          email: address,
          consent: true,
          interests: selected,
          company: honeypot,
        }),
      })

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; state?: string; message?: string; error?: string; field?: string }
        | null

      if (!response.ok || !data?.ok) {
        const message =
          typeof data?.error === 'string' && data.error
            ? data.error
            : 'Something went wrong on our side. Try again in a moment.'

        if (
          data?.field === 'firstName' ||
          data?.field === 'email' ||
          data?.field === 'consent' ||
          data?.field === 'interests'
        ) {
          setFieldError({ field: data.field, message })
        } else {
          setFormError(message)
        }
        setStatus('idle')
        return
      }

      setMessage(typeof data.message === 'string' ? data.message : '')
      setStatus(data.state === 'already' ? 'already' : 'pending')
    } catch {
      setFormError('We could not reach the server. Check your connection and try again.')
      setStatus('idle')
    }
  }

  function reset() {
    setStatus('idle')
    setMessage('')
    setFormError(null)
    setFieldError(null)
  }

  return (
    <div className="dispatch-form-grid">
      <div>
        <h2 className="dispatch-heading">Join the letter.</h2>
        <p className="dispatch-sub">
          One email when there is something worth saying. Written by the desk, not a marketing
          sequence, and short enough to read on a phone.
        </p>

        <ul className="dispatch-includes">
          <li>
            <Check size={15} strokeWidth={2.4} aria-hidden="true" />
            <span>Desk notes on what the engine saw — including the setups it declined.</span>
          </li>
          <li>
            <Check size={15} strokeWidth={2.4} aria-hidden="true" />
            <span>Product releases for the EA, the indicator and the member app as they ship.</span>
          </li>
          <li>
            <Check size={15} strokeWidth={2.4} aria-hidden="true" />
            <span>Measured research, with the losing months left in.</span>
          </li>
          <li>
            <Check size={15} strokeWidth={2.4} aria-hidden="true" />
            <span>Business announcements: policy, access windows and terms.</span>
          </li>
        </ul>

        <p className="dispatch-aside-note">
          <strong>This is not a route into L2 Signals.</strong> Membership of the private product is
          by invitation only and is handled separately. Subscribing gives you the letter and nothing
          more.
        </p>
      </div>

      <div className="dispatch-form-panel">
        {confirmed && status === 'idle' ? (
          <div className="dispatch-confirmed" role="status" aria-live="polite">
            <span className="dispatch-confirmed__badge" aria-hidden="true">
              ✓
            </span>
            <div>
              <p className="dispatch-confirmed__title">You are confirmed.</p>
              <p className="dispatch-confirmed__body">
                Welcome to L2 Dispatch. The next letter will arrive in your inbox — you can
                unsubscribe from the footer of any email, and it takes one click.
              </p>
            </div>
          </div>
        ) : null}

        {status === 'pending' ? (
          <div className="dispatch-result" role="status" aria-live="polite">
            <span className="dispatch-result__icon" aria-hidden="true">
              <MailCheck size={20} strokeWidth={2} />
            </span>
            <h3 className="dispatch-result__title">Check your inbox — one click to confirm.</h3>
            <p className="dispatch-result__body">
              {message ||
                'We have sent a confirmation email. You are not on the list until you open it and click the link.'}
            </p>
            <ul className="dispatch-result__steps">
              <li>
                <span>01</span>
                <span>The email comes from L2 Signals | Dispatch, not from a newsletter platform.</span>
              </li>
              <li>
                <span>02</span>
                <span>If it has not arrived in a few minutes, check the spam folder before retrying.</span>
              </li>
              <li>
                <span>03</span>
                <span>Nothing else is sent until you confirm. No address is stored on our list before that click.</span>
              </li>
            </ul>
            <button type="button" className="dispatch-reset" onClick={reset}>
              Use a different address
            </button>
          </div>
        ) : status === 'already' ? (
          <div className="dispatch-result" role="status" aria-live="polite">
            <span className="dispatch-result__icon" aria-hidden="true">
              <ShieldCheck size={20} strokeWidth={2} />
            </span>
            <h3 className="dispatch-result__title">You are already on the list.</h3>
            <p className="dispatch-result__body">
              {message || 'That address is already subscribed to L2 Dispatch. Nothing else to do.'}
            </p>
            <button type="button" className="dispatch-reset" onClick={reset}>
              Add a different address
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <h2 className="dispatch-form-title">Subscribe to L2 Dispatch</h2>
            <p className="dispatch-form-hint">
              Double opt-in. You confirm by email before anything is added.
            </p>

            {formError ? (
              <p className="dispatch-alert" role="alert" style={{ marginTop: '1rem' }}>
                {formError}
              </p>
            ) : null}

            <div className="dispatch-field">
              <label className="dispatch-label" htmlFor="dispatch-first-name">
                First name
              </label>
              <input
                id="dispatch-first-name"
                className="dispatch-input"
                name="firstName"
                type="text"
                autoComplete="given-name"
                maxLength={80}
                value={firstName}
                onChange={(event) => {
                  setFirstName(event.target.value)
                  if (errorFor('firstName')) setFieldError(null)
                }}
                aria-invalid={errorFor('firstName') ? 'true' : undefined}
                aria-describedby={errorFor('firstName') ? 'dispatch-first-name-error' : undefined}
                required
              />
              {errorFor('firstName') ? (
                <p className="dispatch-field-error" id="dispatch-first-name-error">
                  {errorFor('firstName')}
                </p>
              ) : null}
            </div>

            <div className="dispatch-field">
              <label className="dispatch-label" htmlFor="dispatch-email">
                Email address
              </label>
              <input
                id="dispatch-email"
                className="dispatch-input"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
                maxLength={160}
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  if (errorFor('email')) setFieldError(null)
                }}
                aria-invalid={errorFor('email') ? 'true' : undefined}
                aria-describedby={errorFor('email') ? 'dispatch-email-error' : undefined}
                required
              />
              {errorFor('email') ? (
                <p className="dispatch-field-error" id="dispatch-email-error">
                  {errorFor('email')}
                </p>
              ) : null}
            </div>

            <fieldset className="dispatch-interests">
              <legend>
                What would you like to hear about?
                <span className="dispatch-label__optional">optional</span>
              </legend>
              {DISPATCH_INTERESTS.map((interest) => (
                <label className="dispatch-interest" key={interest.id} htmlFor={`dispatch-interest-${interest.id}`}>
                  <input
                    id={`dispatch-interest-${interest.id}`}
                    type="checkbox"
                    checked={selected.includes(interest.id)}
                    onChange={() => {
                      toggleInterest(interest.id)
                      if (errorFor('interests')) setFieldError(null)
                    }}
                  />
                  <span className="dispatch-interest__text">
                    <span className="dispatch-interest__label">{interest.label}</span>
                    <span className="dispatch-interest__desc">{interest.description}</span>
                  </span>
                </label>
              ))}
              <p className="dispatch-form-hint" style={{ marginTop: '0.5rem' }}>
                Leave all unticked and you will receive everything. Choosing “All L2 communications”
                overrides the individual options.
              </p>
            </fieldset>

            <label className="dispatch-consent" htmlFor="dispatch-consent">
              <input
                id="dispatch-consent"
                type="checkbox"
                checked={consent}
                onChange={(event) => {
                  setConsent(event.target.checked)
                  if (errorFor('consent')) setFieldError(null)
                }}
                aria-invalid={errorFor('consent') ? 'true' : undefined}
                aria-describedby={errorFor('consent') ? 'dispatch-consent-error' : undefined}
                required
              />
              <span className="dispatch-consent__text">
                {DISPATCH_CONSENT_WORDING}{' '}
                <a href="/privacy">Privacy policy</a>.
              </span>
            </label>
            {errorFor('consent') ? (
              <p className="dispatch-field-error" id="dispatch-consent-error" role="alert">
                {errorFor('consent')}
              </p>
            ) : null}

            <div className="dispatch-honeypot" aria-hidden="true">
              <label htmlFor="dispatch-company">Company</label>
              <input
                id="dispatch-company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(event) => setHoneypot(event.target.value)}
              />
            </div>

            <button type="submit" className="btn-primary dispatch-submit" disabled={status === 'sending'}>
              {status === 'sending' ? (
                <>
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                  Sending confirmation…
                </>
              ) : (
                <>
                  Subscribe
                  <ArrowRight size={16} aria-hidden="true" />
                </>
              )}
            </button>

            <p className="dispatch-note">{DISPATCH_PRIVACY_LINE}</p>
          </form>
        )}
      </div>
    </div>
  )
}
