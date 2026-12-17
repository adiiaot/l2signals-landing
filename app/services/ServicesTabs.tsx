'use client'

import Link from 'next/link'
import { useState, type KeyboardEvent } from 'react'
import { ArrowUpRight, Code2, Cpu, LifeBuoy, LineChart } from 'lucide-react'

const TRACKS = [
  {
    id: 'apps',
    label: 'Websites & mobile apps',
    icon: Code2,
    summary: 'Business sites, dashboards and mobile apps built around the work you actually do.',
    points: ['Fast, accessible marketing sites', 'Dashboards, accounts and payments', 'Installable web apps and mobile builds'],
    quote: 'app',
  },
  {
    id: 'systems',
    label: 'Trading systems',
    icon: LineChart,
    summary: 'Signal engines, MetaTrader tools and the data plumbing behind them.',
    points: ['Rule engines, backtests and scoring', 'MetaTrader EAs and custom indicators', 'APIs, alerts and execution reporting'],
    quote: 'system-built',
    badges: ['EA: in development', 'Indicator: planned'],
  },
  {
    id: 'support',
    label: 'IT support',
    icon: LifeBuoy,
    summary: 'Hands-on help to keep the systems you already run working.',
    points: ['Setup, migrations and integrations', 'Monitoring and troubleshooting', 'Ongoing maintenance by scope'],
    quote: 'api',
  },
  {
    id: 'advisory',
    label: 'Technology consultancy',
    icon: Cpu,
    summary: 'A clear technical view before you spend money building the wrong thing.',
    points: ['Architecture and build-vs-buy reviews', 'Product and delivery planning', 'Security and cost checks'],
    quote: 'other',
  },
]

const STEPS = [
  { n: '01', title: 'Scope', body: 'We agree the problem, deliverables and price.' },
  { n: '02', title: 'Prototype', body: 'You see the core flow before the full build.' },
  { n: '03', title: 'Build', body: 'We ship in stages, with checks along the way.' },
  { n: '04', title: 'Handover', body: 'You get the code, docs and optional support.' },
]

export default function ServicesTabs() {
  const [active, setActive] = useState(0)
  const track = TRACKS[active]

  function onKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index
    if (event.key === 'ArrowRight') next = (index + 1) % TRACKS.length
    else if (event.key === 'ArrowLeft') next = (index - 1 + TRACKS.length) % TRACKS.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = TRACKS.length - 1
    else return
    event.preventDefault()
    setActive(next)
    document.getElementById(`service-tab-${next}`)?.focus()
  }

  const Icon = track.icon

  return (
    <>
      <div className="grid gap-3 lg:grid-cols-[280px_1fr]">
        <div role="tablist" aria-label="Services" aria-orientation="vertical" className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible pb-1">
          {TRACKS.map((item, index) => {
            const TabIcon = item.icon
            const selected = active === index
            return (
              <button
                key={item.id}
                id={`service-tab-${index}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls="service-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={(event) => onKey(event, index)}
                className={`flex shrink-0 items-center gap-2.5 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition min-h-[48px] ${
                  selected ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'
                }`}
                style={{
                  borderColor: selected ? 'rgb(var(--accent-gold-rgb) / 0.45)' : 'var(--glass-border)',
                  background: selected ? 'rgb(var(--accent-gold-rgb) / 0.1)' : 'rgb(var(--surface-raised-rgb) / 0.6)',
                }}
              >
                <TabIcon className="w-4 h-4 shrink-0 text-accent-gold" aria-hidden />
                {item.label}
              </button>
            )
          })}
        </div>

        <div
          id="service-panel"
          role="tabpanel"
          aria-labelledby={`service-tab-${active}`}
          className="rounded-3xl border p-5 sm:p-8"
          style={{ borderColor: 'var(--glass-border)', background: 'rgb(var(--surface-raised-rgb) / 0.72)' }}
        >
          <Icon className="w-6 h-6 text-accent-gold" aria-hidden />
          <h2 className="mt-3 text-xl sm:text-2xl font-bold">{track.label}</h2>
          <p className="mt-2 text-sm sm:text-base text-text-secondary leading-relaxed max-w-2xl">{track.summary}</p>
          <ul className="mt-5 space-y-2.5">
            {track.points.map((point) => (
              <li key={point} className="flex gap-2.5 text-sm text-text-primary">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent-gold shrink-0" aria-hidden />
                {point}
              </li>
            ))}
          </ul>
          {track.badges && (
            <div className="mt-4 flex flex-wrap gap-2">
              {track.badges.map((badge) => (
                <span key={badge} className="badge-info text-[10px]">{badge}</span>
              ))}
            </div>
          )}
          <Link href={`/quote?type=${track.quote}`} className="btn-primary rounded-full px-5 min-h-[44px] text-sm mt-6 inline-flex">
            Get a quote <ArrowUpRight className="w-4 h-4" aria-hidden />
          </Link>
        </div>
      </div>

      <section className="mt-10 sm:mt-14">
        <h2 className="text-xl sm:text-2xl font-bold">How we work</h2>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <li key={step.n} className="rounded-2xl border p-4" style={{ borderColor: 'var(--glass-border)', background: 'rgb(var(--surface-raised-rgb) / 0.6)' }}>
              <p className="font-mono text-xs text-accent-gold">{step.n}</p>
              <h3 className="mt-2 text-sm font-bold">{step.title}</h3>
              <p className="mt-1 text-xs text-text-secondary leading-relaxed">{step.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-7">
          <Link href="/quote" className="btn-primary rounded-full px-6 min-h-[48px] text-sm inline-flex">
            Start a project <ArrowUpRight className="w-4 h-4" aria-hidden />
          </Link>
        </div>
      </section>
    </>
  )
}
