// Calls the REAL pricing function the /pay page and every payment route use,
// with the config the live page is serving, and checks the whole ladder.
import { tierPrice, TIER_IDS, PERIOD_IDS } from '../lib/payments/tiers'

// exactly what /pay served to the browser
const config = {
  plan: { ngn: 50000, usd: 40, days: 31, graceDays: 5 },
  tiers: {
    lite: { ngn: 30000, usd: 24 },
    standard: { ngn: 50000, usd: 40 },
    pro: { ngn: 100000, usd: 80 },
  },
}

const expected: Record<string, { ngn: number; usd: number; days: number }> = {
  'lite:monthly': { ngn: 30000, usd: 24, days: 31 },
  'lite:quarterly': { ngn: 90000, usd: 72, days: 90 },
  'lite:annual': { ngn: 300000, usd: 240, days: 365 },
  'standard:monthly': { ngn: 50000, usd: 40, days: 31 },
  'standard:quarterly': { ngn: 150000, usd: 120, days: 90 },
  'standard:annual': { ngn: 500000, usd: 400, days: 365 },
  'pro:monthly': { ngn: 100000, usd: 80, days: 31 },
  'pro:quarterly': { ngn: 300000, usd: 240, days: 90 },
  'pro:annual': { ngn: 1000000, usd: 800, days: 365 },
}

let pass = 0
let fail = 0
for (const tier of TIER_IDS) {
  for (const period of PERIOD_IDS) {
    const key = `${tier}:${period}`
    const got = tierPrice(config as never, tier, period)
    const want = expected[key]
    const ok = got.ngn === want.ngn && got.usd === want.usd && got.days === want.days
    if (ok) pass++
    else fail++
    console.log(
      (ok ? 'OK   ' : 'FAIL ') +
        key.padEnd(20) +
        `₦${got.ngn}`.padStart(11) +
        ` $${got.usd}`.padStart(8) +
        ` ${got.days}d`.padStart(6) +
        (ok ? '' : `   expected ₦${want.ngn} $${want.usd} ${want.days}d`)
    )
  }
}
console.log(`\n${pass} passed, ${fail} failed`)
process.exit(fail ? 1 : 0)
