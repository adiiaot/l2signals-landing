/**
 * Consent evidence for L2 Dispatch.
 *
 * Brevo records the address, the lists and the attributes. It does not record
 * what the person was shown when they ticked the box — and that is the part that
 * matters if anyone ever asks whether the consent was informed.
 *
 * So every accepted request also writes one small Firestore document:
 *
 *   dispatchConsents/{sha256(email)}
 *
 * The document id is a hash rather than the address so the collection cannot be
 * enumerated from a leaked export, and the email itself is kept beside it because
 * an erasure request ("delete everything you hold about me") cannot be actioned
 * from a hash alone.
 *
 * Two deliberate constraints:
 *  - This is BEST EFFORT. A Firestore outage must never cost a subscriber their
 *    confirmation email, so the caller ignores the result.
 *  - The raw IP is never stored. A truncated SHA-256 is enough to correlate an
 *    abuse pattern and is not enough to reconstruct the address.
 */

import { createHash } from 'node:crypto'
import { FieldValue } from 'firebase-admin/firestore'
import { getAdminDb, hasAdminCredentials } from '@/lib/firebase-admin'

export const DISPATCH_CONSENT_COLLECTION = 'dispatchConsents'

export interface DispatchConsentRecord {
  email: string
  firstName: string
  interests: string[]
  /** Exact sentence shown beside the checkbox, not a reference to it. */
  consentWording: string
  consentVersion: string
  listIds: number[]
  templateId: number
  outcome: 'confirmation_sent' | 'confirmation_pending'
  ip?: string
  userAgent?: string
}

export type DispatchConsentWrite = 'recorded' | 'skipped' | 'failed'

function hash(value: string): string {
  return createHash('sha256').update(value).digest('hex')
}

export function emailHash(email: string): string {
  return hash(email.trim().toLowerCase())
}

/** 16 hex characters is a correlation key, not an identifier. */
export function ipFingerprint(ip: string | undefined): string | null {
  const value = ip?.trim()
  if (!value || value === 'unknown') return null
  return hash(value).slice(0, 16)
}

function errorName(error: unknown): string {
  return error instanceof Error ? error.name : 'UnknownError'
}

export async function recordDispatchConsent(record: DispatchConsentRecord): Promise<DispatchConsentWrite> {
  if (!hasAdminCredentials()) return 'skipped'

  try {
    const db = getAdminDb()
    const id = emailHash(record.email)
    const ref = db.collection(DISPATCH_CONSENT_COLLECTION).doc(id)
    const existing = await ref.get()

    if (existing.exists) {
      await ref.set(
        {
          outcome: record.outcome,
          templateId: record.templateId,
          lastRequestAt: FieldValue.serverTimestamp(),
          requestCount: FieldValue.increment(1),
        },
        { merge: true }
      )
      return 'recorded'
    }

    await ref.set({
      email: record.email,
      emailHash: id,
      firstName: record.firstName,
      interests: record.interests,
      source: 'website',
      consentVersion: record.consentVersion,
      consentWording: record.consentWording,
      consentedAt: FieldValue.serverTimestamp(),
      listIds: record.listIds,
      templateId: record.templateId,
      outcome: record.outcome,
      ipHash: ipFingerprint(record.ip),
      userAgent: (record.userAgent ?? '').slice(0, 200),
      firstRequestAt: FieldValue.serverTimestamp(),
      lastRequestAt: FieldValue.serverTimestamp(),
      requestCount: 1,
    })

    return 'recorded'
  } catch (error) {
    // Name only: a Firestore error can echo a document path, and a document path
    // is a hash of somebody's email address.
    console.error('[dispatch] consent record failed:', errorName(error))
    return 'failed'
  }
}
