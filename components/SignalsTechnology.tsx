'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'

const FLOW = [
  {
    number: '01',
    title: 'Market context',
    tag: 'OBSERVE',
    description: 'Closed broker candles set price structure and direction.',
    detail: 'Stale or irregular data is rejected.',
  },
  {
    number: '02',
    title: 'Rule evaluation',
    tag: 'QUALIFY',
    description: 'Each strategy checks direction, structure and entry conditions.',
    detail: 'Fixed rules decide the setup.',
  },
  {
    number: '03',
    title: 'Execution plan',
    tag: 'PUBLISH',
    description: 'One order with entry, stop, target and expiry.',
    detail: 'You choose whether to execute and how much to risk.',
  },
] as const

/** Scroll-led explanation of the deterministic analysis-to-order pipeline. */
export default function SignalsTechnology() {
  const reduce = useReducedMotion()

  return (
    <section id="technology" className="signals-section signals-technology scroll-mt-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="signals-section-heading grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="signals-kicker"><span className="signals-kicker__line" aria-hidden="true" />How it works</p>
            <h2 className="signals-display mt-4">Analysis becomes a plan.</h2>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-white/75 lg:justify-self-end">
            A fixed path from market data to an order plan. No account connection and no automatic execution.
          </p>
        </div>

        <div className="signals-flow mt-10 lg:mt-14">
          {FLOW.map((step, index) => (
            <motion.article
              key={step.number}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: reduce ? 0 : index * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="signals-flow__step"
            >
              <div className="signals-flow__step-top">
                <span className="font-mono text-xs text-emerald-300/70">{step.number}</span>
                <span className="signals-flow__tag">{step.tag}</span>
              </div>
              <div className="signals-flow__glyph" aria-hidden="true">
                {index === 0 && <><i /><i /><i /><i /><i /></>}
                {index === 1 && <><b /><b /><b /><b /></>}
                {index === 2 && <><span /><span /><span /></>}
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-tight text-white sm:text-2xl">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/75">{step.description}</p>
              <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-5 text-white/70">{step.detail}</p>
              {index < FLOW.length - 1 && <div className="signals-flow__connector" aria-hidden="true"><ArrowRight className="hidden h-4 w-4 lg:block" /><ArrowDown className="h-4 w-4 lg:hidden" /></div>}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
