// Tier and period metadata for `/pay`.
//
// Prices live in `config/payments.tiers` (edited from the web dashboard) — never
// here. This module only knows the *shape* of the ladder and how a period
// multiplies it, so the browser and the server can price a selection from the
// same source and agree.
//
// Pricing rule (build-prompt §0.1):
//   monthly   = 1 × the tier's monthly price        (config.plan.days)
//   quarterly = 3 × the monthly price                (90 days)
//   annual    = 10 × the monthly price               (365 days — two months free)

import type { TierId } from './types'

export type { TierId }

export type PeriodId = 'monthly' | 'quarterly' | 'annual'

export const TIER_IDS: TierId[] = ['lite', 'standard', 'pro']

export const TIER_META: Record<TierId, { label: string; blurb: string; features: string[] }> = {
  lite: {
    label: 'Lite',
    blurb: 'The signal feed, capped.',
    features: ['2 intraday signals a day', 'Private Telegram group', 'Public performance record'],
  },
  standard: {
    label: 'Standard',
    blurb: 'The desk, with the tools.',
    features: [
      '8 intraday signals a day',
      '2 swing setups a month',
      '2 print-desk predictions a month',
      'Prop-firm account management',
      'Sizing and risk calculator',
      'Official historical records',
    ],
  },
  pro: {
    label: 'Pro',
    blurb: 'Everything, personalised.',
    features: [
      'Unlimited intraday, swing and print desk',
      'Personal dashboard',
      'Editable personal records',
      'Trade journal and R:R tracking',
      'Personal metrics and analytics',
    ],
  },
}

export const PERIOD_META: { id: PeriodId; label: string; days: number; multiplier: number }[] = [
  { id: 'monthly', label: 'Monthly', days: 0, multiplier: 1 },
  { id: 'quarterly', label: 'Quarterly', days: 90, multiplier: 3 },
  { id: 'annual', label: 'Annual', days: 365, multiplier: 10 },
]

export const PERIOD_IDS: PeriodId[] = PERIOD_META.map((p) => p.id)

export function isTierId(value: unknown): value is TierId {
  return typeof value === 'string' && (TIER_IDS as string[]).includes(value)
}

export function isPeriodId(value: unknown): value is PeriodId {
  return typeof value === 'string' && (PERIOD_IDS as string[]).includes(value)
}

export interface TierPrice {
  ngn: number
  usd: number
  days: number
}

/** The slice of the config the pricing needs — satisfied by both the full
 *  `PaymentsConfig` and the client-safe `PublicPayConfig`. */
export interface TierPricingConfig {
  plan: { days: number }
  tiers: Record<TierId, { ngn: number; usd: number }>
}

/**
 * Price a selection from the config. Monthly keeps `config.plan.days` so the
 * subscription length never changes as a side effect of adding tiers.
 */
export function tierPrice(config: TierPricingConfig, tier: TierId, period: PeriodId): TierPrice {
  const base = config.tiers[tier] ?? config.tiers.standard
  const meta = PERIOD_META.find((p) => p.id === period) ?? PERIOD_META[0]
  const days = period === 'monthly' ? config.plan.days : meta.days

  return {
    ngn: Math.round(base.ngn * meta.multiplier),
    usd: Math.round(base.usd * meta.multiplier * 100) / 100,
    days,
  }
}

export function tierLabel(tier: TierId): string {
  return TIER_META[tier]?.label ?? tier
}

export function periodLabel(period: PeriodId): string {
  return PERIOD_META.find((p) => p.id === period)?.label ?? period
}
