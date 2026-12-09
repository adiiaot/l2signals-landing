import Link from 'next/link'

const CARD = { background: 'rgb(var(--surface-overlay-rgb))', border: '1px solid var(--glass-border)' } as const

const SIGNAL_FIELDS = [
  { k: 'Direction', d: 'Long or short, with the strategy that produced the setup.' },
  { k: 'Order type', d: 'Market or pending — and the exact limits, because they are not interchangeable.' },
  { k: 'Entry', d: 'The price or conditions the setup is valid at.' },
  { k: 'Stop-loss', d: 'The invalidation level. Widening it changes the trade.' },
  { k: 'Take-profit', d: 'The reference target, plus the applicable partial and breakeven guidance.' },
  { k: 'Expiry', d: 'The daily close window: signals do not carry into the next trading day.' },
]

const FACTS = [
  {
    k: '4,483',
    label: 'trades in a five-year study',
    d: '50.8% WR · +0.45R per trade · PF 1.93 across 2022–2026. BACK-TESTED on broker data — not a live result and not a promise.',
    tag: 'BACK-TESTED',
  },
  { k: '21:00 UTC', label: 'intraday cutoff', d: 'Intraday trades exit and unfilled orders expire by the end of the trading day.', tag: '' },
  { k: 'XAU/USD', label: 'one instrument', d: 'Three distinct research desks, each with its own horizon and evidence state.', tag: '' },
]

export default function SignalsSpotlight() {
  return (
    <section id="signals" className="max-w-6xl mx-auto px-4 py-6 scroll-mt-20 scroll-reveal">
      <div className="grid gap-3 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="card">
          <p className="text-[10px] sm:text-[11px] tracking-[0.16em] text-accent-gold uppercase">
            One product of the business · private · by invitation
          </p>
          <h2 className="text-lg sm:text-xl font-bold mt-1">L2 Signals — private trade setups, shared with invited members</h2>
          <p className="text-xs sm:text-sm text-text-secondary mt-3 leading-relaxed">
            The Intraday desk is the signal engine the business built and runs. It evaluates rule-based XAU/USD
            setups and publishes explicit order levels. The wider system also has a slower Swing desk and a
            pre-release Print research desk; each uses a different clock and carries its own evidence status.
          </p>
          <p className="text-xs sm:text-sm text-text-secondary mt-3 leading-relaxed">
            Membership is access to a private service. It is not a managed account, a copy-trading product or a
            transfer of the software, and it is not offered to the public. You place the orders, choose the size
            and keep control of your funds. The written access terms define what membership includes; this
            product overview does not imply that every research desk is part of every access period.
          </p>

          <div className="grid gap-2 sm:grid-cols-2 mt-4">
            {[
              { t: 'Strategy stack', d: 'EMA bounce, opening-range breakout and trend continuation, with direction-aware routing.' },
              { t: 'One order type per setup', d: 'Each setup states market or pending, with the exact entry, stop and target.' },
              { t: 'Published exit playbook', d: 'At +1R: take partial, move to breakeven, let the rest run to target. When the target is under 1R, the card says exit at target instead.' },
              { t: 'Engine-measured record', d: 'Official outcomes come from the engine and market data, never from a member’s broker balance.' },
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
              See the published record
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
              <li>• A request is answered by a person, not an automated sign-up</li>
              <li>• The written risk disclosure and terms are accepted before any payment</li>
              <li>• Consent is recorded with the date, time and document versions</li>
              <li>• Fees and periods are shown on the payment page after that acceptance</li>
              <li>• No automatic renewal; access is personal and cannot be resold</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  )
}
