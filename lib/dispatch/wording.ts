/**
 * The consent sentence shown beside the checkbox on /dispatch.
 *
 * It lives in its own module because two things must agree on it exactly: the
 * checkbox the visitor ticks, and the record stored as evidence of what they were
 * shown. A version string alone cannot prove wording; the sentence itself can.
 *
 * Keep this honest. Subscribing is not membership, not an invitation and not a
 * relationship with the trading desk — the page promises none of those, and this
 * sentence must not imply them either.
 */

export const DISPATCH_CONSENT_WORDING =
  'I agree to receive emails from L2 Signals Services about company announcements, ' +
  'trading-desk updates, product releases and the L2 Signals platform. I understand ' +
  'I can unsubscribe at any time from any email, and that subscribing does not create ' +
  'a membership, an invitation or a trading relationship.'

/** Shown under the form. Short because the consent box already carries the detail. */
export const DISPATCH_PRIVACY_LINE =
  'Your address is used for these emails only. It is stored with Brevo, our email provider, and never sold or shared for advertising.'
