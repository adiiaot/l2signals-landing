'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'

const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || 'https://app.l2signals.com').replace(/\/$/, '')
const STAGES = [
  {
    label: 'Context',
    title: 'Read the market first.',
    copy: 'Closed broker candles establish the conditions the rules are allowed to consider.',
    x: 176,
    y: 126,
  },
  {
    label: 'Rules',
    title: 'Qualify the setup.',
    copy: 'A deterministic strategy stack checks direction, structure and its own entry conditions.',
    x: 398,
    y: 86,
  },
  {
    label: 'Order plan',
    title: 'Make the levels explicit.',
    copy: 'A published setup carries one order type, entry, invalidation and target—not an instruction to improvise.',
    x: 620,
    y: 112,
  },
] as const

const CANDLES = [
  [42, 159, 144, 172], [68, 153, 138, 161], [94, 148, 127, 156], [120, 139, 121, 152],
  [146, 132, 115, 145], [172, 137, 124, 149], [198, 126, 112, 142], [224, 120, 103, 132],
  [250, 111, 98, 124], [276, 119, 105, 129], [302, 105, 91, 124], [328, 99, 85, 111],
  [354, 103, 88, 114], [380, 92, 76, 108], [406, 87, 72, 99], [432, 95, 78, 105],
  [458, 82, 68, 101], [484, 74, 60, 88], [510, 79, 63, 94], [536, 68, 52, 86],
  [562, 73, 58, 84], [588, 62, 46, 79], [614, 55, 40, 71], [640, 61, 43, 76],
] as const

/** Product hero with an explicitly illustrative, keyboard-operable system diagram. */
export default function SignalsHero() {
  const [activeStage, setActiveStage] = useState(0)
  const stageButtons = useRef<Array<HTMLButtonElement | null>>([])
  const reduce = useReducedMotion()
  const stage = STAGES[activeStage]

  /** Rove focus through the stage tabs with arrows, Home and End. */
  function moveStage(event: KeyboardEvent<HTMLButtonElement>, current: number) {
    let next = current
    if (event.key === 'ArrowRight') next = (current + 1) % STAGES.length
    else if (event.key === 'ArrowLeft') next = (current - 1 + STAGES.length) % STAGES.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = STAGES.length - 1
    else return

    event.preventDefault()
    setActiveStage(next)
    stageButtons.current[next]?.focus()
  }

  return (
    <section id="signals-top" className="signals-hero relative isolate overflow-hidden scroll-mt-16">
      <div className="signals-hero__grid absolute inset-0" aria-hidden="true" />
      <div className="signals-hero__light signals-hero__light--left" aria-hidden="true" />
      <div className="signals-hero__light signals-hero__light--right" aria-hidden="true" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[0.88fr_1.12fr] lg:gap-8 lg:px-10 lg:pb-28 lg:pt-24">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 max-w-2xl"
        >
          <Link href="/" className="signals-back-link">
            <ArrowUpRight className="h-3.5 w-3.5 rotate-[-45deg]" aria-hidden="true" />
            L2 Signals Services
          </Link>

          <p className="signals-kicker mt-8">
            <span className="signals-kicker__line" aria-hidden="true" />
            L2 Signals · private XAU/USD research
          </p>

          <h1 className="signals-hero__title mt-5">
            <span>Read the market.</span>
            <span className="signals-hero__title-accent">Respect the rules.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
            L2 is a systematic XAU/USD engine built to turn market conditions into defined, reviewable trade plans.
            Every call has a method. Every result has a record.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#invite" className="signals-button signals-button--primary">
              Request an invitation <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={APP_URL} target="_blank" rel="noopener" className="signals-button signals-button--primary">
              Open L2 Signals App <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#technology" className="signals-button signals-button--quiet">
              Explore the system <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <a href="#proof" className="mt-3 inline-flex min-h-10 items-center text-xs text-white/55 transition-colors hover:text-white">
            Read the published record <ArrowDown className="ml-2 h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-5 font-mono text-[10px] uppercase tracking-[0.15em] text-white/75">
            <span>XAU/USD</span>
            <span>Rules before release</span>
            <span>Live ledger · losses included</span>
          </div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 22, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: reduce ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-w-0"
        >
          <div className="signals-visual" role="group" aria-label="Interactive illustrative diagram of market analysis becoming a defined order plan">
            <div className="signals-visual__topline">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/55">L2 / system view</span>
              <span className="signals-visual__sample">Illustrative · not live data</span>
            </div>

            <div className="signals-chart" aria-hidden="true">
              <div className="signals-chart__axis signals-chart__axis--y" />
              <div className="signals-chart__axis signals-chart__axis--x" />
              <svg viewBox="0 0 720 220" preserveAspectRatio="none" className="signals-chart__svg" role="presentation">
                <defs>
                  <linearGradient id="signals-area" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#55d9a0" stopOpacity=".15" />
                    <stop offset="100%" stopColor="#55d9a0" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="signals-sweep" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stopColor="#55d9a0" stopOpacity="0" />
                    <stop offset="100%" stopColor="#55d9a0" stopOpacity=".18" />
                  </linearGradient>
                </defs>
                {[44, 88, 132, 176].map((y) => <line key={`h${y}`} x1="0" x2="720" y1={y} y2={y} className="signals-chart__gridline" />)}
                {[80, 200, 320, 440, 560, 680].map((x) => <line key={`v${x}`} x1={x} x2={x} y1="0" y2="220" className="signals-chart__gridline" />)}
                <path d="M26 179 C95 161 108 147 155 150 S217 118 269 126 S338 99 389 108 S449 76 501 88 S563 58 616 72 S668 45 704 53 L704 220 L26 220 Z" fill="url(#signals-area)" />
                <path d="M26 179 C95 161 108 147 155 150 S217 118 269 126 S338 99 389 108 S449 76 501 88 S563 58 616 72 S668 45 704 53" className="signals-chart__path" />
                {CANDLES.map(([x, open, close, wick], index) => {
                  const up = index % 4 !== 1
                  const bodyY = Math.min(open, close)
                  const bodyHeight = Math.max(4, Math.abs(open - close))
                  return (
                    <g key={x} opacity={index > 19 ? 0.68 : 0.9}>
                      <line x1={x} x2={x} y1={Math.min(open, wick) - 5} y2={Math.max(close, wick) + 5} className={up ? 'signals-candle__wick signals-candle__wick--up' : 'signals-candle__wick'} />
                      <rect x={x - 4} y={bodyY} width="8" height={bodyHeight} rx="1" className={up ? 'signals-candle__body signals-candle__body--up' : 'signals-candle__body'} />
                    </g>
                  )
                })}
                {STAGES.map((item, index) => (
                  <g key={item.label} className={activeStage === index ? 'signals-chart__marker signals-chart__marker--active' : 'signals-chart__marker'}>
                    <circle cx={item.x} cy={item.y} r="11" />
                    <circle cx={item.x} cy={item.y} r="3" />
                  </g>
                ))}
                {!reduce && (
                  <motion.rect
                    x="0" y="0" width="120" height="220" fill="url(#signals-sweep)"
                    initial={{ x: -140 }} animate={{ x: 760 }}
                    transition={{ duration: 9, repeat: Infinity, repeatDelay: 3, ease: 'linear' }}
                  />
                )}
              </svg>
              <div className="signals-chart__tag signals-chart__tag--top">Price structure</div>
              <div className="signals-chart__tag signals-chart__tag--bottom">Conditions → decision → levels</div>
            </div>

            <div className="signals-visual__stages" role="tablist" aria-orientation="horizontal" aria-label="Explore the system stages">
              {STAGES.map((item, index) => (
                <button
                  type="button"
                  role="tab"
                  key={item.label}
                  id={`signals-stage-tab-${index}`}
                  aria-selected={activeStage === index}
                  aria-controls="signals-stage-detail"
                  tabIndex={activeStage === index ? 0 : -1}
                  ref={(node) => { stageButtons.current[index] = node }}
                  onClick={() => setActiveStage(index)}
                  onKeyDown={(event) => moveStage(event, index)}
                  className={activeStage === index ? 'signals-stage signals-stage--active' : 'signals-stage'}
                >
                  <span className="signals-stage__number">0{index + 1}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            <div id="signals-stage-detail" role="tabpanel" aria-labelledby={`signals-stage-tab-${activeStage}`} className="signals-visual__detail" aria-live="polite">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-emerald-300/70">Stage 0{activeStage + 1}</p>
                <h2 className="mt-1 text-sm font-semibold text-white">{stage.title}</h2>
              </div>
              <p className="max-w-[25rem] text-xs leading-5 text-white/55">{stage.copy}</p>
            </div>
          </div>
          <div className="signals-visual__underlabel" aria-hidden="true">
            <span>Market context</span><span className="signals-visual__underline" /><span>Decision architecture</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
