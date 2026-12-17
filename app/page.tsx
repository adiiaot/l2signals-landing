import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Code2, Cpu, LifeBuoy, LineChart } from 'lucide-react'
import { BUSINESS, FOUNDER } from '@/data/business'

const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || 'https://app.l2signals.com').replace(/\/$/, '')

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  title: 'L2 Signals Services — Software, apps and trading tools',
  description:
    'L2 Signals Services builds websites, mobile apps, trading systems, EAs, indicators and IT solutions for businesses, firms and traders.',
}

const SERVICES = [
  {
    icon: Code2,
    title: 'Websites & mobile apps',
    body: 'Business sites, dashboards, payments and mobile apps built for the job.',
  },
  {
    icon: LineChart,
    title: 'Trading systems, EAs & indicators',
    body: 'Signal engines, backtests, MetaTrader EAs and custom indicators.',
    badges: ['EA: in development', 'Indicator: planned'],
  },
  {
    icon: LifeBuoy,
    title: 'IT support',
    body: 'Setup, integrations, monitoring and day-to-day technical support.',
  },
  {
    icon: Cpu,
    title: 'Technology consultancy',
    body: 'Clear technical advice before you commit budget.',
  },
]

const FAQS = [
  {
    q: 'What does L2 Signals Services build?',
    a: 'Websites, mobile apps, trading systems, EAs, indicators, automation and IT support. Every project is scoped and quoted.',
  },
  {
    q: 'What is L2 Signals App?',
    a: 'It is our own web app for journaling, analytics, prop planning and private gold signals. It is proof of what we build.',
  },
  {
    q: 'How do I get a price?',
    a: 'Send the problem and we will quote the work. There is no fixed price list because every build is different.',
  },
  {
    q: 'Do you manage money or give financial advice?',
    a: 'No. We build software. You keep control of your accounts, broker and trading decisions.',
  },
]

export default function Page() {
  return (
    <div className="business-home">
      <section className="relative overflow-hidden border-b" style={{ borderColor: 'var(--glass-border)' }}>
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(700px 380px at 18% 10%, rgb(var(--accent-gold-rgb) / 0.14), transparent 65%), radial-gradient(620px 360px at 88% 30%, rgb(var(--accent-gold-rgb) / 0.07), transparent 65%)',
          }}
          aria-hidden
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
          <p className="text-[11px] sm:text-xs tracking-[0.16em] uppercase text-accent-gold">
            {BUSINESS.name}
          </p>
          <h1 className="mt-4 text-[34px] sm:text-5xl md:text-6xl font-bold leading-[1.08] tracking-tight">
            <span className="text-metal-white">Bring the problem.</span>
            <br />
            <span className="text-metal-green">We build the system.</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
            Websites, apps and trading tools for businesses, firms and traders.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/quote" className="btn-primary rounded-full px-7 min-h-[48px] text-sm w-full sm:w-auto">
              Get a quote
            </Link>
            <Link href="/app" className="btn-secondary rounded-full px-7 min-h-[48px] text-sm w-full sm:w-auto">
              See our work
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="grid gap-3 sm:grid-cols-2">
          {SERVICES.map((item) => {
            const Icon = item.icon
            return (
              <article key={item.title} className="rounded-2xl border p-5 sm:p-6" style={{ borderColor: 'var(--glass-border)', background: 'rgb(var(--surface-raised-rgb) / 0.72)' }}>
                <Icon className="w-5 h-5 text-accent-gold" aria-hidden />
                <h2 className="mt-3 text-base sm:text-lg font-bold">{item.title}</h2>
                <p className="mt-1.5 text-sm text-text-secondary leading-relaxed">{item.body}</p>
                {item.badges && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.badges.map((badge) => (
                      <span key={badge} className="badge-info text-[10px]">{badge}</span>
                    ))}
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <div className="rounded-3xl border p-6 sm:p-10" style={{ borderColor: 'rgb(var(--accent-gold-rgb) / 0.28)', background: 'rgb(var(--surface-raised-rgb) / 0.8)' }}>
          <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div>
              <p className="text-[11px] tracking-[0.16em] uppercase text-accent-gold">Proof of work</p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight">We build it. We run it.</h2>
              <p className="mt-3 text-sm sm:text-base text-text-secondary leading-relaxed">
                L2 Signals App is our own product. Try it before you hire us.
              </p>
            </div>
            <div className="flex md:justify-end">
              <a href={APP_URL} target="_blank" rel="noopener" className="btn-primary rounded-full px-6 min-h-[48px] text-sm w-full sm:w-auto justify-center">
                Explore the app <ArrowUpRight className="w-4 h-4" aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="founder" className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 scroll-mt-24">
        <div className="grid gap-6 md:grid-cols-[200px_1fr] md:items-center">
          <img
            src="/images/founder-aot.jpg"
            alt={`${FOUNDER.name}, founder of ${BUSINESS.name}`}
            className="w-full max-w-[200px] aspect-[4/5] object-cover object-top rounded-2xl border"
            style={{ borderColor: 'var(--glass-border)' }}
          />
          <div>
            <p className="text-[11px] tracking-[0.16em] uppercase text-accent-gold">Founder</p>
            <h2 className="mt-1 text-xl sm:text-2xl font-bold">{FOUNDER.name}</h2>
            <p className="mt-2 text-sm text-text-secondary leading-relaxed">
              {FOUNDER.alternateName} builds software, trading systems and the infrastructure behind them.
            </p>
            <p className="mt-1 text-sm text-text-secondary leading-relaxed">
              You work directly with the person who builds it.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <a href={FOUNDER.linkedin} target="_blank" rel="noopener" className="btn-secondary rounded-full px-4 min-h-[44px] text-xs">LinkedIn</a>
              <a href={FOUNDER.x} target="_blank" rel="noopener" className="btn-secondary rounded-full px-4 min-h-[44px] text-xs">X — {FOUNDER.alternateName.toLowerCase()}</a>
              <a href={FOUNDER.github} target="_blank" rel="noopener" className="btn-secondary rounded-full px-4 min-h-[44px] text-xs">GitHub</a>
              <a href={FOUNDER.portfolio} target="_blank" rel="noopener" className="btn-secondary rounded-full px-4 min-h-[44px] text-xs">Portfolio</a>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="rounded-3xl border p-5 sm:p-8" style={{ borderColor: 'var(--glass-border)', background: 'rgb(var(--surface-raised-rgb) / 0.72)' }}>
          <h2 className="text-xl sm:text-2xl font-bold">Questions</h2>
          <div className="mt-4 divide-y" style={{ borderColor: 'var(--glass-border)' }}>
            {FAQS.map((item) => (
              <details key={item.q} className="group py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm sm:text-base font-semibold min-h-[44px]">
                  {item.q}
                  <span className="text-text-muted transition group-open:rotate-45 text-lg leading-none" aria-hidden>+</span>
                </summary>
                <p className="pb-4 text-sm text-text-secondary leading-relaxed max-w-3xl">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 scroll-mt-24">
        <div className="rounded-3xl border p-6 sm:p-8 text-center" style={{ borderColor: 'var(--glass-border)', background: 'rgb(var(--surface-raised-rgb) / 0.72)' }}>
          <h2 className="text-xl sm:text-2xl font-bold">Tell us what you need built.</h2>
          <p className="mt-2 text-sm text-text-secondary">We reply with the next step, usually within one business day.</p>
          <div className="mt-5 flex flex-col sm:flex-row justify-center gap-3">
            <a href={`mailto:${BUSINESS.email}`} className="btn-primary rounded-full px-6 min-h-[48px] text-sm break-all justify-center">
              {BUSINESS.email}
            </a>
            <Link href="/quote" className="btn-secondary rounded-full px-6 min-h-[48px] text-sm justify-center">
              Get a quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
