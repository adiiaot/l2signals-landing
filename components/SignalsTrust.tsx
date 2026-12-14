import { Stagger, StaggerItem } from './Reveal'

const CARD = { background: 'rgb(var(--surface-overlay-rgb))', border: '1px solid var(--glass-border)' } as const

const PILLARS = [
  {
    tag: 'The record',
    title: 'Every outcome is logged, including the losses',
    body: 'Wins, partials, losses and unfilled signals are recorded and labelled — not a highlight reel.',
  },
  {
    tag: 'The execution',
    title: 'The order type is published',
    body: 'Each setup states order type, entry, stop, target and expiry, and the exit rule when the target is below 1R.',
  },
  {
    tag: 'The boundary',
    title: 'Access, not control of your account',
    body: 'You keep your funds, broker and decisions. No custody, no passwords, no promised return.',
  },
  {
    tag: 'The process',
    title: 'Payments are verified, not assumed',
    body: 'A success redirect is not proof. Checks precede a single-use invite, and one reference cannot back two memberships.',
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
        <p className="text-[10px] sm:text-[11px] tracking-[0.16em] text-accent-gold uppercase">How trust is built</p>
        <h2 className="text-lg sm:text-xl font-bold mt-1">Trust is built from things you can check</h2>
        <p className="text-xs sm:text-sm text-text-secondary mt-2 max-w-2xl leading-relaxed">
          These are the terms the product is run on, and each one is verifiable from the published record rather
          than taken on trust.
        </p>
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
