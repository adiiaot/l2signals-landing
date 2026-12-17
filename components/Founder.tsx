import { BUSINESS, FOUNDER } from '../data/business'

const LINK = 'text-[11px] px-3 py-1.5 rounded-full border hover:border-accent-gold transition'

export default function Founder() {
  return (
    <section id="founder" className="max-w-6xl mx-auto px-4 py-6 scroll-reveal">
      <div className="card overflow-hidden">
        <div className="grid gap-5 md:grid-cols-5 md:items-center">
          <div className="md:col-span-2">
            <div className="relative rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--glass-border)' }}>
              <img
                src="/images/founder-aot.jpg"
                alt={`${FOUNDER.name} (AOT), founder of L2 Signals Services`}
                loading="lazy"
                className="w-full h-[260px] sm:h-[320px] md:h-auto md:aspect-[4/5] object-cover object-top"
              />
              <div
                className="absolute inset-x-0 bottom-0 p-3"
                style={{ background: 'linear-gradient(180deg, transparent, rgba(8,12,18,0.88))' }}
              >
                <p className="text-base font-bold text-white leading-tight">{FOUNDER.name}</p>
                <p className="text-[10px] text-white/75">Founder · also known as {FOUNDER.alternateName}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-3">
              <a href={FOUNDER.linkedin} target="_blank" rel="noopener" className={LINK} style={{ borderColor: 'var(--glass-border)' }}>LinkedIn</a>
              <a href={FOUNDER.x} target="_blank" rel="noopener" className={LINK} style={{ borderColor: 'var(--glass-border)' }}>X — aot_ayo</a>
              <a href={FOUNDER.portfolio} target="_blank" rel="noopener" className={LINK} style={{ borderColor: 'var(--glass-border)' }}>Portfolio</a>
              <a href={FOUNDER.github} target="_blank" rel="noopener" className={LINK} style={{ borderColor: 'var(--glass-border)' }}>GitHub</a>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-[10px] sm:text-[11px] tracking-[0.16em] text-text-muted uppercase">
              Founder · {FOUNDER.alternateName}
            </p>
            <h2 className="text-lg sm:text-xl font-bold text-text-primary mt-1 leading-tight">{FOUNDER.name}</h2>
            <p className="text-xs sm:text-sm text-text-secondary mt-3 leading-relaxed">
              I&apos;m AOT, a cross-asset quant and product engineer. I build trading systems, MetaTrader expert
              advisors, indicators and the software around them — and I run L2 Signals Services, the company that
              ships the work.
            </p>
            <p className="text-xs sm:text-sm text-text-secondary mt-2 leading-relaxed">
              L2 Signals is the company&rsquo;s proof of work: an engine, a private community and an application,
              with a record that includes the losses. When a client asks whether this business can build a signal
              engine or an EA, the answer is a running system — not a slide.
            </p>
            <p className="text-[11px] text-text-muted mt-3 leading-relaxed">
              Trading systems · MQL5 · full-stack web and mobile · APIs · automation · AI integrations
            </p>
            <p className="text-xs font-semibold text-accent-gold mt-3">If it&apos;s thinkable, it&apos;s buildable.</p>

            <div className="flex flex-col sm:flex-row gap-2 mt-4">
              <a href={`mailto:${BUSINESS.email}`} className="btn-primary rounded-full px-5 py-2.5 text-xs justify-center break-all">
                {BUSINESS.email}
              </a>
              <a
                href={BUSINESS.telegramChannel}
                target="_blank"
                rel="noopener"
                className="btn-secondary rounded-full px-5 py-2.5 text-xs justify-center"
              >
                Public channel
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
