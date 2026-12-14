"use client"

import { motion, useReducedMotion } from 'framer-motion'
import QuantBackground from './QuantBackground'
import { BUSINESS } from '../data/business'

const CTAS = [
  { label: 'See our services', href: '/services', primary: true },
  { label: 'View L2 Signals', href: '/signals', primary: false },
  { label: 'Request a quote', href: '/quote', primary: false },
]

const SERVICES = [
  { label: 'Software development', d: 'Web, mobile, APIs, dashboards and internal tools.' },
  { label: 'IT support services', d: 'Setup, maintenance, integrations and troubleshooting.' },
  { label: 'Algorithmic trading tools', d: 'Signal engines, MT5 EAs, indicators and backtests.' },
  { label: 'Technology consultancy', d: 'Architecture and product advice before you commit.' },
]

export default function Hero() {
  const reduce = useReducedMotion()

  return (
    <section className="relative overflow-hidden">
      <QuantBackground />

      <div className="relative max-w-6xl mx-auto px-4 py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mx-auto text-center space-y-5"
        >
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-medium border backdrop-blur"
            style={{ background: 'rgba(0,0,0,0.28)', borderColor: 'rgba(255,255,255,0.14)', color: '#fff' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse-soft" />
            {BUSINESS.name} · software development &amp; trading technology
          </div>

          <h1 className="text-[22px] sm:text-[30px] md:text-[34px] font-bold leading-[1.14] tracking-tight">
            <span className="text-metal-white">Bring the problem.</span>
            <br />
            <span className="text-metal-green">We build the system.</span>
          </h1>

          <p className="text-sm md:text-[15px] leading-relaxed text-white/80 max-w-xl mx-auto">
            Software, IT support, trading tools and technology advice — scoped per project, and proven by{' '}
            <span className="text-white font-medium">L2 Signals</span>, our own invite-only product.
          </p>

          <div className="flex flex-wrap justify-center gap-2.5 pt-1">
            {CTAS.map((cta) => (
              <a
                key={cta.href}
                href={cta.href}
                className={
                  cta.primary
                    ? 'inline-flex items-center justify-center rounded-full bg-accent-gold text-white text-xs font-semibold px-6 py-2.5 min-h-[44px] w-full sm:w-auto hover:opacity-90 transition'
                    : 'inline-flex items-center justify-center rounded-full border text-xs font-medium px-6 py-2.5 min-h-[44px] w-full sm:w-auto backdrop-blur hover:border-white/40 transition'
                }
                style={
                  cta.primary
                    ? undefined
                    : { borderColor: 'rgba(255,255,255,0.22)', color: '#fff', background: 'rgba(255,255,255,0.06)' }
                }
              >
                {cta.label}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-4 max-w-4xl mx-auto"
        >
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.label}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + index * 0.06, duration: 0.4 }}
              className="rounded-xl p-3 text-left backdrop-blur"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)' }}
            >
              <p className="text-xs font-semibold text-white">{service.label}</p>
              <p className="text-[10px] text-white/65 mt-1 leading-relaxed">{service.d}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
