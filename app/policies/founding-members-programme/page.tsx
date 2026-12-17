import type { Metadata } from 'next'
import PolicyShell from '../../../components/PolicyShell'
import { POLICIES } from '../../../data/policies'

export const metadata: Metadata = {
  alternates: { canonical: '/policies/founding-members-programme' },
  title: 'Founding Members Programme',
  description: 'The L2 Signals Founding Members Programme: an invitation-based membership for a limited group, with the access route, fee display and the performance-based extension rules.',
}

const pdf = POLICIES.find(p => p.slug === 'founding-members-programme')?.pdf
const box = { background: 'rgb(var(--surface-overlay-rgb))', border: '1px solid var(--glass-border)' } as const

export default function FoundingMembersProgrammePage() {
  return (
    <PolicyShell
      slug="founding-members-programme"
      title="Founding Members Programme"
      pdf={pdf}
      intro={
        <>
          The Founding Members Programme is the invitation-based membership through which L2 Signals is currently
          offered to a limited group of traders who want access to the platform&apos;s systematic intraday setups
          while the business continues to develop its technology, validate its strategies and improve delivery
          infrastructure. Access is by invitation only.
        </>
      }
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <div className="rounded-xl p-3" style={box}><p className="text-[10px] tracking-[0.14em] text-text-muted uppercase">Programme status</p><p className="text-sm font-bold mt-1">Invitation only</p></div>
        <div className="rounded-xl p-3" style={box}><p className="text-[10px] tracking-[0.14em] text-text-muted uppercase">Access route</p><p className="text-sm font-bold mt-1">Invitation, then acceptance of these documents</p></div>
        <div className="rounded-xl p-3" style={box}><p className="text-[10px] tracking-[0.14em] text-text-muted uppercase">Service</p><p className="text-sm font-bold mt-1">Premium access to L2 Signals</p></div>
      </div>

      <section>
        <h2 className="text-sm font-bold text-text-primary mt-4">1. Programme overview</h2>
        <p>L2 Signals is being developed to provide a structured, rules-based approach to intraday trading through a deterministic signal engine that identifies opportunities using predefined market conditions and technical filters. The founding programme introduces a limited group of members to the service while the platform continues to develop. Founding members receive access to the designated signal group and the benefits expressly described in this document and the applicable policies.</p>
      </section>

      <section>
        <h2 className="text-sm font-bold text-text-primary">2. Membership capacity</h2>
        <p>Founding membership is limited and closes when L2 Signals decides. A place is confirmed only after the applicable payment is verified. Expressing interest, or being invited, does not itself constitute a paid subscription or guarantee a place. L2 Signals may close the programme when it reaches the capacity it has set, and is not obliged to publish that number.</p>
        <p className="mt-2">Enrolment is opened ahead of the first paid period so that an invited member can arrange payment without a deadline falling in the first working days of January. Any closing date for enrolment is communicated to invited members through the designated official channel. Enrolment does not extend the capacity of the programme, and a place is not reserved by expressing an intention to pay.</p>
      </section>

      <section>
        <h2 className="text-sm font-bold text-text-primary">3. Fee and payment</h2>
        <p>The fee for an access period, and the period itself, are shown on the payment page and only after the reader has accepted the Subscription Terms, the Trading Risk Disclosure and this programme&apos;s conditions. The amount is set server-side for the chosen method and is not published in advance of that acceptance.</p>
        <p className="mt-2">Accepted methods may include Nigerian naira, US dollars and supported cryptocurrencies. Where crypto is accepted, the amount, supported network, address and requirements are communicated on the payment page — members must ensure payments use the correct asset, network and details.</p>
        <p className="mt-2">Where a founding enrolment is verified before 1 January 2027, the first paid subscription period begins on 1 January 2027 and runs for the standard period shown on the payment page; access between verification and that date is provided without additional charge. Where a founding enrolment is verified on or after 1 January 2027, the first paid subscription period begins on the date the payment is verified and runs for the standard period. For the avoidance of doubt, a first paid period that begins in January 2027 is assessed under section 5 against the official net R for the calendar month of January 2027.</p>
      </section>

      <section>
        <h2 className="text-sm font-bold text-text-primary">4. Membership access</h2>
        <p>A confirmed founding member receives access to the designated L2 Signals signal group for the duration of their active subscription. The service may include the instrument and direction, proposed entry price or zone, stop-loss, take-profit level(s), signal status and updates, and other trading information made available. The exact signal format and delivery process are described before payment and in the private group.</p>
        <p className="mt-2">Membership provides access to the signal service. It does not automatically include unrestricted access to the underlying application, source code, internal strategy parameters, administrative tools or signal-generation infrastructure. Additional features are included only where expressly stated in the applicable membership offer.</p>
      </section>

      <section>
        <h2 className="text-sm font-bold text-text-primary">5. Founding member performance-based extension</h2>
        <p>L2 Signals will provide eligible founding members with a one-time additional month of access if the eligible signals recorded during the calendar month in which their first paid subscription period begins produce a cumulative net result below zero R, measured in R-multiples. Conditions:</p>
        <ol className="list-decimal ml-4 space-y-1 mt-1">
          <li>The member must hold an eligible first paid subscription.</li>
          <li>The calendar month in which that first paid period begins must have concluded.</li>
          <li>The eligible signals must have been evaluated under the Performance Measurement Policy.</li>
          <li>The cumulative net result for that period must be below zero R.</li>
          <li>The member receives one additional month of access without an additional subscription charge.</li>
        </ol>
        <p className="mt-2">A result of zero R or above does not qualify. The extension is available only once per founding member, applies exclusively in relation to the calendar month in which the first paid subscription period begins, and is not provided for subsequent paid months.</p>
      </section>

      <section>
        <h2 className="text-sm font-bold text-text-primary">6. Nature of the extension</h2>
        <p>The extension is an additional service-access benefit. It is not a cash refund, reimbursement of trading losses, compensation for losses in a personal account, or a guarantee that future signals will be profitable, and it does not guarantee recovery of previous losses or a positive result during the additional month. Members remain responsible for their own decisions, execution, sizing and risk management. Eligibility is based on official L2 Signals records, not individual account profit or loss.</p>
      </section>

      <section>
        <h2 className="text-sm font-bold text-text-primary">7. Subscription continuation and cancellation</h2>
        <p>After the initial paid period, members may continue under the applicable renewal terms. Members who qualify retain access for the extension period without an additional charge; after it ends they may renew or discontinue. Members who do not qualify may cancel under the applicable cancellation terms. Cancellation does not automatically entitle a member to a refund for a completed period; refund requests are handled under the Refunds &amp; Cancellations policy, and nothing excludes a right you have under applicable law.</p>
      </section>

      <section>
        <h2 className="text-sm font-bold text-text-primary">8. Trading risk and performance limitations</h2>
        <p>Trading involves risk, including the possibility of losing some or all of the capital allocated to trading. Historical results, backtests, forward tests and previously profitable signals do not guarantee future performance. Actual results may differ from published outcomes because of spreads, slippage, execution delays, broker conditions, volatility and individual practices. L2 Signals does not promise a specific win rate, profit factor, monthly return or profit amount, and the performance-based extension must not be interpreted as a guarantee of profitability.</p>
      </section>

      <section>
        <h2 className="text-sm font-bold text-text-primary">9. Application access and service security</h2>
        <p>Founding membership grants access to the designated signal service, not unrestricted access to the underlying application or internal infrastructure. Members must not bypass access controls, interfere with the signal-generation system, access administrative functions without authorisation, exploit vulnerabilities, redistribute restricted content, or share private credentials without authorisation.</p>
      </section>

      <section>
        <h2 className="text-sm font-bold text-text-primary">10. Programme updates</h2>
        <p>L2 Signals may refine service delivery, technical infrastructure and procedures as development progresses. Material changes affecting the agreed price, membership benefits or extension eligibility are communicated in accordance with the applicable terms and consumer-protection requirements. No change retroactively removes an extension benefit a member has already qualified for.</p>
      </section>

      <section>
        <h2 className="text-sm font-bold text-text-primary">11. Acceptance of terms</h2>
        <p>Participation is subject to the Subscription Terms and Conditions, Performance Measurement Policy, Founding Member Extension Policy, Trading Risk Disclosure, and other applicable service policies. Members are expected to review and accept the applicable terms before their subscriptions are activated.</p>
      </section>
    </PolicyShell>
  )
}
