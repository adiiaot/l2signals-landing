'use client'

import { useEffect, useState } from 'react'
import { TELEGRAM_SUPPORT_URL } from '@/lib/payments/links'

const TRACKS = [
  { key: 'app', label: 'Websites & mobile apps' },
  { key: 'system-built', label: 'Trading system — build one for me' },
  { key: 'system-code', label: 'Trading system — code my strategy' },
  { key: 'api', label: 'Signals API or integration' },
  { key: 'hire', label: 'Hiring or partnership' },
  { key: 'other', label: 'Something else' },
] as const

type TrackKey = (typeof TRACKS)[number]['key']

const VALID = new Set(TRACKS.map((t) => t.key))

function labelFor(key: string) {
  return TRACKS.find((track) => track.key === key)?.label || 'Something else'
}

export default function QuotePage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    telegram: '',
    type: 'app' as TrackKey,
    timeline: 'Flexible',
    budget: '',
    message: '',
  })
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('type') || ''
    if (VALID.has(requested as TrackKey)) {
      setForm((current) => ({ ...current, type: requested as TrackKey }))
    }
  }, [])

  const subject = `Quote request — ${labelFor(form.type)}`
  const bodyLines = [
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    form.telegram ? `Telegram: ${form.telegram}` : null,
    `Project: ${labelFor(form.type)}`,
    `Timeline: ${form.timeline}`,
    form.budget ? `Budget (optional): ${form.budget}` : null,
    '',
    'Details:',
    form.message,
  ].filter((line): line is string => line !== null)
  const mailto = `mailto:l2signalslab@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`

  return (
    <div className="editorial-page max-w-2xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <p className="text-[11px] tracking-[0.16em] uppercase text-accent-gold">Get a quote</p>
      <h1 className="mt-2 text-3xl sm:text-4xl font-bold leading-tight">Tell us what you need built.</h1>
      <p className="mt-3 text-sm sm:text-base text-text-secondary leading-relaxed">
        Fill this in and your email app opens with the details. We reply with a scope and price, usually within one business day.
      </p>

      <form
        className="mt-7 space-y-4"
        onSubmit={(event) => {
          event.preventDefault()
          window.location.href = mailto
          setSent(true)
        }}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium">
            Name
            <input
              required
              value={form.name}
              onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
              autoComplete="name"
              className="mt-1.5 w-full rounded-xl border px-3 py-3 text-base bg-surface-overlay min-h-[48px]"
              style={{ borderColor: 'var(--glass-border)' }}
            />
          </label>
          <label className="block text-sm font-medium">
            Email
            <input
              required
              type="email"
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
              autoComplete="email"
              className="mt-1.5 w-full rounded-xl border px-3 py-3 text-base bg-surface-overlay min-h-[48px]"
              style={{ borderColor: 'var(--glass-border)' }}
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium">
            Project
            <select
              value={form.type}
              onChange={(event) => setForm((current) => ({ ...current, type: event.target.value as TrackKey }))}
              className="mt-1.5 w-full rounded-xl border px-3 py-3 text-base bg-surface-overlay min-h-[48px]"
              style={{ borderColor: 'var(--glass-border)' }}
            >
              {TRACKS.map((track) => (
                <option key={track.key} value={track.key}>{track.label}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-medium">
            Timeline
            <select
              value={form.timeline}
              onChange={(event) => setForm((current) => ({ ...current, timeline: event.target.value }))}
              className="mt-1.5 w-full rounded-xl border px-3 py-3 text-base bg-surface-overlay min-h-[48px]"
              style={{ borderColor: 'var(--glass-border)' }}
            >
              <option>Flexible</option>
              <option>Within a month</option>
              <option>ASAP</option>
            </select>
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium">
            Telegram <span className="text-text-muted font-normal">(optional)</span>
            <input
              value={form.telegram}
              onChange={(event) => setForm((current) => ({ ...current, telegram: event.target.value }))}
              autoComplete="off"
              className="mt-1.5 w-full rounded-xl border px-3 py-3 text-base bg-surface-overlay min-h-[48px]"
              style={{ borderColor: 'var(--glass-border)' }}
            />
          </label>
          <label className="block text-sm font-medium">
            Budget <span className="text-text-muted font-normal">(optional)</span>
            <input
              value={form.budget}
              onChange={(event) => setForm((current) => ({ ...current, budget: event.target.value }))}
              autoComplete="off"
              className="mt-1.5 w-full rounded-xl border px-3 py-3 text-base bg-surface-overlay min-h-[48px]"
              style={{ borderColor: 'var(--glass-border)' }}
            />
          </label>
        </div>

        <label className="block text-sm font-medium">
          Details
          <textarea
            required
            rows={5}
            value={form.message}
            onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
            className="mt-1.5 w-full rounded-xl border px-3 py-3 text-base bg-surface-overlay min-h-[130px]"
            style={{ borderColor: 'var(--glass-border)' }}
            placeholder="What should it do, who uses it, and any deadline?"
          />
        </label>

        <div className="flex flex-col sm:flex-row gap-3">
          <button type="submit" className="btn-primary rounded-full px-6 min-h-[48px] text-sm">
            Send via email
          </button>
          <a href={TELEGRAM_SUPPORT_URL} target="_blank" rel="noopener" className="btn-secondary rounded-full px-6 min-h-[48px] text-sm inline-flex items-center justify-center">
            Message on Telegram
          </a>
        </div>
        {sent && <p className="text-sm text-status-win">Your email draft is ready. Send it and we will reply.</p>}
        <p className="text-xs text-text-muted">Sending means you agree to our terms and privacy policy, linked in the footer.</p>
      </form>
    </div>
  )
}
