"use client"

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Clock3, Sparkles } from 'lucide-react'
import { PRODUCTS, type Product } from '../data/business'

function statusClass(status: Product['status']): string {
  if (status === 'live' || status === 'available') return 'badge-win'
  if (status === 'in-development') return 'badge-warn'
  return 'badge-info'
}

function isHttp(href: string): boolean {
  return href.startsWith('http')
}

function LinkButton({
  href,
  children,
  variant = 'secondary',
  external,
}: {
  href: string
  children: React.ReactNode
  variant?: 'primary' | 'secondary'
  external?: boolean
}) {
  return (
    <a
      href={href}
      {...(external || isHttp(href) ? { target: '_blank', rel: 'noopener' } : {})}
      className={`${variant === 'primary' ? 'btn-primary' : 'btn-secondary'} rounded-full px-4 py-2 text-[11px] justify-center min-h-[40px]`}
    >
      {children}
    </a>
  )
}

export default function Products() {
  const reduce = useReducedMotion()

  return (
    <section id="products" className="max-w-6xl mx-auto px-4 py-6 scroll-mt-20">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-3">
        <div>
          <p className="text-[10px] sm:text-[11px] tracking-[0.16em] text-accent-gold uppercase">What the business runs and builds</p>
          <h2 className="text-lg sm:text-xl font-bold mt-1">One company. Four builds and a services track.</h2>
        </div>
        <span className="text-[10px] font-mono text-text-muted">Status changes when the build changes</span>
      </div>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {PRODUCTS.map((product, index) => {
          const featured = Boolean(product.featured)
          return (
            <motion.article
              key={product.id}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              whileHover={reduce ? undefined : { y: -4 }}
              className={`card group flex flex-col overflow-hidden ${
                featured ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              {product.image && (
                <div className="relative -mx-4 -mt-4 sm:-mx-5 sm:-mt-5 mb-4 overflow-hidden border-b" style={{ borderColor: 'var(--glass-border)' }}>
                  <motion.img
                    src={product.image}
                    alt={product.imageAlt || product.name}
                    loading="lazy"
                    className="w-full h-[170px] sm:h-[200px] object-cover"
                    whileHover={reduce ? undefined : { scale: 1.035 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-20 pointer-events-none"
                    style={{ background: 'linear-gradient(180deg, transparent, rgba(10,14,20,0.72))' }}
                  />
                  <span
                    className="absolute left-3 bottom-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur"
                    style={{ background: 'rgba(0,0,0,0.55)', border: '1px solid rgba(255,255,255,0.18)' }}
                  >
                    <Sparkles className="w-3 h-3" style={{ color: 'var(--accent-gold)' }} aria-hidden />
                    MetaTrader 5 · Expert Advisor
                  </span>
                </div>
              )}

              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold leading-tight">{product.name}</h3>
                  <p className="text-[11px] text-text-muted mt-0.5">{product.tagline}</p>
                </div>
                <span className={`${statusClass(product.status)} shrink-0 text-[9px] px-2 py-0.5`}>
                  {product.statusLabel}
                </span>
              </div>

              <p className="text-[11px] sm:text-xs text-text-secondary mt-2.5 leading-relaxed">{product.description}</p>

              {product.note && (
                <p className="mt-3 text-[10px] font-mono text-text-muted flex items-start gap-1.5 leading-relaxed">
                  <Clock3 className="w-3 h-3 shrink-0 mt-0.5" aria-hidden />
                  {product.note}
                </p>
              )}

              <div className="mt-3 flex flex-wrap gap-2 mt-auto pt-3">
                <LinkButton href={product.cta.href} variant={featured ? 'primary' : 'secondary'} external={product.cta.external}>
                  {product.cta.label}
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden />
                </LinkButton>
                {product.secondary && (
                  <LinkButton href={product.secondary.href} external={product.secondary.external}>
                    {product.secondary.label}
                  </LinkButton>
                )}
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
