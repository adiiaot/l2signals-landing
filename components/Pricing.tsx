import Link from 'next/link'

const CARD = { background: 'rgb(var(--surface-overlay-rgb))', border: '1px solid var(--glass-border)' } as const

const INCLUDED = [
  'Access to the private L2 Signals group for the paid period',
  'Intraday XAU/USD setups with direction, order type, entry, stop and target',
  'Trade-management and expiry instructions where applicable',
  'Access to the official monthly performance record',
]

const NOT_INCLUDED = [
  'Ownership of the software, strategy or brand',
  'A managed account or custody of your funds',
  'A guaranteed win rate, income or funding outcome',
  'A right to share, resell or redistribute signals',
]

export default function Pricing() {
  return (
    <section id="access" className="max-w-6xl mx-auto px-4 py-6 scroll-mt-20 scroll-reveal">
      <div className="card">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-start">
          <div>
            <p className="text-[10px] sm:text-[11px] tracking-[0.16em] text-accent-gold uppercase">Access</p>
            <h2 className="text-lg sm:text-xl font-bold mt-1">Private, by invitation</h2>
            <p className="text-xs sm:text-sm text-text-secondary mt-3 leading-relaxed">
              Access is offered to invited members. The fee, period and payment methods are shown on the payment
              page after you read the risk disclosure and accept the terms.
            </p>

            <div className="mt-3 rounded-xl p-3" style={{ background: 'rgb(var(--accent-gold-rgb) / 0.06)', border: '1px solid rgb(var(--accent-gold-rgb) / 0.18)' }}>
              <p className="text-[11px] font-semibold text-accent-gold">How to get access</p>
              <ol className="mt-1.5 space-y-1 text-[11px] text-text-secondary leading-relaxed list-decimal ml-4">
                <li>Request an invitation.</li>
                <li>Read and accept the Terms and Trading Risk Disclosure.</li>
                <li>The fee is shown; pay and receive your personal invite.</li>
              </ol>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-2 mt-4">
              <a
                href="mailto:l2signalslab@gmail.com?subject=L2%20Signals%20invitation%20request"
                className="btn-primary rounded-full px-6 py-2.5 text-xs justify-center"
              >
                Request an invite
              </a>
              <Link href="/pay" className="btn-secondary rounded-full px-6 py-2.5 text-xs justify-center">
                Already invited? Activate access
              </Link>
            </div>

            <p className="text-[10px] text-text-muted mt-3 leading-relaxed">
              No automatic renewal. A new payment is required for another period. Access activates after payment
              is verified.
            </p>
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            <div className="rounded-xl p-3" style={CARD}>
              <p className="text-[10px] tracking-[0.14em] uppercase text-accent-gold">What access includes</p>
              <ul className="mt-2 space-y-1.5 text-[11px] text-text-secondary leading-relaxed">
                {INCLUDED.map((item) => (
                  <li key={item} className="flex gap-2"><span className="text-accent-gold">•</span>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl p-3" style={CARD}>
              <p className="text-[10px] tracking-[0.14em] uppercase text-status-warn">What it does not include</p>
              <ul className="mt-2 space-y-1.5 text-[11px] text-text-secondary leading-relaxed">
                {NOT_INCLUDED.map((item) => (
                  <li key={item} className="flex gap-2"><span className="text-status-warn">•</span>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl p-3 sm:col-span-2" style={{ background: 'rgb(var(--accent-gold-rgb) / 0.06)', border: '1px solid rgb(var(--accent-gold-rgb) / 0.18)' }}>
              <p className="text-[11px] font-semibold text-accent-gold">Founding-member condition</p>
              <p className="text-[10px] text-text-secondary mt-1 leading-relaxed">
                One extra month of access if the official Net R for the first paid calendar month is below zero.
                One-time benefit, not a cash refund. Full conditions in the Founding Members Programme.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
