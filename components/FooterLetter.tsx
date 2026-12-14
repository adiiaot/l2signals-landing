'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

/**
 * The L2 Dispatch band that closes every page.
 *
 * It is a client component for one reason only: it has to know where it is. The
 * band is hidden on `/dispatch` itself, because a visitor who has just confirmed
 * an address should not be shown a second invitation to subscribe two screens
 * below the confirmation. Showing the same call to action twice on one page
 * reads as a template, not as a business.
 *
 * The form lives on `/dispatch` and nowhere else: one write path, one consent
 * record, one place where the rate limit, the honeypot and the list are decided.
 * This band only carries the link.
 */
export default function FooterLetter() {
  const pathname = usePathname() || ''

  if (pathname.startsWith('/dispatch')) return null

  return (
    <div className="max-w-6xl mx-auto px-4 pb-6">
      <div
        className="relative overflow-hidden rounded-2xl p-6 sm:p-8"
        style={{
          background:
            'linear-gradient(135deg, rgb(var(--accent-gold-rgb) / 0.16), rgb(var(--surface-raised-rgb)) 58%)',
          border: '1px solid rgb(var(--accent-gold-rgb) / 0.4)',
          boxShadow: '0 22px 50px -32px rgb(var(--accent-gold-rgb) / 0.75)',
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="min-w-0 flex-1">
            <p className="text-[10px] tracking-[0.22em] uppercase text-accent-gold">
              L2 Dispatch · the letter
            </p>
            <p className="mt-2 text-lg sm:text-xl font-bold text-text-primary leading-tight">
              Get the next letter in your inbox.
            </p>
            <p className="mt-1.5 text-xs sm:text-sm text-text-muted leading-relaxed max-w-xl">
              Desk notes, product releases and measured research. Free to join, confirmed by email, one
              click to leave.
            </p>
          </div>

          <Link
            href="/dispatch"
            className="btn-primary rounded-full px-7 py-3 text-sm font-semibold shrink-0 text-center"
          >
            Subscribe to the letter
          </Link>
        </div>
      </div>
    </div>
  )
}
