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

/**
 * One abstract trace per panel — the same visual language as the product page's
 * desk cards, so a product reads as a thing that exists rather than a row of
 * text. It is decoration, not data, and is hidden from assistive technology.
 */
const TRACES = [
  'M2 70 40 58 66 64 96 42 126 52 152 36 178 44 208 22 236 32 266 16 298 25 330 10',
  'M2 74C46 70 58 48 92 54S134 30 168 38 212 16 248 26 292 8 330 6',
  'M2 66H84L98 65 110 24 122 88 136 48 150 64H214',
  'M2 76 44 62 70 68 100 46 130 54 158 38 186 46 214 24 244 33 272 16 330 12',
  'M2 70H40V40H78V60H116V22H154V54H192V32H230V64H330',
]

function codeFor(product: Product): string {
  return product.id.replace(/-/g, ' ').toUpperCase()
}

export default function Products() {
  const reduce = useReducedMotion()

  return (
    <section id="products" className="max-w-6xl mx-auto px-4 py-6 scroll-mt-20">
      <div className="mb-4">
        <p className="text-[10px] sm:text-[11px] tracking-[0.16em] text-accent-gold uppercase">What the business runs and builds</p>
        <h2 className="text-lg sm:text-xl font-bold mt-1">One company. Four builds and a services track.</h2>
      </div>

      <div className="business-products">
        {PRODUCTS.map((product, index) => (
          <motion.article
            key={product.id}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: index * 0.05 }}
            whileHover={reduce ? undefined : { y: -4 }}
            className="business-product"
          >
            {product.image ? (
              <div className="business-product__visual">
                <img src={product.image} alt={product.imageAlt || product.name} loading="lazy" />
                <span className="business-product__badge">
                  <Sparkles className="w-3 h-3" style={{ color: 'var(--accent-gold)' }} aria-hidden />
                  MetaTrader 5
                </span>
              </div>
            ) : (
              <div className="business-product__visual business-product__visual--trace" aria-hidden="true">
                <span className="business-product__code">{codeFor(product)}</span>
                <svg viewBox="0 0 332 84" preserveAspectRatio="none">
                  <path className="business-product__grid" d="M0 26H332M0 56H332" />
                  <path className="business-product__trace" d={TRACES[index % TRACES.length]} />
                </svg>
              </div>
            )}

            <div className="business-product__body">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <h3 className="text-base font-bold leading-tight">{product.name}</h3>
                <span className={`${statusClass(product.status)} text-[9px] px-2 py-0.5`}>
                  {product.statusLabel}
                </span>
              </div>
              <p className="text-[11px] text-text-muted mt-1 leading-snug">{product.tagline}</p>

              <p className="text-xs text-text-secondary mt-3 leading-relaxed">{product.description}</p>

              <ul className="business-product__points">
                {product.capabilities.slice(0, 2).map((capability) => (
                  <li key={capability}>{capability}</li>
                ))}
              </ul>

              {product.note && (
                <p className="business-product__note">
                  <Clock3 className="w-3 h-3 shrink-0 mt-0.5" aria-hidden />
                  {product.note}
                </p>
              )}

              <div className="business-product__actions">
                <LinkButton href={product.cta.href} variant={product.featured ? 'primary' : 'secondary'} external={product.cta.external}>
                  {product.cta.label}
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden />
                </LinkButton>
                {product.secondary && (
                  <LinkButton href={product.secondary.href} external={product.secondary.external}>
                    {product.secondary.label}
                  </LinkButton>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
