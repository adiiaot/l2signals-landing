import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, BarChart3, Bot, CreditCard, Radio } from 'lucide-react'

const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || 'https://app.l2signals.com').replace(/\/$/, '')

export const metadata: Metadata = {
  alternates: { canonical: '/app' },
  title: 'L2 Signals App — our own product',
  description:
    'L2 Signals App is our own web app for journaling, analytics, prop planning and private gold signals. See what we built, then hire us to build yours.',
}

const PROVEN = [
  { icon: Radio, title: 'Signal engine', body: 'Rules, scoring and a private feed.' },
  { icon: BarChart3, title: 'Web app', body: 'Journals, analytics and mobile layouts.' },
  { icon: CreditCard, title: 'Payments', body: 'Plans, checkout and access control.' },
  { icon: Bot, title: 'Automation', body: 'Scheduled jobs, alerts and delivery.' },
]

export default function AppPage() {
  return (
    <div className="editorial-page max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-12">
      <section className="max-w-3xl">
        <p className="text-[11px] tracking-[0.16em] uppercase text-accent-gold">Our own product</p>
        <h1 className="mt-2 text-3xl sm:text-5xl font-bold leading-[1.08] tracking-tight">
          <span className="text-metal-white">Our own product,</span>{' '}
          <span className="text-metal-green">built end to end.</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg text-text-secondary leading-relaxed">
          A web app for journaling, analytics, prop planning and private gold signals. We designed, built and run it in-house.
        </p>
        <p className="mt-2 text-sm text-text-muted leading-relaxed max-w-2xl">
          It includes a journal, analytics, a prop planner, Academy lessons, a News Print Desk and an operator-approved signal feed.
        </p>
      </section>

      <section aria-label="L2 Signals App sample screens">
        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-2xl border p-4" style={{ borderColor: 'var(--glass-border)', background: 'rgb(var(--surface-raised-rgb) / 0.75)' }}>
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-text-muted">
              <span>Journal</span><span>Sample data</span>
            </div>
            <div className="mt-4 space-y-2 font-mono text-xs">
              <div className="flex justify-between rounded-lg bg-surface-overlay px-3 py-2"><span>XAU/USD · Long</span><span className="text-status-win">+1.30R</span></div>
              <div className="flex justify-between rounded-lg bg-surface-overlay px-3 py-2"><span>XAU/USD · Short</span><span className="text-status-loss">−1.00R</span></div>
              <div className="flex justify-between rounded-lg bg-surface-overlay px-3 py-2"><span>XAU/USD · Long</span><span className="text-status-win">+0.55R</span></div>
            </div>
          </div>
          <div className="rounded-2xl border p-4" style={{ borderColor: 'var(--glass-border)', background: 'rgb(var(--surface-raised-rgb) / 0.75)' }}>
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-text-muted">
              <span>Analytics</span><span>Sample data</span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-surface-overlay px-3 py-3"><p className="text-[10px] text-text-muted uppercase">Net R</p><p className="mt-1 font-mono text-lg font-bold text-accent-gold">+8.40R</p></div>
              <div className="rounded-lg bg-surface-overlay px-3 py-3"><p className="text-[10px] text-text-muted uppercase">Win rate</p><p className="mt-1 font-mono text-lg font-bold">54%</p></div>
            </div>
            <svg viewBox="0 0 220 50" className="mt-4 h-12 w-full" aria-hidden>
              <polyline fill="none" stroke="rgb(var(--accent-gold-rgb))" strokeWidth="2" points="2,44 35,38 68,41 100,29 132,31 166,18 216,6" />
            </svg>
          </div>
          <div className="rounded-2xl border p-4" style={{ borderColor: 'var(--glass-border)', background: 'rgb(var(--surface-raised-rgb) / 0.75)' }}>
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-text-muted">
              <span>Prop planner</span><span>Sample data</span>
            </div>
            <div className="mt-4 space-y-2 text-xs">
              <div className="rounded-lg bg-surface-overlay px-3 py-2"><p className="text-text-muted text-[10px] uppercase">Account</p><p className="mt-0.5 font-mono">$10,000</p></div>
              <div className="rounded-lg bg-surface-overlay px-3 py-2"><p className="text-text-muted text-[10px] uppercase">Risk per trade</p><p className="mt-0.5 font-mono">0.75% · $75</p></div>
              <div className="rounded-lg bg-surface-overlay px-3 py-2"><p className="text-text-muted text-[10px] uppercase">Lots at 20.00 stop</p><p className="mt-0.5 font-mono">0.04</p></div>
            </div>
          </div>
        </div>
        <p className="mt-2 text-[11px] text-text-muted">Interface previews only. All figures are sample data, not live results.</p>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl font-bold">What it proves</h2>
        <p className="mt-2 max-w-2xl text-sm text-text-secondary leading-relaxed">
          One product, four parts working together: the engine, the app, the billing and the delivery. It is live, not a mock-up.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PROVEN.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.title} className="rounded-2xl border p-4" style={{ borderColor: 'var(--glass-border)', background: 'rgb(var(--surface-raised-rgb) / 0.72)' }}>
                <Icon className="w-4 h-4 text-accent-gold" aria-hidden />
                <h3 className="mt-2 text-sm font-bold">{item.title}</h3>
                <p className="mt-1 text-xs text-text-muted leading-relaxed">{item.body}</p>
              </div>
            )
          })}
        </div>
        <div className="mt-7 flex flex-col sm:flex-row gap-3">
          <a href={APP_URL} target="_blank" rel="noopener" className="btn-primary rounded-full px-6 min-h-[48px] text-sm justify-center">
            Open the app <ArrowUpRight className="w-4 h-4" aria-hidden />
          </a>
          <Link href="/quote" className="btn-secondary rounded-full px-6 min-h-[48px] text-sm justify-center">
            Build something like this
          </Link>
        </div>
      </section>
    </div>
  )
}
