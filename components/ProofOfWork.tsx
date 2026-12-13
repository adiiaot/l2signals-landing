import Link from 'next/link'
import { POSITIONING, RISK_NOTICE } from '../data/business'
import SystemAssembly from './SystemAssembly'

export default function ProofOfWork() {
  return (
    <section id="proof-of-work" className="max-w-6xl mx-auto px-4 py-6 scroll-mt-20 scroll-reveal">
      <div className="card">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-start">
          <div>
            <p className="text-[10px] sm:text-[11px] tracking-[0.16em] text-accent-gold uppercase">
              Proof of work · not a product pitch
            </p>
            <h2 className="text-lg sm:text-xl font-bold mt-1">
              We build the systems, then we run one of our own.
            </h2>
            <p className="text-xs sm:text-sm text-text-secondary mt-3 leading-relaxed">{POSITIONING}</p>
            <p className="text-xs sm:text-sm text-text-secondary mt-3 leading-relaxed">
              Access to L2 Signals is by invitation and is not open to the public. It is described here because a
              claim to build signal engines should be checkable, not because the business is selling subscriptions.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-2 mt-4">
              <Link href="/signals" className="btn-primary rounded-full px-5 py-2.5 text-xs justify-center">
                View L2 Signals
              </Link>
              <Link href="/services" className="btn-secondary rounded-full px-5 py-2.5 text-xs justify-center">
                See what we build for clients
              </Link>
              <Link href="/quote" className="btn-secondary rounded-full px-5 py-2.5 text-xs justify-center">
                Request a quote
              </Link>
            </div>
          </div>

          <div className="space-y-2">
            <SystemAssembly />
            <div
              className="rounded-xl p-3 sm:col-span-2 text-[10px] text-text-muted leading-relaxed"
              style={{ background: 'rgb(var(--status-warn-rgb) / 0.05)', border: '1px solid rgb(var(--status-warn-rgb) / 0.2)' }}
            >
              {RISK_NOTICE}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
