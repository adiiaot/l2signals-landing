import type { Metadata } from 'next'
import { ArrowRight, Lock, Mail, ShieldCheck, Unlink } from 'lucide-react'
import Reveal, { Stagger, StaggerItem } from '@/components/Reveal'
import { PROOF_EMAIL, TELEGRAM_CHANNEL_URL, TELEGRAM_SUPPORT_URL } from '@/lib/payments/links'
import DispatchExperience from './DispatchExperience'
import './dispatch.css'

export const metadata: Metadata = {
  alternates: { canonical: '/dispatch' },
  title: 'L2 Dispatch — the L2 Signals letter',
  description: 'Desk notes, product releases and research from L2 Signals Services. Confirmed by email, unsubscribe any time.',
  openGraph: {
    title: 'L2 Dispatch — the L2 Signals letter',
    description: 'Desk notes, product releases and research from L2 Signals Services. Confirmed by email, unsubscribe any time.',
    url: '/dispatch',
    type: 'website',
  },
}

/**
 * Why these four and not a longer list: each one is something the business can
 * actually send today. A newsletter page that promises a weekly market call, a
 * trade idea or member access would be describing a product that does not exist —
 * L2 Signals is invitation-only and the letter is not a route into it.
 */
const REASONS = [
  {
    title: 'Desk notes',
    body: 'What the engine watched, the setups it took and the ones it skipped.',
  },
  {
    title: 'Product releases',
    body: 'Updates on L2 EA, indicators and the member app.',
  },
  {
    title: 'Research',
    body: 'What we tested, what failed and what changed.',
  },
  {
    title: 'Business updates',
    body: 'Registration, policies, access changes and terms.',
  },
]

export default function DispatchPage({
  searchParams,
}: {
  searchParams?: { confirmed?: string | string[] }
}) {
  /**
   * Brevo returns the visitor to /dispatch?confirmed=1 after they click the link.
   * The confirmation is rendered as the hero itself, on the server, because the
   * one thing a person who just confirmed should not have to do is scroll past a
   * subscribe pitch to find out whether it worked. Deciding this in the browser
   * would paint the unconfirmed hero first and then swap it under them.
   */
  const confirmedParam = searchParams?.confirmed
  const confirmed = Array.isArray(confirmedParam)
    ? confirmedParam.includes('1')
    : confirmedParam === '1'

  return (
    <div className="dispatch-page">
      {/* Hero */}
      <section className="dispatch-hero">
        <div className="dispatch-shell">
          <p className="dispatch-kicker">
            <span className="dispatch-kicker__line" aria-hidden="true" />
            {confirmed ? 'L2 Dispatch · subscription confirmed' : 'L2 Dispatch · the L2 Signals letter'}
          </p>

          {confirmed ? (
            <>
              <h1 className="dispatch-title">
                <span className="text-metal-white">You are on</span>{' '}
                <span className="text-metal-green">the list.</span>
              </h1>

              <p className="dispatch-lede" role="status">
                Your address is confirmed. The next letter will arrive in your inbox.
              </p>

              <p className="dispatch-confirm-note">
                Every email has a one-click unsubscribe.
              </p>

              <div className="dispatch-hero__actions">
                <a href="#why" className="btn-primary rounded-full px-6 py-3 text-xs">
                  What arrives
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
                <a href="/" className="btn-secondary rounded-full px-6 py-3 text-xs">
                  Back to l2signals.com
                </a>
              </div>

              <ul className="dispatch-facts">
                <li>Confirmed</li>
                <li>One-click unsubscribe</li>
                <li>No membership created</li>
              </ul>
            </>
          ) : (
            <>
              <h1 className="dispatch-title">
                <span className="text-metal-white">Stay Connected</span>{' '}
                <span className="text-metal-green">to L2.</span>
              </h1>

              <p className="dispatch-lede">
                Desk notes, product releases and research from L2 Signals Services. Free, confirmed by
                email, unsubscribe any time.
              </p>

              <div className="dispatch-hero__actions">
                <a href="#subscribe" className="btn-primary rounded-full px-6 py-3 text-xs">
                  Subscribe to the letter
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
                <a href="#why" className="btn-secondary rounded-full px-6 py-3 text-xs">
                  What arrives
                </a>
              </div>

              <p className="dispatch-hero__note">
                No fee · No membership required · Double opt-in
              </p>

              <ul className="dispatch-facts">
                <li>Sent when there is something to say</li>
                <li>From the desk</li>
                <li>Unsubscribe any time</li>
              </ul>
            </>
          )}
        </div>
      </section>

      {/* Why subscribe */}
      <section className="dispatch-section" id="why">
        <div className="dispatch-shell">
          <Reveal>
            <p className="dispatch-eyebrow">What arrives</p>
            <h2 className="dispatch-heading">Four kinds of email.</h2>
            <p className="dispatch-sub">
              Sent when there is something worth sharing, not on a fixed schedule.
            </p>
          </Reveal>

          <Stagger className="dispatch-grid">
            {REASONS.map((reason, index) => (
              <StaggerItem key={reason.title} className="dispatch-card">
                <span className="dispatch-card__index">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="dispatch-card__title">{reason.title}</h3>
                <p className="dispatch-card__body">{reason.body}</p>
              </StaggerItem>
            ))}

            <StaggerItem className="dispatch-card">
              <span className="dispatch-card__index">05</span>
              <h3 className="dispatch-card__title">What never arrives</h3>
              <p className="dispatch-card__body">
                Trade calls to copy, profit claims, guarantees or invitations to the private group.
              </p>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      {/* Form */}
      <section className="dispatch-section" id="subscribe">
        <div className="dispatch-shell">
          <DispatchExperience />
        </div>
      </section>

      {/* Trust */}
      <section className="dispatch-section">
        <div className="dispatch-shell">
          <Reveal>
            <p className="dispatch-eyebrow">Privacy</p>
            <h2 className="dispatch-heading">Consent first.</h2>
            <p className="dispatch-sub">
              How your address is handled.
            </p>
          </Reveal>

          <Stagger className="dispatch-trust">
            <StaggerItem className="dispatch-trust__item">
              <h3 className="dispatch-trust__title">
                <ShieldCheck size={16} strokeWidth={2.2} aria-hidden="true" />
                Double opt-in
              </h3>
              <p className="dispatch-trust__body">
                You are only added after clicking the confirmation link. We never add addresses
                collected elsewhere.
              </p>
            </StaggerItem>

            <StaggerItem className="dispatch-trust__item">
              <h3 className="dispatch-trust__title">
                <Mail size={16} strokeWidth={2.2} aria-hidden="true" />
                What is stored
              </h3>
              <p className="dispatch-trust__body">
                Your email, first name, chosen topics and the date you consented. Details in the{' '}
                <a href="/privacy">privacy policy</a>.
              </p>
            </StaggerItem>

            <StaggerItem className="dispatch-trust__item">
              <h3 className="dispatch-trust__title">
                <Unlink size={16} strokeWidth={2.2} aria-hidden="true" />
                Unsubscribe in one click
              </h3>
              <p className="dispatch-trust__body">
                Every email has an unsubscribe link. Unsubscribed addresses are not added again.
              </p>
            </StaggerItem>

            <StaggerItem className="dispatch-trust__item">
              <h3 className="dispatch-trust__title">
                <Lock size={16} strokeWidth={2.2} aria-hidden="true" />
                Not a membership
              </h3>
              <p className="dispatch-trust__body">
                This is a mailing list. It does not create an account or access to L2 Signals.
              </p>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      {/* Channels */}
      <section className="dispatch-section">
        <div className="dispatch-shell">
          <Reveal>
            <h2 className="dispatch-heading">Other ways to follow.</h2>
            <p className="dispatch-sub">
              Short updates and replies.
            </p>
          </Reveal>

          <div className="dispatch-channels">
            <a
              className="dispatch-channel"
              href={TELEGRAM_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ArrowRight size={16} aria-hidden="true" />
              <span className="dispatch-channel__text">
                <span className="dispatch-channel__label">Telegram channel</span>
                <span className="dispatch-channel__value">t.me/l2signals</span>
              </span>
            </a>

            <a
              className="dispatch-channel"
              href="https://x.com/l2signals"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ArrowRight size={16} aria-hidden="true" />
              <span className="dispatch-channel__text">
                <span className="dispatch-channel__label">X</span>
                <span className="dispatch-channel__value">x.com/l2signals</span>
              </span>
            </a>

            <a className="dispatch-channel" href={`mailto:${PROOF_EMAIL}`}>
              <Mail size={16} aria-hidden="true" />
              <span className="dispatch-channel__text">
                <span className="dispatch-channel__label">Reply to a person</span>
                <span className="dispatch-channel__value">{PROOF_EMAIL}</span>
              </span>
            </a>
          </div>

          <p className="dispatch-closing">
            Questions? Message <a href={TELEGRAM_SUPPORT_URL} target="_blank" rel="noopener noreferrer">@aotayoL2</a>{' '}
            on Telegram or email <a href={`mailto:${PROOF_EMAIL}`}>{PROOF_EMAIL}</a>. This letter is not financial
            advice. Read the <a href="/legal">legal and risk documents</a> before acting on anything published.
          </p>
        </div>
      </section>
    </div>
  )
}
