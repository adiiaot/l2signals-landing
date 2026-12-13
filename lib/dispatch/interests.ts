/**
 * Communication interests offered on the L2 Dispatch form.
 *
 * Shared by the browser form and the server validator so a choice can never be
 * invented by the client. Order is the order shown on the page.
 */

export const DISPATCH_INTERESTS = [
  {
    id: 'company',
    label: 'Company announcements',
    description: 'Registration, policy, hiring and business notices.',
  },
  {
    id: 'research',
    label: 'Trading desk updates and research',
    description: 'What the desk is watching, measuring and learning.',
  },
  {
    id: 'product',
    label: 'Product releases and app updates',
    description: 'L2 Signals, the EA, indicators and the member app.',
  },
  {
    id: 'all',
    label: 'All L2 communications',
    description: 'Everything the business publishes, in one channel.',
  },
] as const

export type DispatchInterestId = (typeof DISPATCH_INTERESTS)[number]['id']

export const DISPATCH_INTEREST_IDS: DispatchInterestId[] = DISPATCH_INTERESTS.map((interest) => interest.id)

export function isDispatchInterest(value: unknown): value is DispatchInterestId {
  return typeof value === 'string' && (DISPATCH_INTEREST_IDS as string[]).includes(value)
}

/**
 * Normalise a submitted selection: drop unknown ids, de-duplicate, keep the
 * declared order, and collapse to `['all']` when the subscriber asked for
 * everything (so later segmentation has one unambiguous answer).
 */
export function normaliseInterests(value: unknown): DispatchInterestId[] {
  if (!Array.isArray(value)) return []
  const chosen = new Set(value.filter(isDispatchInterest))
  if (chosen.has('all')) return ['all']
  return DISPATCH_INTEREST_IDS.filter((id) => chosen.has(id))
}
