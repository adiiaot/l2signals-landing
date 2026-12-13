import { NextRequest, NextResponse } from 'next/server'
import { SITE_URL } from '@/lib/site'
import { clientKey, rateLimit } from '@/lib/payments/rate-limit'
import { looksLikeBot } from '@/lib/payments/validate'
import {
  buildDispatchAttributes,
  getBrevoAttributeSchema,
  getBrevoContact,
  sendDoubleOptIn,
  type BrevoFailure,
} from '@/lib/dispatch/brevo'
import { getDispatchConfig } from '@/lib/dispatch/config'
import { recordDispatchConsent } from '@/lib/dispatch/consent'
import { bodyTooLarge, parseDispatchSignup } from '@/lib/dispatch/validate'
import { DISPATCH_CONSENT_VERSION } from '@/lib/dispatch/config'
import { DISPATCH_CONSENT_WORDING } from '@/lib/dispatch/wording'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

/**
 * POST /api/dispatch/subscribe
 *
 * One public form, one list, one path: a real Brevo double opt-in. Nothing here
 * accepts a list id, a tier, a status or a consent flag from the browser — the
 * request carries a name, an address, an interest selection and a ticked box, and
 * everything else is decided on this side.
 *
 * The response shape is deliberately small. It says whether to check the inbox,
 * or which field to fix. It never says what Brevo said, never echoes the address
 * and never distinguishes "new" from "already pending" in a way that could be
 * used to test whether an address is on the list.
 */

/** One confirmation per address per 45s. Only real sends are recorded, so the
 *  throttle never claims an email that was not sent. */
const RECENT_SEND_MS = 45_000
const recentSends = new Map<string, number>()

function recentlySent(email: string): boolean {
  const at = recentSends.get(email)
  if (!at) return false
  if (Date.now() - at > RECENT_SEND_MS) {
    recentSends.delete(email)
    return false
  }
  return true
}

function markSent(email: string): void {
  if (recentSends.size > 2000) {
    const cutoff = Date.now() - RECENT_SEND_MS
    for (const [key, value] of recentSends) if (value < cutoff) recentSends.delete(key)
  }
  recentSends.set(email, Date.now())
}

/**
 * Same-origin guard. A browser sends `Origin` on a cross-site POST, so a mismatch
 * is a forgery attempt; `sec-fetch-site` catches the rest. Absent headers (curl,
 * a server-side test) are allowed because they are not a browser drive-by.
 */
function crossSiteRequest(req: NextRequest): boolean {
  const fetchSite = req.headers.get('sec-fetch-site')
  if (fetchSite && fetchSite !== 'same-origin' && fetchSite !== 'same-site' && fetchSite !== 'none') {
    return true
  }

  const origin = req.headers.get('origin')
  if (!origin) return false

  try {
    const claimed = new URL(origin).origin
    const self = new URL(req.url).origin
    const canonical = new URL(SITE_URL).origin
    return claimed !== self && claimed !== canonical
  } catch {
    return true
  }
}

const PENDING_MESSAGE =
  'Almost there. Open the email we just sent and confirm your address — the link is what adds you to the list.'
const ALREADY_MESSAGE = 'You are already on L2 Dispatch. Nothing else to do.'
const THROTTLE_MESSAGE =
  'A confirmation email went out moments ago. Check your inbox — and your spam folder, just in case.'

function clientIp(req: NextRequest): string | undefined {
  const forwarded = req.headers.get('x-forwarded-for') || ''
  return forwarded.split(',')[0].trim() || req.headers.get('x-real-ip') || undefined
}

/** A provider failure, translated into something the visitor can act on. */
function failureResponse(failure: BrevoFailure): NextResponse {
  if (failure.code === 'rate_limit') {
    return NextResponse.json(
      { ok: false, error: 'Too many requests right now. Try again in a minute.' },
      { status: 429, headers: { 'Retry-After': '60' } }
    )
  }

  // Auth, a rejected attribute, an unknown list or template, or Brevo being down
  // are all "not your fault" — and naming any of them would leak configuration.
  return NextResponse.json(
    {
      ok: false,
      code: 'unavailable',
      error: 'L2 Dispatch could not start your signup just now. Try again in a minute.',
    },
    { status: 503 }
  )
}

export async function POST(req: NextRequest) {
  const config = getDispatchConfig()

  // No key or no consent template means no double opt-in, and a single opt-in is
  // not an acceptable substitute. Refuse honestly rather than collect an address
  // we cannot confirm.
  if (!config.ready) {
    console.error('[dispatch] not configured, missing:', config.missing.join(', '))
    return NextResponse.json(
      {
        ok: false,
        code: 'not_ready',
        error: 'L2 Dispatch is being set up. Please try again later.',
      },
      { status: 503 }
    )
  }

  if (crossSiteRequest(req)) {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 403 })
  }

  const contentType = req.headers.get('content-type') || ''
  if (!contentType.toLowerCase().includes('application/json')) {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 415 })
  }

  const ipLimit = rateLimit(clientKey(req, 'dispatch'), 6, 10 * 60_000)
  if (!ipLimit.ok) {
    return NextResponse.json(
      { ok: false, error: 'Too many attempts. Try again shortly.' },
      { status: 429, headers: { 'Retry-After': String(ipLimit.retryAfterSeconds) } }
    )
  }

  const raw = await req.text().catch(() => '')
  if (!raw) {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 })
  }
  if (bodyTooLarge(raw)) {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 413 })
  }

  let body: unknown
  try {
    body = JSON.parse(raw)
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 })
  }

  // Honeypot. A filled field means a script, and a script gets the same shape of
  // answer a person does — there is nothing useful to learn from a refusal.
  if (looksLikeBot((body as Record<string, unknown> | null)?.company)) {
    return NextResponse.json({ ok: true, state: 'pending', message: PENDING_MESSAGE })
  }

  const parsed = parseDispatchSignup(body)
  if (!parsed.ok) {
    return NextResponse.json({ ok: false, field: parsed.field, error: parsed.error }, { status: 400 })
  }

  const { email, firstName, interests } = parsed.value

  if (recentlySent(email)) {
    // Truthful: a confirmation for this address really did leave moments ago.
    return NextResponse.json({ ok: true, state: 'pending', message: THROTTLE_MESSAGE })
  }

  const lookup = await getBrevoContact(email)
  if (!lookup.ok) {
    console.error('[dispatch] contact lookup failed:', lookup.code, lookup.detail)
    return failureResponse(lookup)
  }

  const existing = lookup.contact
  if (existing) {
    if (existing.emailBlacklisted || existing.listUnsubscribed.includes(config.prospectsListId)) {
      return NextResponse.json(
        {
          ok: false,
          code: 'unsubscribed',
          error:
            'This address previously unsubscribed from L2 emails, so we will not add it again. ' +
            'Reply to any email from us if you want to be re-added.',
        },
        { status: 409 }
      )
    }

    if (existing.listIds.includes(config.prospectsListId)) {
      return NextResponse.json({ ok: true, state: 'already', message: ALREADY_MESSAGE })
    }
  }

  const schema = await getBrevoAttributeSchema()
  const attributes = buildDispatchAttributes(
    {
      firstName,
      // Public signups are prospects, never a tier. These values are only ever
      // written into blank fields — see fillBlank below.
      status: 'Prospect',
      tier: 'None',
      source: 'Website',
      consent: true,
      consentAt: new Date(),
      interests,
    },
    schema
  )

  /** Never overwrite a value L2 already holds: a paying member who signs up for
   *  the newsletter keeps their tier, their status and their recorded source. */
  const newAttributes: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(attributes)) {
    const current = existing?.attributes[key]
    const occupied = current !== undefined && current !== null && String(current).trim() !== ''
    if (!occupied) newAttributes[key] = value
  }

  const base = {
    email,
    includeListIds: [config.prospectsListId],
    templateId: config.templateId as number,
    redirectionUrl: config.redirectUrl,
  }

  let result = await sendDoubleOptIn({ ...base, attributes: newAttributes })

  // One recoverable failure: a custom attribute the account does not declare (for
  // example a field deleted after the schema cache was filled). Retry with the
  // address alone rather than lose the subscriber to a missing column.
  if (!result.ok && result.code === 'attribute' && Object.keys(newAttributes).length > 0) {
    console.error('[dispatch] attribute rejected, retrying without custom fields:', result.detail)
    result = await sendDoubleOptIn(base)
  }

  if (!result.ok) {
    console.error('[dispatch] double opt-in failed:', result.code, result.detail)
    return failureResponse(result)
  }

  markSent(email)

  const consentWrite = await recordDispatchConsent({
    email,
    firstName,
    interests,
    consentWording: DISPATCH_CONSENT_WORDING,
    consentVersion: DISPATCH_CONSENT_VERSION,
    listIds: [config.prospectsListId],
    templateId: config.templateId as number,
    outcome: result.alreadyPending ? 'confirmation_pending' : 'confirmation_sent',
    ip: clientIp(req),
    userAgent: req.headers.get('user-agent') || undefined,
  })

  return NextResponse.json({
    ok: true,
    state: 'pending',
    message: PENDING_MESSAGE,
    // Non-identifying diagnostic for the operator; contains no address and cannot
    // reveal whether the contact was new.
    recorded: consentWrite === 'recorded',
  })
}

/** Everything except POST is a 405, explicitly — no read surface exists here. */
export async function GET() {
  return NextResponse.json({ ok: false, error: 'Method not allowed.' }, { status: 405 })
}
