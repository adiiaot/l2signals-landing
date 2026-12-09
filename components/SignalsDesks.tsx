'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const DESKS = [
  {
    id: '01',
    name: 'Intraday desk',
    code: 'XAU/USD · M15',
    tone: 'intraday',
    status: 'Rule-based signal engine',
    summary: 'Short-horizon setups routed through a direction-aware strategy stack, with a single order and a defined daily window.',
    points: ['Market or pending entry', 'Explicit stop and target', 'MT5 broker data with feed checks'],
    visual: 'Candles resolve into a level-based order plan.',
  },
  {
    id: '02',
    name: 'Swing desk',
    code: 'XAU/USD · H4 / D1',
    tone: 'swing',
    status: 'Long-horizon rule set',
    summary: 'A slower desk reads closed four-hour bars against daily structure. Published orders are executed manually by the operator.',
    points: ['Closed-bar setup detection', 'Daily context and stop logic', 'No trading EA places orders'],
    visual: 'A wider structure, measured on a slower clock.',
  },
  {
    id: '03',
    name: 'Print desk',
    code: 'MACRO · PRE-RELEASE',
    tone: 'print',
    status: 'Research under measurement',
    summary: 'Published macro releases and their leading data are organised into a pre-release read, then kept beside the observed market path.',
    points: ['Source-led release context', 'Calls and outcomes remain attributable', 'Directional evidence is not presented as validated'],
    visual: 'A release is a measurement window—not a promise of direction.',
  },
] as const

/** Three operating desks, with scope and validation state stated individually. */
export default function SignalsDesks() {
  const reduce = useReducedMotion()

  return (
    <section id="desks" className="signals-section signals-desks scroll-mt-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="signals-section-heading flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="signals-kicker"><span className="signals-kicker__line" aria-hidden="true" />Three working horizons</p>
            <h2 className="signals-display mt-4 max-w-3xl">Different clocks. One standard of evidence.</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-white/75 md:pb-1">
            Each desk has a distinct job, time horizon and validation status. They are not blended into one performance claim.
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-3">
          {DESKS.map((desk, index) => (
            <motion.article
              key={desk.id}
              initial={reduce ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.6, delay: reduce ? 0 : index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduce ? undefined : { y: -4 }}
              className={`signals-desk signals-desk--${desk.tone}`}
            >
              <div className="signals-desk__visual" aria-hidden="true">
                <span className="signals-desk__visual-label">{desk.code}</span>
                {desk.tone === 'intraday' && <svg viewBox="0 0 360 112"><path d="M0 81H360M0 48H360M0 15H360" className="signals-desk__grid" /><path d="M4 75 41 61 68 70 98 44 131 55 158 38 187 49 220 21 249 35 278 17 314 28 356 8" className="signals-desk__trace" /><path d="M4 90 41 79 68 87 98 63 131 72 158 56 187 65 220 40 249 53 278 37 314 47 356 30" className="signals-desk__trace signals-desk__trace--secondary" /></svg>}
                {desk.tone === 'swing' && <svg viewBox="0 0 360 112"><path d="M0 90H360M0 56H360M0 22H360" className="signals-desk__grid" /><path d="M8 86C46 82 56 61 90 66S132 42 167 49 209 25 245 34 289 15 352 12" className="signals-desk__trace" /><path d="M8 97C80 92 126 78 173 70S268 46 352 40" className="signals-desk__trace signals-desk__trace--secondary" /></svg>}
                {desk.tone === 'print' && <svg viewBox="0 0 360 112"><path d="M0 90H360M0 56H360M0 22H360" className="signals-desk__grid" /><path d="M8 71H100L122 70 133 29 145 93 158 54 171 70H236" className="signals-desk__trace" /><path d="M240 16V96M251 25V88M262 37V78" className="signals-desk__event" /><path d="M276 69 302 64 327 72 352 59" className="signals-desk__trace signals-desk__trace--secondary" /></svg>}
                <span className="signals-desk__visual-caption">{desk.visual}</span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] tracking-[0.16em] text-emerald-200/65">{desk.id} / DESK</span>
                <span className="signals-desk__status">{desk.status}</span>
              </div>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">{desk.name}</h3>
              <p className="mt-3 min-h-[4.5rem] text-sm leading-6 text-white/75">{desk.summary}</p>
              <ul className="mt-5 space-y-3 border-t border-white/10 pt-5">
                {desk.points.map((point) => <li key={point} className="flex gap-3 text-xs leading-5 text-white/80"><span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-emerald-300/70" aria-hidden="true" />{point}</li>)}
              </ul>
            </motion.article>
          ))}
        </div>

        <div className="mt-7 flex flex-col gap-3 border-t border-white/10 pt-5 text-xs text-white/75 sm:flex-row sm:items-center sm:justify-between">
          <p>Product scope and evidence stay separate: live execution, back-tested study, and research are labelled on their own terms.</p>
          <Link href="#methodology" className="inline-flex min-h-11 items-center gap-2 font-medium text-emerald-200 transition-colors hover:text-white">
            How the record is measured <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
