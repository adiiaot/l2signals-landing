import type { Metadata } from 'next'
import Link from 'next/link'
import SignalsHero from '@/components/SignalsHero'
import DeskSection from '@/components/DeskSection'
import SignalsTechnology from '@/components/SignalsTechnology'
import SignalsDesks from '@/components/SignalsDesks'
import SignalsSpotlight from '@/components/SignalsSpotlight'
import ProofSection from '@/components/ProofSection'
import SignalsTrust from '@/components/SignalsTrust'
import Methodology from '@/components/Methodology'
import HowItWorks from '@/components/HowItWorks'
import Pricing from '@/components/Pricing'
import JsonLd from '@/components/JsonLd'
import { BUSINESS, RISK_NOTICE } from '@/data/business'

const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || 'https://app.l2signals.com').replace(/\/$/, '')
import { SIGNALS_DESCRIPTION, SIGNALS_STRUCTURED_DATA, SIGNALS_TITLE } from '@/lib/seo'

export const metadata: Metadata = {
  alternates: { canonical: '/signals' },
  title: SIGNALS_TITLE,
  description: SIGNALS_DESCRIPTION,
  openGraph: {
    title: SIGNALS_TITLE,
    description: SIGNALS_DESCRIPTION,
    url: '/signals',
    siteName: 'L2 Signals Services',
    type: 'website',
    images: [{ url: '/images/l2signals_cover_banner.jpg', alt: 'L2 Signals XAU/USD research product' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SIGNALS_TITLE,
    description: SIGNALS_DESCRIPTION,
    images: ['/images/l2signals_cover_banner.jpg'],
  },
}

export default function SignalsPage() {
  return (
    <div className="signals-page">
      <JsonLd data={SIGNALS_STRUCTURED_DATA} />
      <SignalsHero />
      <SignalsTechnology />
      <SignalsDesks />
      <SignalsSpotlight />
      <DeskSection />
      <ProofSection />
      <SignalsTrust />
      <Methodology />
      <HowItWorks />
      <Pricing />

      <section id="invite" className="max-w-6xl mx-auto px-4 py-6 scroll-mt-20 scroll-reveal">
        <div className="card">
          <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:items-center">
            <div>
              <p className="text-[10px] sm:text-[11px] tracking-[0.16em] text-accent-gold uppercase">Request an invitation</p>
              <h2 className="text-lg sm:text-xl font-bold mt-1">Written request, human answer</h2>
              <p className="text-xs sm:text-sm text-text-muted mt-2 leading-relaxed">
                Tell the business who you are, how you trade and what you want from the record. Invitations are
                considered individually — there is no queue, no countdown and no public sign-up. If an invitation
                is not offered, that is the answer; nothing is owed and no fee is taken.
              </p>
              <p className="text-[11px] text-text-muted mt-2 leading-relaxed">
                Already invited? Access is activated on the payment page, after the risk disclosure and terms are
                read and accepted.
              </p>
            </div>

            <div className="grid gap-2">
              <a
                href={`mailto:${BUSINESS.email}?subject=L2%20Signals%20invitation%20request`}
                className="btn-primary rounded-full px-5 py-2.5 text-xs justify-center break-all"
              >
                {BUSINESS.email}
              </a>
              <a
                href={BUSINESS.telegramSupport}
                target="_blank"
                rel="noopener"
                className="btn-secondary rounded-full px-5 py-2.5 text-xs justify-center"
              >
                Telegram — {BUSINESS.telegramSupportHandle}
              </a>
              <Link href="/pay" className="btn-secondary rounded-full px-5 py-2.5 text-xs justify-center">
                Already invited? Activate access
              </Link>
              <a href={APP_URL} target="_blank" rel="noopener" className="btn-primary rounded-full px-5 py-2.5 text-xs justify-center">
                Open L2 Signals App
              </a>
              <p className="text-[10px] text-text-muted leading-relaxed">
                No card details are handled by this site. Payments are processed by Paystack or verified by hand
                from a transaction hash or bank reference.
              </p>
            </div>
          </div>

          <p
            className="mt-4 rounded-xl p-3 text-[10px] sm:text-[11px] text-text-muted leading-relaxed"
            style={{ background: 'rgb(var(--status-warn-rgb) / 0.05)', border: '1px solid rgb(var(--status-warn-rgb) / 0.2)' }}
          >
            {RISK_NOTICE}
          </p>
        </div>
      </section>
    </div>
  )
}
