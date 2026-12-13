/**
 * Brevo client for L2 Dispatch — server only.
 *
 * Three calls matter here and nothing else:
 *   GET  /contacts/{email}                     does this person already exist?
 *   GET  /contacts/attributes                  which attributes can we write?
 *   POST /contacts/doubleOptinConfirmation     start a real double opt-in
 *
 * Two rules shape the error handling:
 *
 *  1. The browser must never learn what Brevo said. Errors are mapped to a small
 *     set of codes, and the caller decides the user-facing sentence. A raw
 *     provider message can name an attribute, a list or an account state that is
 *     not the visitor's business.
 *  2. The API key never leaves this module. It is read from the server config on
 *     every call and passed as a header; it is never logged, returned or included
 *     in an error string.
 *
 * The double opt-in endpoint is deliberately the ONLY way a website signup is
 * created. Single opt-in (`POST /contacts`) would put an unconfirmed address on a
 * marketing list, which is exactly what the consent box on the page promises not
 * to do.
 */

import { getDispatchConfig } from './config'

const BREVO_BASE = 'https://api.brevo.com/v3'
const TIMEOUT_MS = 12_000

export type BrevoErrorCode =
  /** Key missing, revoked or lacking the contacts scope. */
  | 'auth'
  /** Brevo rejected a custom attribute name or value. */
  | 'attribute'
  /** Account-wide sending/API quota. */
  | 'rate_limit'
  /** Duplicate contact or duplicate request — often benign. */
  | 'duplicate'
  /** Malformed request (bad email, unknown list, missing template). */
  | 'invalid'
  /** Network, timeout or 5xx — retryable by the visitor later. */
  | 'unavailable'

export interface BrevoFailure {
  ok: false
  code: BrevoErrorCode
  status: number | null
  /** Trimmed provider message for server-side logs. Never returned to a browser. */
  detail: string
}

export interface BrevoContact {
  id: number | null
  email: string
  emailBlacklisted: boolean
  smsBlacklisted: boolean
  listIds: number[]
  listUnsubscribed: number[]
  attributes: Record<string, unknown>
}

export type BrevoContactLookup = { ok: true; contact: BrevoContact | null } | BrevoFailure

/* ------------------------------------------------------------------------- *
 * Transport
 * ------------------------------------------------------------------------- */

interface RawResponse {
  ok: true
  status: number
  body: unknown
}

type RawResult = RawResponse | BrevoFailure

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {}
}

function readString(record: Record<string, unknown>, key: string): string {
  const value = record[key]
  return typeof value === 'string' ? value.trim() : ''
}

/** Keep a provider message for the server log, bounded and free of newlines. */
function safeDetail(message: string): string {
  return message.replace(/\s+/g, ' ').slice(0, 240)
}

function failure(status: number | null, code: BrevoErrorCode, detail: string): BrevoFailure {
  return { ok: false, code, status, detail: safeDetail(detail) }
}

/**
 * Classify a Brevo rejection. Attribute errors arrive as a generic
 * `invalid_parameter`, so the message has to be read as well as the code — that
 * is the only way to tell "one of your custom fields does not exist" apart from
 * "the email is malformed", and the first is recoverable by retrying without the
 * custom fields.
 */
export function classifyBrevoError(status: number, code: string, message: string): BrevoErrorCode {
  if (status === 401 || status === 403) return 'auth'
  if (status === 429) return 'rate_limit'

  const haystack = `${code} ${message}`.toLowerCase()
  if (haystack.includes('duplicate')) return 'duplicate'
  if (haystack.includes('attribute')) return 'attribute'
  if (haystack.includes('not enough credits') || haystack.includes('quota')) return 'rate_limit'

  if (status === 408 || status >= 500) return 'unavailable'
  return 'invalid'
}

async function call(
  path: string,
  init: { method: 'GET' | 'POST'; body?: unknown } = { method: 'GET' }
): Promise<RawResult> {
  const { apiKey } = getDispatchConfig()
  if (!apiKey) {
    return { ok: false, code: 'auth', status: null, detail: 'BREVO_API_KEY is not set' }
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)

  let response: Response
  try {
    response = await fetch(`${BREVO_BASE}${path}`, {
      method: init.method,
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        'api-key': apiKey,
      },
      body: init.body === undefined ? undefined : JSON.stringify(init.body),
      signal: controller.signal,
      cache: 'no-store',
    })
  } catch (error) {
    const aborted = error instanceof Error && error.name === 'AbortError'
    return {
      ok: false,
      code: 'unavailable',
      status: null,
      detail: aborted ? 'Brevo request timed out' : 'Brevo request failed',
    }
  } finally {
    clearTimeout(timer)
  }

  const text = await response.text().catch(() => '')
  let body: unknown = null
  if (text) {
    try {
      body = JSON.parse(text)
    } catch {
      body = null
    }
  }

  if (response.ok) return { ok: true, status: response.status, body }

  const record = asRecord(body)
  const code = readString(record, 'code')
  const message = readString(record, 'message')
  return failure(
    response.status,
    classifyBrevoError(response.status, code, message),
    `${response.status} ${code || 'error'}${message ? ` — ${message}` : ''}`
  )
}

/* ------------------------------------------------------------------------- *
 * Contact lookup
 * ------------------------------------------------------------------------- */

function numberArray(value: unknown): number[] {
  if (!Array.isArray(value)) return []
  return value
    .map((entry) => (typeof entry === 'number' ? entry : Number(entry)))
    .filter((entry) => Number.isFinite(entry))
}

/**
 * Look up one contact. A 404 is a normal answer — it means "we have not emailed
 * this person before" — so it returns `{ ok: true, contact: null }` rather than a
 * failure the caller has to special-case.
 */
export async function getBrevoContact(email: string): Promise<BrevoContactLookup> {
  const result = await call(`/contacts/${encodeURIComponent(email)}`)

  if (!result.ok) {
    if (result.status === 404) return { ok: true, contact: null }
    return result
  }

  const record = asRecord(result.body)
  return {
    ok: true,
    contact: {
      id: typeof record.id === 'number' ? record.id : null,
      email: readString(record, 'email') || email,
      emailBlacklisted: record.emailBlacklisted === true,
      smsBlacklisted: record.smsBlacklisted === true,
      listIds: numberArray(record.listIds),
      listUnsubscribed: numberArray(record.listUnsubscribed),
      attributes: asRecord(record.attributes),
    },
  }
}

/* ------------------------------------------------------------------------- *
 * Attribute schema
 * ------------------------------------------------------------------------- */

export type BrevoAttributeType =
  | 'text'
  | 'user'
  | 'number'
  | 'float'
  | 'boolean'
  | 'date'
  | 'id'
  | 'category'
  | string

export interface AttributeSchema {
  ok: boolean
  types: Map<string, BrevoAttributeType>
}

/** Cheap schema cache — attribute types change when a human edits Brevo, not per request. */
const SCHEMA_TTL_MS = 10 * 60_000
let schemaCache: { at: number; value: AttributeSchema } | null = null

export async function getBrevoAttributeSchema(): Promise<AttributeSchema> {
  if (schemaCache && Date.now() - schemaCache.at < SCHEMA_TTL_MS) return schemaCache.value

  const result = await call('/contacts/attributes')
  if (!result.ok) {
    // Do not cache a failure: a transient outage must not disable custom fields
    // for ten minutes after it clears.
    return { ok: false, types: new Map() }
  }

  const record = asRecord(result.body)
  const list = Array.isArray(record.attributes) ? record.attributes : []
  const types = new Map<string, BrevoAttributeType>()

  for (const entry of list) {
    const attribute = asRecord(entry)
    const name = readString(attribute, 'name').toUpperCase()
    if (!name) continue
    types.set(name, readString(attribute, 'type').toLowerCase() || 'text')
  }

  const value: AttributeSchema = { ok: types.size > 0, types }
  if (value.ok) schemaCache = { at: Date.now(), value }
  return value
}

/* ------------------------------------------------------------------------- *
 * Attribute construction
 * ------------------------------------------------------------------------- */

export interface DispatchAttributeInput {
  firstName: string
  /** Public signups always start here; a paying member is never written over. */
  status: string
  tier: string
  source: string
  consent: boolean
  consentAt: Date
  interests: string[]
}

/** Brevo's `date` attributes take a calendar date, not an ISO timestamp. */
export function brevoDate(date: Date): string {
  return date.toISOString().slice(0, 10)
}

function coerce(type: BrevoAttributeType, value: string | boolean): unknown {
  if (typeof value === 'boolean') return value
  switch (type) {
    case 'boolean': {
      const lowered = value.toLowerCase()
      return lowered === 'true' || lowered === '1' || lowered === 'yes'
    }
    case 'number':
    case 'float':
    case 'id': {
      const parsed = Number(value)
      return Number.isFinite(parsed) ? parsed : value
    }
    default:
      return value
  }
}

/**
 * Build the attributes for a NEW public subscriber.
 *
 * `createdAt` makes the date unambiguous: only fields that a public signup is
 * allowed to introduce are written. `L2_STATUS`, `L2_TIER` and `L2_SOURCE` are
 * only ever *created* — the route checks the existing contact first and fills
 * blanks rather than overwriting, so a paying member who signs up for the
 * newsletter keeps their tier.
 *
 * Custom fields are sent only when the account actually declares them: Brevo
 * rejects the whole request for one unknown name, and losing a confirmed
 * subscriber to a missing column would be a self-inflicted outage. FIRSTNAME is a
 * built-in attribute on every account.
 */
export function buildDispatchAttributes(
  input: DispatchAttributeInput,
  schema: AttributeSchema
): Record<string, unknown> {
  const candidate: Array<[string, string | boolean]> = [
    ['FIRSTNAME', input.firstName],
    ['L2_STATUS', input.status],
    ['L2_TIER', input.tier],
    ['L2_SOURCE', input.source],
    ['L2_CONSENT', input.consent],
    ['L2_CONSENT_DATE', brevoDate(input.consentAt)],
  ]

  if (input.interests.length) candidate.push(['L2_INTERESTS', input.interests.join(',')])

  const attributes: Record<string, unknown> = {}
  for (const [name, value] of candidate) {
    const type = schema.types.get(name)
    // FIRSTNAME is always safe; everything else must be declared by the account.
    if (name !== 'FIRSTNAME' && !type) continue
    attributes[name] = coerce(type ?? 'text', value)
  }

  return attributes
}

/* ------------------------------------------------------------------------- *
 * Double opt-in
 * ------------------------------------------------------------------------- */

export interface DoiRequest {
  email: string
  /** Omit entirely when empty so Brevo does not reject an empty object. */
  attributes?: Record<string, unknown>
  includeListIds: number[]
  templateId: number
  redirectionUrl: string
}

export type DoiResult = { ok: true; alreadyPending: boolean } | BrevoFailure

/**
 * Start a double opt-in.
 *
 * `duplicate_request` is not a failure. Brevo returns it when the same address
 * asked for a confirmation recently, and the honest answer to the visitor is
 * still "check your inbox" — the mail already exists. Treating it as an error
 * would tell a real person their signup broke.
 */
export async function sendDoubleOptIn(request: DoiRequest): Promise<DoiResult> {
  const payload: Record<string, unknown> = {
    email: request.email,
    includeListIds: request.includeListIds,
    templateId: request.templateId,
    redirectionUrl: request.redirectionUrl,
  }
  if (request.attributes && Object.keys(request.attributes).length > 0) {
    payload.attributes = request.attributes
  }

  const result = await call('/contacts/doubleOptinConfirmation', { method: 'POST', body: payload })
  if (result.ok) return { ok: true, alreadyPending: false }
  if (result.code === 'duplicate') return { ok: true, alreadyPending: true }
  return result
}
