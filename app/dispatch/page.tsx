import type { Metadata } from 'next'
import Link from 'next/link'
import { DISPATCH_CONSENT_WORDING, DISPATCH_PRIVACY_LINE } from '@/lib/dispatch/wording'
import DispatchForm from './DispatchForm'

export const metadata: Metadata = {
  alternates: { canonical: '/dispatch' },
  title: 'L2 Dispatch — the L2 Signals letter',
  description:
    'Desk notes, product releases and measured research from L2 Signals Services. Double opt-in, one email, unsubscribe in one click.',
}

export default function DispatchPage({ searchParams }: { searchParams?: { confirmed?: string | string[] } }) {
  const raw = searchParams?.confirmed
  const confirmed = Array.isArray(raw) ? raw.includes('1') : raw === '1'

  return (
    <div className="editorial-page max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      {confirmed ? (
        <div role="status">
          <p className="text-[11px] tracking-[0.16em] uppercase text-accent-gold">L2 Dispatch</p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-bold leading-tight">You are on the list.</h1>
          <p className="mt-3 text-base text-text-secondary">Your address is confirmed. The next letter will arrive in your inbox.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/" className="btn-primary rounded-full px-6 min-h-[48px] text-sm">Back to l2signals.com</Link>
            <Link href="/dispatch" className="btn-secondary rounded-full px-6 min-h-[48px] text-sm">Read about the letter</Link>
          </div>
        </div>
      ) : (
        <>
          <p className="text-[11px] tracking-[0.16em] uppercase text-accent-gold">L2 Dispatch</p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-bold leading-tight">Stay close to the work.</h1>
          <p className="mt-3 text-base sm:text-lg text-text-secondary leading-relaxed max-w-2xl">
            Occasional notes on what we build, what we test and what we ship. One email at a time.
          </p>
          <div className="mt-8">
            <DispatchForm />
          </div>
          <details className="mt-6 rounded-2xl border p-4" style={{ borderColor: 'var(--glass-border)', background: 'rgb(var(--surface-raised-rgb) / 0.5)' }}>
            <summary className="cursor-pointer list-none text-sm font-semibold min-h-[32px] flex items-center justify-between gap-3">
              Consent and privacy details
              <span className="text-text-muted" aria-hidden>+</span>
            </summary>
            <div className="mt-3 space-y-2 text-xs sm:text-sm text-text-secondary leading-relaxed">
              <p>{DISPATCH_CONSENT_WORDING}</p>
              <p>{DISPATCH_PRIVACY_LINE}</p>
              <p>Double opt-in: you confirm by email before your address is added. Every email includes a one-click unsubscribe.</p>
            </div>
          </details>
        </>
      )}
    </div>
  )
}
