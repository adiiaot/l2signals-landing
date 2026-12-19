import Link from 'next/link'

const CARD = { background: 'rgb(var(--surface-overlay-rgb))', border: '1px solid var(--glass-border)' } as const

const SIGNAL_FIELDS = [
  { k: 'Direction', d: 'Long or short, with the strategy.' },
  { k: 'Order type', d: 'Market or pending.' },
  { k: 'Entry', d: 'The price or condition the setup is valid at.' },
  { k: 'Stop-loss', d: 'The invalidation level.' },
  { k: 'Take-profit', d: 'Target and exit guidance.' },
  { k: 'Expiry', d: '21:00 UTC close; no carry into the next day.' },
]

const FACTS = [
  {
    k: '15M',
    label: 'intraday timeframe',
    d: 'Built on 15-minute broker bars.',
    tag: 'INTRADAY',
  },
  { k: '21:00 UTC', label: 'intraday cutoff', d: 'Open trades close and unfilled orders expire.', tag: '' },
  { k: 'XAU/USD', label: 'one instrument', d: 'Intraday, swing and print desks.', tag: '' },
]

export default function SignalsSpotlight() {
  return (
    <section id="signals" className="max-w-6xl mx-auto px-4 py-6 scroll-mt-20 scroll-reveal">
      <div className="grid gap-3 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="card">
          <p className="text-[10px] sm:text-[11px] tracking-[0.16em] text-accent-gold uppercase">
            Private · by invitation
          </p>
          <h2 className="text-lg sm:text-xl font-bold mt-1">Private XAU/USD setups for invited members</h2>
          <p className="text-xs sm:text-sm text-text-secondary mt-3 leading-relaxed">
            The Intraday desk publishes rule-based XAU/USD setups with entry, stop and target. The Swing and Print
            desks cover slower trends and scheduled macro releases.
          </p>
          <p className="text-xs sm:text-sm text-text-secondary mt-3 leading-relaxed">
            You place every order and choose your size. Membership is access to the service, not a managed account.
          </p>

          <div className="grid gap-2 sm:grid-cols-2 mt-4">
            {[
              { t: 'Strategy stack', d: 'EMA bounce, opening-range breakout and trend continuation.' },
              { t: 'One order per setup', d: 'Market or pending, with exact entry, stop and target.' },
              { t: 'Exit guidance', d: 'Partial and breakeven rules are shown on each setup.' },
              { t: 'Measured record', d: 'Outcomes come from engine signals and market data.' },
            ].map((item) => (
              <div key={item.t} className="rounded-xl p-3" style={CARD}>
                <p className="text-[11px] font-semibold">{item.t}</p>
                <p className="text-[10px] text-text-muted mt-1 leading-relaxed">{item.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl p-3" style={{ background: 'rgb(var(--accent-gold-rgb) / 0.06)', border: '1px solid rgb(var(--accent-gold-rgb) / 0.18)' }}>
            <p className="text-[10px] tracking-[0.14em] uppercase text-accent-gold">What every setup states</p>
            <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
              {SIGNAL_FIELDS.map((field) => (
                <p key={field.k} className="text-[11px] text-text-secondary leading-relaxed">
                  <span className="font-semibold text-text-primary">{field.k}:</span> {field.d}
                </p>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap gap-2 mt-4">
            <a
              href="mailto:l2signalslab@gmail.com?subject=L2%20Signals%20invitation%20request"
              className="btn-primary rounded-full px-5 py-2.5 text-xs justify-center"
            >
              Request an invite
            </a>
            <Link href="#proof" className="btn-secondary rounded-full px-5 py-2.5 text-xs justify-center">
              Live record
            </Link>
            <Link href="/pay" className="btn-secondary rounded-full px-5 py-2.5 text-xs justify-center">
              Already invited? Activate access
            </Link>
          </div>
        </div>

        <aside className="space-y-3">
          <div className="card">
            <p className="text-[10px] tracking-[0.16em] uppercase text-text-muted">At a glance</p>
            <div className="mt-2 space-y-2">
              {FACTS.map((fact) => (
                <div key={fact.k} className="rounded-xl p-3" style={CARD}>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-lg font-bold font-mono text-accent-gold leading-none">{fact.k}</p>
                    {fact.tag && <span className="badge-info text-[9px]">{fact.tag}</span>}
                  </div>
                  <p className="text-[11px] font-semibold mt-1">{fact.label}</p>
                  <p className="text-[10px] text-text-muted mt-0.5 leading-relaxed">{fact.d}</p>
                </div>
              ))}
            </div>
            <Link href="#proof" className="mt-3 inline-block text-[11px] font-semibold text-accent-gold hover:underline">
              Open the live ledger →
            </Link>
          </div>

          <div className="card">
            <p className="text-[10px] tracking-[0.16em] uppercase text-text-muted">Access</p>
            <p className="text-sm font-bold mt-1">By invitation only</p>
            <ul className="mt-2 space-y-1 text-[11px] text-text-secondary leading-relaxed">
              <li>• Request by email; replies come from a person.</li>
              <li>• Terms and risk disclosure accepted before payment.</li>
              <li>• Fee shown on the payment page after acceptance.</li>
              <li>• No automatic renewal. Access is personal.</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  )
}
