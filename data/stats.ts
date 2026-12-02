// Public performance figures — R, win/loss counts and study windows only.
//
// Rules for this file:
//  - No money amounts (account balances, profit in currency units). Results are
//    published as wins, losses, unfilled setups and R.
//  - Keep the study window attached to the figure: a back-test is not a live
//    result, and mixing windows is what makes a set of numbers misleading.
//  - Numbers here are currently not rendered anywhere. The live ledger comes
//    from `/api/ledger`; the back-tested study is `components/BacktestStudy.tsx`.

/** Live operator execution ledger (demo account) — counts are read at runtime. */
export const demoStats = {
  label: 'LIVE',
  account: 'demo',
  note: 'Balances and currency profit are not published. See /api/ledger for the recorded trades.',
}

/** Live operator execution ledger (prop-firm account). */
export const propStats = {
  label: 'LIVE',
  account: 'prop',
  firm: 'Equity Edge',
  phase: 'p2',
  note: 'Balances and currency profit are not published. See /api/ledger for the recorded trades.',
}

/** Back-tested study — the primary evidence. Never mixed with live figures. */
export const engineStats = {
  label: 'BACK-TESTED',
  // 5-year run on broker M15/H1/H4/D1 candles (2022 → 2026), current validated
  // config (TP 3.0R, hold 3 trading days, mean-reversion book OFF — it was a
  // look-ahead artifact — DOWN correction, EMA-slope filter, macro-agreement gate
  // on for the trend modules), scored the way the live ledger scores it: a full
  // win pays the trade's own target rather than a fixed figure, and spread +
  // slippage are deducted.
  // Derived by `l2signal_web/scripts/e023-full-study.ts` on the look-ahead-fixed
  // backtester. Restated 2026-12-02 after the look-ahead fix; the prior
  // 4,749-trade / +875.4R study was inflated by that bug and is superseded.
  studyYears: 5.0,
  studyTrades: 6120,
  studyWR: 51.4,
  studyAvgR: 0.39,
  studyNetR: 2386,
  studyPF: 1.81,
}
