"use client"

import { useState } from 'react'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'

const FAQS: { q: string; a: React.ReactNode; highlight?: boolean }[] = [
  {
    q: 'What does L2 Signals Services do?',
    a: (
      <>
        We build software, support IT systems, develop algorithmic trading tools and advise on technology. Work
        is scoped and quoted per project. See the{' '}
        <Link href="/services" className="text-accent-gold hover:underline">services page</Link> or{' '}
        <Link href="/quote" className="text-accent-gold hover:underline">request a quote</Link>.
      </>
    ),
    highlight: true,
  },
  {
    q: 'Why does a software company run its own trading product?',
    a: (
      <>
        Because a claim about building signal engines is worth little without one running. L2 Signals is the
        proof of work: an engine, a private community and an application, with a record that includes the losses.
      </>
    ),
  },
  {
    q: 'Is L2 Signals for sale to the public?',
    a: (
      <>
        No. It is one private product of the business, offered by invitation to a small group, each of whom
        accepts a written risk disclosure before paying. The member application is a private build.
      </>
    ),
  },
  {
    q: 'What is the engine?',
    a: (
      <>
        A rules-based intraday XAU/USD engine with three strategy modules and direction-aware routing. Each setup
        states one order type — market or pending — with entry, stop, target and expiry, and trades run to the
        21:00 UTC close.
      </>
    ),
  },
  {
    q: 'How are results reported?',
    a: (
      <>
        As data, never as an income claim. The live ledger lists wins, partials, losses and unfilled setups,
        and the losses are published beside the wins. Nothing here is presented as a promise of profit.
      </>
    ),
  },
  {
    q: 'What does it cost, and when do I see the price?',
    a: (
      <>
        The fee is not published. Once an invitation is agreed, the payment page shows the fee, period and payment
        methods — after the Terms and the Trading Risk Disclosure are accepted. The acceptance is recorded, and
        the amount is set server-side.
      </>
    ),
  },
  {
    q: 'Do you manage money or give financial advice?',
    a: (
      <>
        No. We never take custody of member funds, never ask for a broker or MT5 password, and never trade on a
        member&apos;s account. You size and execute your own trades. Nothing here is personal financial advice.
      </>
    ),
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="max-w-6xl mx-auto px-4 py-6 scroll-reveal scroll-mt-20">
      <div className="card">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-lg sm:text-xl font-bold">Questions, answered plainly</h2>
          <Link href="/legal" className="text-[11px] font-semibold text-accent-gold hover:underline">
            Legal &amp; trust centre →
          </Link>
        </div>

        <div className="mt-4 space-y-2">
          {FAQS.map((faq, index) => {
            const isOpen = open === index
            return (
              <div
                key={faq.q}
                className="rounded-xl overflow-hidden"
                style={{
                  background: faq.highlight ? 'rgb(var(--accent-gold-rgb) / 0.06)' : 'rgb(var(--surface-overlay-rgb))',
                  border: `1px solid ${faq.highlight ? 'rgb(var(--accent-gold-rgb) / 0.2)' : 'var(--glass-border)'}`,
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left min-h-[44px]"
                >
                  <span className={`text-xs font-bold ${faq.highlight ? 'text-accent-gold' : 'text-text-primary'}`}>
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition ${isOpen ? 'rotate-180' : ''} text-text-muted`}
                    aria-hidden
                  />
                </button>
                {isOpen && <div className="px-4 pb-3 text-xs leading-relaxed text-text-secondary">{faq.a}</div>}
              </div>
            )
          })}
        </div>

        <div className="mt-5 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2">
          <Link href="/services" className="btn-primary rounded-full px-5 py-2 text-xs justify-center">
            See our services
          </Link>
          <a href="mailto:l2signalslab@gmail.com" className="btn-secondary rounded-full px-5 py-2 text-xs justify-center">
            Email the business
          </a>
        </div>
      </div>
    </section>
  )
}
