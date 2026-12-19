const CARD = { background: 'rgb(var(--surface-overlay-rgb))', border: '1px solid var(--glass-border)' } as const

const RULES = [
  { t: 'What counts', d: 'Eligible signals with a final outcome: full target, +1R, loss or breakeven.' },
  { t: 'What does not count', d: 'Unfilled signals add no R. Cancelled signals are excluded with the reason.' },
  { t: 'Which month', d: 'By publication month in West Africa Time (UTC+1).' },
  { t: 'When it is final', d: 'A month is provisional until all eligible signals are resolved.' },
]

export default function Methodology() {
  return (
    <section id="methodology" className="max-w-6xl mx-auto px-4 py-6 scroll-mt-20 scroll-reveal">
      <div className="card">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-start">
          <div>
            <p className="text-[10px] sm:text-[11px] tracking-[0.16em] text-accent-gold uppercase">Methodology</p>
            <h2 className="text-lg sm:text-xl font-bold mt-1">How the record is measured</h2>
            <p className="text-xs sm:text-sm text-text-secondary mt-3 leading-relaxed">
              Official performance is calculated from engine outcomes and market data — not from a founder&apos;s
              or member&apos;s account.
            </p>
            <div className="mt-3 rounded-xl p-3 font-mono text-[11px] sm:text-xs text-accent-gold" style={CARD}>
              Monthly Net R = Σ official R outcomes of eligible signals attributed to the month
            </div>
            <p className="text-[11px] text-text-muted mt-3 leading-relaxed">
              Win rate uses decided signals. Profit factor is gross R won divided by gross R lost. Unfilled signals
              are shown separately.
            </p>
            <p className="text-[11px] text-text-muted mt-3 leading-relaxed">
              Full rules are in the Legal &amp; Trust Centre.
            </p>
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            {RULES.map((rule) => (
              <div key={rule.t} className="rounded-xl p-3" style={CARD}>
                <p className="text-[11px] font-semibold">{rule.t}</p>
                <p className="text-[10px] text-text-muted mt-1 leading-relaxed">{rule.d}</p>
              </div>
            ))}
            <div className="rounded-xl p-3 sm:col-span-2" style={{ background: 'rgb(var(--status-warn-rgb) / 0.06)', border: '1px solid rgb(var(--status-warn-rgb) / 0.2)' }}>
              <p className="text-[11px] font-semibold text-status-warn">Official record ≠ your account</p>
              <p className="text-[10px] text-text-secondary mt-1 leading-relaxed">
                Your entry, spread, size and broker can produce a different result.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
