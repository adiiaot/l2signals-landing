// Paystack plan codes, keyed by `tier:period`.
//
// Created on the live account 2026-11-29 (L2 Signals — Lite/Standard/Pro ×
// Monthly/Quarterly/Annual, NGN). `standard:monthly` reuses the original
// single-price plan (₦50,000/month) renamed to match the ladder, so the legacy
// fee and the Standard monthly price stay the same number.
//
// The code is used as a GATE, not as the charge: `/api/pay/paystack/init`
// charges `tierPrice()` from `config/payments` as a one-off transaction and does
// NOT pass `plan` to Paystack. That is deliberate — passing a plan code makes
// Paystack create an auto-charging subscription, and a renewal that lands
// without the operator extending access would take a member's money and leave
// them locked out. Renewal stays manual until a webhook path extends membership.
//
// If a tier/period has no code here, the "Pay online" rail hides itself for that
// selection and the other rails keep working.

import type { PeriodId } from './tiers'
import type { TierId } from './types'

export type PaystackPlanKey = `${TierId}:${PeriodId}`

export const PAYSTACK_PLANS: Partial<Record<PaystackPlanKey, string>> = {
  'lite:monthly': 'PLN_c6qck5qcz8ipfkp',
  'lite:quarterly': 'PLN_gl5hv0mn0w6t4om',
  'lite:annual': 'PLN_2c05q0emmjpckhh',
  'standard:monthly': 'PLN_1rpll0yh8ygmvm6',
  'standard:quarterly': 'PLN_3efscix9dzhvupf',
  'standard:annual': 'PLN_t3n6rkfahhb99is',
  'pro:monthly': 'PLN_4y9qvuonoodov48',
  'pro:quarterly': 'PLN_wn3g89kh33ze655',
  'pro:annual': 'PLN_rknateuwj7qcvw2',
}

export function paystackPlanFor(tier: string, period: string): string | null {
  return PAYSTACK_PLANS[`${tier}:${period}` as PaystackPlanKey] || null
}

export function hasAnyPaystackPlan(): boolean {
  return Object.keys(PAYSTACK_PLANS).length > 0
}
