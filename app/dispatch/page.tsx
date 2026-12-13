import type { Metadata } from 'next'
import { ArrowRight, Lock, Mail, ShieldCheck, Unlink } from 'lucide-react'
import Reveal, { Stagger, StaggerItem } from '@/components/Reveal'
import { PROOF_EMAIL, TELEGRAM_CHANNEL_URL, TELEGRAM_SUPPORT_URL } from '@/lib/payments/links'
import DispatchExperience from './DispatchExperience'
import './dispatch.css'

export const metadata: Metadata = {
  alternates: { canonical: '/dispatch' },
  title: 'L2 Dispatch — the L2 Signals letter',
  description:
    'L2 Dispatch is the L2 Signals letter: desk notes, product releases, measured research and business announcements. Double opt-in, one email, unsubscribe in a click.',
  openGraph: {
    title: 'L2 Dispatch — the L2 Signals letter',
    description:
      'Desk notes, product releases and measured research from L2 Signals Services. Double opt-in, one email, unsubscribe in a click.',
    url: '/dispatch',
    type: 'website',
  },
}

/**
 * Why these five and not a longer list: each one is something the business can
 * actually send today. A newsletter page that promises a weekly market call, a
 * trade idea or member access would be describing a product that does not exist —
 * L2 Signals is invitation-only and the letter is not a route into it.
 */
const REASONS = [
  {
    title: 'Desk notes, not signal spam',
    body:
      'What the engine was watching, which setups it took, and the ones it declined and why. The reasoning is the point — not a call to copy blindly.',
  },
  {
    title: 'Product releases, first',
    body:
      'When the L2 EA, the indicator or the member app reaches a milestone, the letter says so plainly, with what works and what does not yet.',
  },
  {
    title: 'Measured research',
    body:
      'The studies behind the engine — including the months that lost and the assumptions that were wrong. Numbers are labelled live or back-tested, never merged.',
  },
  {
    title: 'Business announcements',
    body:
      'Registration, policy changes, access windows and term updates. The things a client or member should hear from us rather than discover on a page.',
  },
  {
    title: 'One list, one switch',
    body:
      'A plain email, no drip sequence and no upsell funnel. Unsubscribe from any message and the address is not re-added.',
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
                Welcome to L2 Dispatch. Your address is confirmed and recorded, so there is nothing
                left to do — the next letter will arrive in your inbox.
              </p>

              <p className="dispatch-confirm-note">
                Every email carries a one-click unsubscribe in the footer. Use it and the address is
                not added again.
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
                <li>Confirmation recorded</li>
                <li>One list, one switch</li>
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
                Notes from the desk, product releases and measured research, sent as a letter rather
                than a feed. Free to join, confirmed by email, and one click to leave.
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
                <li>Written by the desk, not an agency</li>
                <li>Unsubscribe from any email</li>
              </ul>
            </>
          )}
        </div>
      </section>

      {/* Why subscribe */}
      <section className="dispatch-section" id="why">
        <div className="dispatch-shell">
          <Reveal>
            <p className="dispatch-eyebrow">Why subscribe</p>
            <h2 className="dispatch-heading">What actually arrives.</h2>
            <p className="dispatch-sub">
              Five kinds of email, and nothing else. If a letter has none of them, it does not get
              sent — which is why the list is quiet rather than weekly.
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
              <span className="dispatch-card__index">06</span>
              <h3 className="dispatch-card__title">What never arrives</h3>
              <p className="dispatch-card__body">
                No trade calls to copy, no profit claims, no guaranteed outcomes and no invitation
                to the private group. Those live behind a different door.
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
            <p className="dispatch-eyebrow">How this list is run</p>
            <h2 className="dispatch-heading">Consent first, evidence kept.</h2>
            <p className="dispatch-sub">
              Four commitments, written down because they are the parts people are right to ask
              about before typing an address into a form.
            </p>
          </Reveal>

          <Stagger className="dispatch-trust">
            <StaggerItem className="dispatch-trust__item">
              <h3 className="dispatch-trust__title">
                <ShieldCheck size={16} strokeWidth={2.2} aria-hidden="true" />
                Double opt-in, always
              </h3>
              <p className="dispatch-trust__body">
                The form sends a confirmation email. Until the link inside it is opened, the address
                is not on the list and receives nothing. We do not use single opt-in, and we do not
                add addresses collected somewhere else.
              </p>
            </StaggerItem>

            <StaggerItem className="dispatch-trust__item">
              <h3 className="dispatch-trust__title">
                <Mail size={16} strokeWidth={2.2} aria-hidden="true" />
                What is stored
              </h3>
              <p className="dispatch-trust__body">
                The address, the first name you type, the topics you pick and a record of the consent
                wording and time. Nothing else is asked for, and the record is kept so a later
                question about consent can be answered. Details in the{' '}
                <a href="/privacy">privacy policy</a>.
              </p>
            </StaggerItem>

            <StaggerItem className="dispatch-trust__item">
              <h3 className="dispatch-trust__title">
                <Unlink size={16} strokeWidth={2.2} aria-hidden="true" />
                Leaving is one click
              </h3>
              <p className="dispatch-trust__body">
                Every email carries an unsubscribe link, and it works immediately. An address that
                unsubscribed is not re-added by this form — a deliberate refusal, so a change of mind
                has to come from you, not from us.
              </p>
            </StaggerItem>

            <StaggerItem className="dispatch-trust__item">
              <h3 className="dispatch-trust__title">
                <Lock size={16} strokeWidth={2.2} aria-hidden="true" />
                Not a membership
              </h3>
              <p className="dispatch-trust__body">
                Subscribing creates no account, no invitation and no access to L2 Signals. It is a
                mailing list. Membership of the private product is by invitation and is agreed
                separately, in writing.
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
              The letter is the long form. Short updates and replies happen elsewhere.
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
            Prefer to talk? Message <a href={TELEGRAM_SUPPORT_URL} target="_blank" rel="noopener noreferrer">@aotayoL2</a>{' '}
            on Telegram or email <a href={`mailto:${PROOF_EMAIL}`}>{PROOF_EMAIL}</a>. L2 Signals
            Services builds trading software and tools; the letter reports research and product
            news, it is not financial advice and never a promise of profit. Read the{' '}
            <a href="/legal">legal and risk documents</a> before acting on anything published.
          </p>
        </div>
      </section>
    </div>
  )
}
