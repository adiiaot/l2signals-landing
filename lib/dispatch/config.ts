/**
 * L2 Dispatch — server-only configuration.
 *
 * Brevo owns delivery, contact storage and automation. This file only resolves
 * WHICH account, WHICH lists and WHICH consent template the website writes to —
 * the browser never chooses any of it.
 *
 * Never import this module from a client component. The API key in particular
 * must not be reachable from the browser bundle.
 */

import { SITE_URL } from '@/lib/site'

/** Lists that exist in the Brevo account. IDs are overridable, never inferred. */
export interface DispatchLists {
  prospects: number
  general: number
  lite: number
  standard: number
  pro: number
  former: number
}

const DEFAULT_LISTS: DispatchLists = {
  prospects: 3,
  general: 4,
  lite: 5,
  standard: 6,
  pro: 7,
  former: 8,
}

/** Sender identity printed on the page. Delivery itself is configured in Brevo. */
export const DISPATCH_SENDER = {
  from: 'dispatch@l2signals.com',
  name: 'L2 Signals | Dispatch',
} as const

/**
 * Version of the consent wording shown on /dispatch. Stored beside every
 * request so a later wording change cannot silently inherit old consent.
 */
export const DISPATCH_CONSENT_VERSION = 'dispatch-2026.12.1'

export interface DispatchConfig {
  /** True only when a key is present. The key itself is never sent anywhere else. */
  apiKeyConfigured: boolean
  apiKey: string
  /** Brevo DOI template id. No template, no double opt-in — the route refuses. */
  templateId: number | null
  redirectUrl: string
  lists: DispatchLists
  /** Public signups always land here. Never a paying-member list. */
  prospectsListId: number
  /** Names of missing required env vars, for diagnostics. Never values. */
  missing: string[]
  /** True when the feature can actually start a double opt-in. */
  ready: boolean
}

function envInt(name: string, fallback: number): number {
  const raw = process.env[name]?.trim()
  if (!raw) return fallback
  const parsed = Number(raw)
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback
}

function resolveRedirectUrl(): string {
  const configured = process.env.BREVO_DOI_REDIRECT_URL?.trim()
  const fallback = `${SITE_URL}/dispatch?confirmed=1`
  if (!configured) return fallback

  try {
    const url = new URL(configured)
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.toString()
  } catch {
    // An invalid redirect must not break signup; fall back to the canonical page.
  }

  return fallback
}

/** Brevo returns the template id as a number; env vars always arrive as strings. */
function resolveTemplateId(): number | null {
  const raw = process.env.BREVO_DOI_TEMPLATE_ID?.trim()
  if (!raw) return null
  const parsed = Number(raw)
  if (!Number.isInteger(parsed) || parsed <= 0) return null
  return parsed
}

export function getDispatchConfig(): DispatchConfig {
  const apiKey = process.env.BREVO_API_KEY?.trim() || ''
  const templateId = resolveTemplateId()

  const lists: DispatchLists = {
    prospects: envInt('BREVO_LIST_PROSPECTS', DEFAULT_LISTS.prospects),
    general: envInt('BREVO_LIST_GENERAL', DEFAULT_LISTS.general),
    lite: envInt('BREVO_LIST_LITE', DEFAULT_LISTS.lite),
    standard: envInt('BREVO_LIST_STANDARD', DEFAULT_LISTS.standard),
    pro: envInt('BREVO_LIST_PRO', DEFAULT_LISTS.pro),
    former: envInt('BREVO_LIST_FORMER', DEFAULT_LISTS.former),
  }

  const missing: string[] = []
  if (!apiKey) missing.push('BREVO_API_KEY')
  if (templateId === null) missing.push('BREVO_DOI_TEMPLATE_ID')

  return {
    apiKeyConfigured: Boolean(apiKey),
    apiKey,
    templateId,
    redirectUrl: resolveRedirectUrl(),
    lists,
    prospectsListId: lists.prospects,
    missing,
    ready: Boolean(apiKey) && templateId !== null,
  }
}
