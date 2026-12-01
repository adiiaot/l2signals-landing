import { NextRequest, NextResponse } from 'next/server'
import { hasAdminCredentials } from '@/lib/firebase-admin'
import {
  claimIsUsable,
  findClaimById,
  findClaimByPaystackReference,
  markClaimSubmitted,
  recordPayment,
} from '@/lib/payments/claims'
import { getPaymentsConfig } from '@/lib/payments/config'
import { attachConsentPayment, resolvePaystackConsent } from '@/lib/payments/consent'
import { isValidWebhookSignature, verifyTransaction } from '@/lib/payments/paystack'
import { isPeriodId, isTierId, tierPrice } from '@/lib/payments/tiers'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

/**
 * POST /api/pay/paystack/webhook — authoritative confirmation.
 *
 * Configure this URL on the Paystack dashboard. Signature is HMAC-SHA512 of the RAW
 * body, so the body is read as text and never re-serialised. The charge is then
 * re-verified against the API: the webhook proves a charge happened, verifying proves
 * it is the charge we expected.
 */
export async function POST(req: NextRequest) {
  if (!hasAdminCredentials()) {
    // 503 (not 200) so Paystack keeps retrying: if the service account is added
    // within their retry window, the charge still gets recorded.
    console.error('[pay] paystack webhook: Firebase Admin credentials missing')
    return NextResponse.json({ ok: false, error: 'Not configured' }, { status: 503 })
  }

  const raw = await req.text()
  const signature = req.headers.get('x-paystack-signature')
  if (!isValidWebhookSignature(raw, signature)) {
    console.warn('[pay] paystack webhook: bad signature')
    return NextResponse.json({ ok: false, error: 'Invalid signature' }, { status: 401 })
  }

  let event: { event?: string; data?: { reference?: string } }
  try {
    event = JSON.parse(raw)
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON' }, { status: 400 })
  }

  if (event?.event !== 'charge.success') {
    return NextResponse.json({ ok: true, ignored: event?.event || 'unknown' })
  }

  const reference = event.data?.reference
  if (!reference) return NextResponse.json({ ok: true, ignored: 'no-reference' })

  try {
    const transaction = await verifyTransaction(reference)
    if (transaction.status !== 'success') {
      return NextResponse.json({ ok: true, ignored: `status:${transaction.status}` })
    }

    const config = await getPaymentsConfig()
    const currency = transaction.currency === 'USD' ? 'USD' : 'NGN'
    const metadata = transaction.metadata as
      | { claimId?: string; consentId?: string; tier?: string; period?: string }
      | null
      | undefined

    // Same rule as `/api/pay/paystack/verify`: price the charge from the tier and
    // period the checkout was opened for. No tier in metadata falls back to
    // Standard monthly, which is the retired single price — old references still
    // reconcile exactly as they did before the ladder existed.
    const tier = isTierId(metadata?.tier) ? metadata.tier : 'standard'
    const period = isPeriodId(metadata?.period) ? metadata.period : 'monthly'
    const ladder = tierPrice(config, tier, period)
    const expected = currency === 'USD' ? ladder.usd : ladder.ngn
    const paid = transaction.amount / 100

    let claim = await findClaimByPaystackReference(reference)
    if (!claim && metadata?.claimId) claim = await findClaimById(metadata.claimId)
    const usable = claim && claimIsUsable(claim) ? claim : null

    const { consent, issue: consentIssue } = await resolvePaystackConsent({
      consentId: metadata?.consentId || '',
      reference,
      customerEmail: transaction.customer?.email,
    })

    const notes: string[] = []
    if (paid + 0.01 < expected) {
      notes.push(`Amount mismatch — paid ${currency} ${paid.toFixed(2)}, expected ${currency} ${expected.toFixed(2)}`)
    }
    if (consentIssue) {
      notes.push(`${consentIssue} — do not grant access until checked`)
    }

    const result = await recordPayment({
      email: consent?.email || usable?.email || transaction.customer?.email || '',
      method: 'paystack',
      provider: 'paystack',
      amount: paid,
      currency,
      reference,
      claim: usable,
      adminNotes: notes.join(' · '),
      tier,
      period,
      planDays: ladder.days,
      consentId: consent?.id || '',
      consentVersions: consent?.accepted || {},
      consentAcceptedAt: consent?.createdAt || null,
      idempotent: true,
    })

    if (!result.ok) {
      // Return 500 so Paystack retries — a lost charge notification is worse than a retry.
      console.error('[pay] webhook could not record payment:', result.error)
      return NextResponse.json({ ok: false, error: result.error }, { status: 500 })
    }

    if (consent) {
      await attachConsentPayment(consent.id, result.paymentId, reference).catch((error) =>
        console.error('[pay] webhook could not attach payment to consent:', error)
      )
    }

    if (usable) await markClaimSubmitted(usable.id).catch(() => undefined)

    return NextResponse.json({ ok: true, paymentId: result.paymentId, duplicate: result.duplicate })
  } catch (error) {
    console.error('[pay] webhook processing failed:', error)
    return NextResponse.json({ ok: false, error: 'Processing failed' }, { status: 500 })
  }
}
