import { Stagger, StaggerItem } from './Reveal'

const CARD = { background: 'rgb(var(--surface-overlay-rgb))', border: '1px solid var(--glass-border)' } as const

const PILLARS = [
  {
    tag: 'The record',
    title: 'Every outcome is logged, including losses',
    body: 'Wins, partials, losses and unfilled signals are listed.',
  },
  {
    tag: 'The execution',
    title: 'The order type is published',
    body: 'Each setup includes entry, stop, target, expiry and exit rule.',
  },
  {
    tag: 'The boundary',
    title: 'Your account stays yours',
    body: 'You keep your funds, broker and decisions. No custody or passwords.',
  },
  {
    tag: 'The process',
    title: 'Payments are verified',
    body: 'Access is issued after payment is verified; each reference is single-use.',
  },
]

/**
 * The product's own trust terms. This belongs on the product page, not the
 * business homepage: every pillar here describes how L2 Signals is run and
 * measured, so the general site keeps to the business and this page carries
 * the product's record.
 */
export default function SignalsTrust() {
  return (
    <section id="trust" className="max-w-6xl mx-auto px-4 py-6 scroll-mt-20 scroll-reveal">
      <div className="card">
        <p className="text-[10px] sm:text-[11px] tracking-[0.16em] text-accent-gold uppercase">Terms</p>
        <h2 className="text-lg sm:text-xl font-bold mt-1">What you can check</h2>
        <Stagger className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => (
            <StaggerItem key={pillar.tag} className="rounded-xl p-3" style={CARD}>
              <p className="text-[9px] font-mono tracking-[0.16em] text-text-muted uppercase">{pillar.tag}</p>
              <p className="text-[11px] font-semibold mt-1 leading-tight">{pillar.title}</p>
              <p className="text-[10px] text-text-muted mt-1.5 leading-relaxed">{pillar.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
