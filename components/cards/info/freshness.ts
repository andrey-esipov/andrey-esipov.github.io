/**
 * Freshness math for the Now card.
 *
 * A /now section only earns trust if it reads as current. We never want stale
 * content to quietly present itself as fresh, so we derive the age from the
 * real `updated` string in content and let the card change its treatment as the
 * content gets older (live → aging → stale).
 *
 * Pure and dependency-free so it can be reasoned about and unit-checked without
 * a render. Callers pass `now` in (rather than reading the clock here) to keep
 * this deterministic and to sidestep server/client hydration drift.
 */

export type FreshnessState = 'fresh' | 'aging' | 'stale'

export type Freshness = {
  /** Whole months since the update, floored at 0. Null when unparseable. */
  monthsAgo: number | null
  state: FreshnessState
  /** "this month" · "last month" · "4 months old". Empty when unparseable. */
  relative: string
  /** Prefix for the label: "Updated" while recent, "Last updated" once stale. */
  prefix: string
  /** True only while genuinely current, i.e. safe to show a live indicator. */
  isLive: boolean
}

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']

/** Parses "Apr 2026" (month name + year) into the first of that month. */
export function parseUpdated(updated: string): Date | null {
  const match = updated.trim().toLowerCase().match(/^([a-z]{3,})\.?\s+(\d{4})$/)
  if (!match) return null
  const monthIndex = MONTHS.indexOf(match[1].slice(0, 3))
  if (monthIndex < 0) return null
  return new Date(Number(match[2]), monthIndex, 1)
}

export function describeFreshness(updated: string, now: Date): Freshness {
  const then = parseUpdated(updated)
  if (!then) {
    return { monthsAgo: null, state: 'fresh', relative: '', prefix: 'Updated', isLive: false }
  }

  const rawMonths =
    (now.getFullYear() - then.getFullYear()) * 12 + (now.getMonth() - then.getMonth())
  const monthsAgo = Math.max(0, rawMonths)

  const relative =
    monthsAgo <= 0 ? 'this month' : monthsAgo === 1 ? 'last month' : `${monthsAgo} months old`

  const state: FreshnessState = monthsAgo <= 2 ? 'fresh' : monthsAgo <= 5 ? 'aging' : 'stale'

  return {
    monthsAgo,
    state,
    relative,
    prefix: state === 'stale' ? 'Last updated' : 'Updated',
    isLive: state === 'fresh',
  }
}
