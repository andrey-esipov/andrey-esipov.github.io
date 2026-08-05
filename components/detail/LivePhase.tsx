'use client'

import { useLocalTime } from '@/components/motion/useLocalTime'
import { PERSON } from '@/lib/content'

type LivePhaseProps = {
  className?: string
}

/**
 * The site's connective tissue, carried onto the case studies: a live read of
 * the real hour in Andrey's city and the day-phase it falls into, which is the
 * same thing the theme is named after. It ties the palette on screen to an
 * actual clock, so the page "knows what time it is" the way the homepage does.
 *
 * Renders a stable placeholder until hydrated to avoid an SSR mismatch, and
 * uses solid `ink` / `ink-soft` (never an opacity modifier) so it holds
 * contrast in `night`.
 */
export function LivePhase({ className = '' }: LivePhaseProps) {
  const { time, phaseLabel, ready } = useLocalTime()
  const city = PERSON.location.split(',')[0]

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-hairline bg-surface/80 px-3 py-1.5 text-body-sm text-ink shadow-pill backdrop-blur-sm ${className}`}
    >
      <span className="relative inline-flex h-1.5 w-1.5" aria-hidden>
        <span className="absolute inset-0 rounded-full bg-accent/60 pulse-soft" />
        <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-accent" />
      </span>
      <span className="text-ink-soft">{city}</span>
      <span aria-hidden className="text-ink-soft">·</span>
      <span className="tabular-nums text-ink">{ready ? time : '—'}</span>
      <span aria-hidden className="text-ink-soft">·</span>
      <span className="text-ink-soft">{ready ? phaseLabel : 'local time'}</span>
    </span>
  )
}
