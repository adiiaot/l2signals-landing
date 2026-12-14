import Link from 'next/link'
import { LIMITS } from '../data/business'

export default function AboutBusiness() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-4 py-6 scroll-reveal scroll-mt-20">
      <div className="card">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <p className="text-[10px] sm:text-[11px] tracking-[0.16em] text-accent-gold uppercase">About the business</p>
            <h2 className="text-lg sm:text-xl font-bold mt-1">
              A software development company that builds the tools — you keep the controls.
            </h2>
            <p className="text-xs sm:text-sm text-text-secondary mt-3 leading-relaxed">
              L2 Signals Services builds software, supports IT systems, develops algorithmic trading tools — signal
              engines, MetaTrader EAs, indicators, backtests — and advises on technology decisions. Client work is
              scoped and quoted per project.
            </p>
            <p className="text-xs sm:text-sm text-text-secondary mt-2 leading-relaxed">
              L2 Signals is the company&rsquo;s own product: a private, invitation-only XAU/USD engine with a
              published record. It exists so the work can be checked rather than described.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 mt-4">
              <Link href="/services" className="btn-primary rounded-full px-5 py-2.5 text-xs justify-center">
                What we build
              </Link>
              <Link href="/signals" className="btn-secondary rounded-full px-5 py-2.5 text-xs justify-center">
                See L2 Signals
              </Link>
            </div>
          </div>

          <div
            className="rounded-xl p-4"
            style={{ background: 'rgb(var(--status-warn-rgb) / 0.06)', border: '1px solid rgb(var(--status-warn-rgb) / 0.2)' }}
          >
            <p className="text-[10px] tracking-[0.16em] uppercase text-status-warn">What we do not do</p>
            <ul className="mt-2 space-y-1.5 text-[11px] text-text-secondary leading-relaxed">
              {LIMITS.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-status-warn">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
