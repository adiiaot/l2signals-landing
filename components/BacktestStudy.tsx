import { RISK_NOTICE } from '../data/business'
import StudyChart from './StudyChart'

const CARD = { background: 'rgb(var(--surface-overlay-rgb))', border: '1px solid var(--glass-border)' } as const

// Measured by l2signal_web/scripts/e023-full-study.ts on the look-ahead-fixed
// backtester, live cadence, spread and slippage deducted, a full win credited its
// OWN target (TP 3.0R). Trend book only — the mean-reversion book was removed on
// 2026-12-02 because its measured edge turned out to be a look-ahead artifact.
const YEARS = [
  { y: '2022', n: '1,142', wr: '51.9%', pf: '1.98', r: '+0.46', net: '+531R' },
  { y: '2023', n: '1,231', wr: '48.0%', pf: '1.47', r: '+0.24', net: '+296R' },
  { y: '2024', n: '1,318', wr: '50.9%', pf: '1.71', r: '+0.35', net: '+459R' },
  { y: '2025', n: '1,385', wr: '52.5%', pf: '1.88', r: '+0.42', net: '+577R' },
  { y: '2026', n: '1,044', wr: '54.1%', pf: '2.12', r: '+0.50', net: '+523R' },
]

// Same figures as the table above, cumulative, for the chart. Kept beside the
// table rather than derived from it so a typo in one is visible in the other.
const STUDY_POINTS = [
  { label: '’22', netR: 531, cumulativeR: 531 },
  { label: '’23', netR: 296, cumulativeR: 827 },
  { label: '’24', netR: 459, cumulativeR: 1286 },
  { label: '’25', netR: 577, cumulativeR: 1863 },
  { label: '’26', netR: 523, cumulativeR: 2386 },
]

const POOLED = [
  { k: '6,120', label: 'trades studied' },
  { k: '51.4%', label: 'win rate on decided' },
  { k: '+0.39R', label: 'per trade' },
  { k: '5 yrs', label: '2022 → 2026' },
]

/**
 * The back-tested study, published separately from the live ledger.
 *
 * Everything here is back-test data. It is never combined with the live
 * execution ledger, and it is never presented as a live result or as a promise.
 *
 * The figures are what the CURRENT rule set produces when it is scored the way
 * the live ledger scores it: a full win pays the trade's own target (capped at
 * 3.0R) rather than a fixed number, and costs are deducted. That is why they are
 * lower than a fixed-payoff run of the same engine would report — and why they
 * are the ones worth publishing.
 */
export default function BacktestStudy() {
  return (
    <section id="backtest" className="max-w-6xl mx-auto px-4 py-6 scroll-mt-20 scroll-reveal">
      <div className="card">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-[10px] sm:text-[11px] tracking-[0.16em] text-accent-gold uppercase">
              Back-tested study · separate from the live ledger
            </p>
            <h2 className="text-lg sm:text-xl font-bold mt-1">Five years of broker data, replayed year by year</h2>
          </div>
          <span className="badge-info text-[9px]">BACK-TESTED — not a live result</span>
        </div>

        <p className="text-xs sm:text-sm text-text-secondary mt-3 leading-relaxed">
          The engine was replayed over native M15, H1, H4 and D1 data exported from a MetaTrader 5 broker feed
          (Exness, XAU/USD), January 2022 to November 2026 — a bear market, a two-year rally and two years of chop,
          with every year measured separately so a single good period cannot carry the result. Trades were taken at
          the same cadence the live engine uses (30-minute cooldown, eight a day), so what is counted is the daily
          working book rather than every setup the rules could theoretically fire.
        </p>

        <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
          {POOLED.map((item) => (
            <div key={item.k} className="rounded-xl p-2.5" style={CARD}>
              <p className="text-base font-bold font-mono text-accent-gold leading-none">{item.k}</p>
              <p className="text-[10px] text-text-muted mt-1">{item.label}</p>
            </div>
          ))}
        </div>

        <StudyChart points={STUDY_POINTS} />

        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-[11px] font-mono min-w-[560px]">
            <thead>
              <tr className="text-text-muted text-[10px] uppercase tracking-[0.1em]">
                <th className="text-left py-1.5">Year</th>
                <th className="text-right py-1.5">Trades</th>
                <th className="text-right py-1.5">Win rate</th>
                <th className="text-right py-1.5">Profit factor</th>
                <th className="text-right py-1.5">Avg R</th>
                <th className="text-right py-1.5">Net R</th>
              </tr>
            </thead>
            <tbody>
              {YEARS.map((row) => (
                <tr key={row.y} className="border-t" style={{ borderColor: 'var(--glass-border)' }}>
                  <td className="py-1.5 text-text-primary">{row.y}</td>
                  <td className="py-1.5 text-right text-text-secondary">{row.n}</td>
                  <td className="py-1.5 text-right text-text-secondary">{row.wr}</td>
                  <td className="py-1.5 text-right text-text-secondary">{row.pf}</td>
                  <td className="py-1.5 text-right text-accent-gold">{row.r}</td>
                  <td className="py-1.5 text-right text-text-secondary">{row.net}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-3 rounded-xl p-3" style={CARD}>
          <p className="text-[10px] uppercase tracking-[0.12em] text-text-muted mb-1.5">How these are measured</p>
          <ul className="text-[11px] text-text-secondary leading-relaxed space-y-1">
            <li>
              <span className="text-text-primary">A win pays its own target.</span> A full win is credited the R
              multiple the trade was actually planned for — with a 3.0R fallback/cap — not a fixed figure. A loss is −1.00R.
            </li>
            <li>
              <span className="text-text-primary">Costs are deducted.</span> $0.40 spread and $0.10 slippage come out
              of every entry. On 15-minute gold that is roughly a tenth of each unit of risk, and it is why the
              numbers are what they are.
            </li>
            <li>
              <span className="text-text-primary">Unfilled setups are not trades.</span> A pending order that never
              triggers is recorded and excluded from the win rate, never scored as a win.
            </li>
            <li>
              <span className="text-text-primary">One book.</span> The directional modules only: EMA bounce,
              opening-range breakout and trend continuation. A mean-reversion book was measured too, and removed on
              2026-12-02 — once the look-ahead bug was fixed its edge was gone, so it is not in these numbers.
            </li>
            <li>
              <span className="text-text-primary">Trend setups must agree with the daily.</span> A bounce or a
              continuation is refused when its direction fights the daily trend, because those setups were worth
              about −0.10R each across the record.
            </li>
          </ul>
        </div>

        <p className="text-[10px] text-text-muted mt-3 leading-relaxed">
          The measured record is 51.4% WR, +0.39R per trade and PF 1.81; no single break-even win rate is quoted
          because targets and realized outcomes vary. The bad stretches are long — the deepest drawdown was 68R in
          2025 and the longest run of losses was 56 trades — and all five years still finished
          positive in this historical sample, with 49 of 59 months positive. That does not remove drawdown risk: position size determines the actual
          account impact. The operating shape is long flat stretches, small average gains, and a drawdown deep enough
          to matter. The data is native
          history from a demo broker server — real bars and real cadence, but not an audited statement, and it has
          not been repeated on a live account. A fixed rule set applied to historical data cannot be reproduced on
          demand and does not predict the next month.
        </p>

        <p
          className="mt-3 rounded-xl p-3 text-[10px] text-text-muted leading-relaxed"
          style={{ background: 'rgb(var(--status-warn-rgb) / 0.05)', border: '1px solid rgb(var(--status-warn-rgb) / 0.2)' }}
        >
          {RISK_NOTICE}
        </p>
      </div>
    </section>
  )
}
