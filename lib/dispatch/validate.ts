/**
 * Server-side validation for the L2 Dispatch signup.
 *
 * The browser validates too, for a useful form experience — but this file is the
 * authority. Nothing here trusts a list id, a consent flag or an interest name
 * that the client supplied.
 */

import { normalizeEmail } from '@/lib/payments/validate'
import { normaliseInterests, type DispatchInterestId } from './interests'

export interface DispatchSignup {
  firstName: string
  email: string
  interests: DispatchInterestId[]
  consent: true
}

export type DispatchField = 'firstName' | 'email' | 'consent' | 'interests' | 'form'

export type DispatchValidation =
  | { ok: true; value: DispatchSignup }
  | { ok: false; field: DispatchField; error: string }

/** Control characters, angle brackets and line breaks have no place in a name. */
const NAME_RE = /[^\s\d\-'.]/u
const DISALLOWED_NAME_RE = /[\u0000-\u001F\u007F<>]/u
const MAX_NAME = 80
const MAX_RAW_BODY = 4096

export function parseDispatchSignup(body: unknown): DispatchValidation {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, field: 'form', error: 'Invalid request.' }
  }

  const record = body as Record<string, unknown>

  const rawName = typeof record.firstName === 'string' ? record.firstName : ''
  const firstName = rawName.replace(/\s+/g, ' ').trim()

  if (!firstName) {
    return { ok: false, field: 'firstName', error: 'Enter your first name.' }
  }
  if (firstName.length > MAX_NAME) {
    return { ok: false, field: 'firstName', error: 'That name is too long.' }
  }
  if (DISALLOWED_NAME_RE.test(firstName) || !NAME_RE.test(firstName)) {
    return { ok: false, field: 'firstName', error: 'Enter a valid first name.' }
  }

  const email = normalizeEmail(record.email)
  if (!email) {
    return { ok: false, field: 'email', error: 'Enter a valid email address.' }
  }

  if (record.consent !== true) {
    return {
      ok: false,
      field: 'consent',
      error: 'Tick the consent box so we can email you. We cannot subscribe you without it.',
    }
  }

  const rawInterests = record.interests
  if (rawInterests !== undefined && !Array.isArray(rawInterests)) {
    return { ok: false, field: 'interests', error: 'Choose from the listed interests.' }
  }
  if (Array.isArray(rawInterests) && rawInterests.length > 12) {
    return { ok: false, field: 'interests', error: 'Choose from the listed interests.' }
  }

  return {
    ok: true,
    value: {
      firstName,
      email,
      interests: normaliseInterests(rawInterests),
      consent: true,
    },
  }
}

/** True when the JSON body is larger than any legitimate signup. */
export function bodyTooLarge(raw: string): boolean {
  return raw.length > MAX_RAW_BODY
}
