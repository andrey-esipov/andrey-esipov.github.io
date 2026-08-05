'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useTheme, type Theme } from '../ThemeProvider'
import { useLocalTime } from '../motion/useLocalTime'

type Phase = {
  value: Theme
  label: string
  /** Disc position in the sky, as % of the scene box. */
  x: number
  y: number
}

/** The four phases in the order a day actually moves through them. */
const PHASES: ReadonlyArray<Phase> = [
  { value: 'sunrise', label: 'Sunrise', x: 18, y: 62 },
  { value: 'day',     label: 'Day',     x: 50, y: 20 },
  { value: 'sunset',  label: 'Sunset',  x: 82, y: 62 },
  { value: 'night',   label: 'Night',   x: 66, y: 28 },
]

/**
 * A little horizon. The four themes are named after parts of a day, and the
 * palette is drawn from theme tokens, so the light source travels across the
 * sky as the phase changes. By default the palette follows the real hour in
 * Nashville and rolls over on its own; pinning a phase takes the wheel, and
 * "Follow Nashville" hands it back.
 */
export function ThemeCard() {
  const reduced = useReducedMotion()
  const { theme, setTheme, auto, followLocalTime } = useTheme()
  const local = useLocalTime()

  const index = Math.max(0, PHASES.findIndex((p) => p.value === theme))
  const current = PHASES[index]
  const isNight = current.value === 'night'

  // Taking the wheel: pinning a phase stops the palette rolling with Nashville.
  function step(delta: number) {
    const next = (index + delta + PHASES.length) % PHASES.length
    setTheme(PHASES[next].value)
  }

  const move = reduced
    ? { duration: 0 }
    : { type: 'spring' as const, stiffness: 260, damping: 26, mass: 0.9 }

  return (
    <div
      data-category="meta"
      className="theme-transition relative flex h-full min-h-[150px] flex-col gap-3 overflow-hidden rounded-card border border-hairline/60 bg-surface px-5 pb-4 pt-4 shadow-card"
    >
      <h2 className="text-eyebrow font-semibold uppercase tracking-eyebrow text-ink-soft">Theme</h2>

      {/* The sky. Tap the left half for an earlier phase, the right for a later one. */}
      <div className="relative flex-1">
        <div
          className="theme-transition relative h-full min-h-[80px] w-full overflow-hidden rounded-2xl border border-hairline/60"
          style={{
            backgroundImage:
              'linear-gradient(180deg, rgb(var(--sky)) 0%, rgb(var(--butter)) 74%, rgb(var(--accent) / 0.35) 100%)',
          }}
        >
          {/* Stars, night only */}
          {isNight &&
            [
              { l: 22, t: 30 },
              { l: 40, t: 18 },
              { l: 58, t: 40 },
              { l: 80, t: 24 },
              { l: 33, t: 52 },
            ].map((s, i) => (
              <span
                key={i}
                className="animate-breathe absolute h-[2px] w-[2px] rounded-full bg-ink-soft"
                style={{ left: `${s.l}%`, top: `${s.t}%`, animationDelay: `${i * 0.7}s` }}
                aria-hidden="true"
              />
            ))}

          {/* Sun / moon disc */}
          <motion.div
            aria-hidden="true"
            className="absolute h-5 w-5 rounded-full"
            initial={false}
            animate={{ left: `${current.x}%`, top: `${current.y}%` }}
            transition={move}
            style={{ x: '-50%', y: '-50%' }}
          >
            <div
              className="theme-transition h-full w-full rounded-full"
              style={{
                background: isNight ? 'rgb(var(--ink-soft))' : 'rgb(var(--accent))',
                boxShadow: isNight
                  ? '0 0 10px 1px rgb(var(--ink-soft) / 0.35)'
                  : '0 0 16px 3px rgb(var(--accent) / 0.55)',
              }}
            />
            {/* Crescent bite, night only */}
            {isNight && (
              <div
                className="theme-transition absolute -right-1 top-0 h-full w-full rounded-full"
                style={{ background: 'rgb(var(--surface))' }}
              />
            )}
          </motion.div>

          {/* Horizon */}
          <div className="absolute inset-x-0 bottom-0 h-px bg-ink/15" aria-hidden="true" />

          {/* Big tap zones — no tiny targets to miss. The chevrons stay faintly
              lit so the "take the wheel" affordance reads on touch, not only hover. */}
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Earlier in the day"
            className="group/sky absolute inset-y-0 left-0 z-10 w-1/2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent/60"
          >
            <ChevronLeft
              className="absolute left-1 top-1/2 h-4 w-4 -translate-y-1/2 text-ink opacity-40 transition-opacity group-hover/sky:opacity-80"
              strokeWidth={2.4}
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Later in the day"
            className="group/sky absolute inset-y-0 right-0 z-10 w-1/2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent/60"
          >
            <ChevronRight
              className="absolute right-1 top-1/2 h-4 w-4 -translate-y-1/2 text-ink opacity-40 transition-opacity group-hover/sky:opacity-80"
              strokeWidth={2.4}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Which clock is driving the palette. By default it follows Nashville's
          real hour and rolls over on its own; pinning a phase takes the wheel. */}
      <div className="flex flex-col gap-1.5">
        <div className="flex flex-wrap items-end justify-between gap-x-2 gap-y-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={theme}
              initial={reduced ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: reduced ? 0 : 0.22, ease: [0.2, 0.7, 0.3, 1] }}
              className="font-serif text-[20px] leading-none tracking-tight-card text-ink"
            >
              {current.label}.
            </motion.p>
          </AnimatePresence>

          {local.ready && (
            <span className="flex items-center gap-1.5 whitespace-nowrap text-[10px] font-medium uppercase tracking-eyebrow tabular-nums text-ink-soft">
              <span className="relative flex h-1.5 w-1.5">
                {auto && !reduced && (
                  <span className="pulse-soft absolute inline-flex h-full w-full rounded-full bg-accent" />
                )}
                <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${auto ? 'bg-accent' : 'bg-ink-soft'}`} />
              </span>
              {local.time}
            </span>
          )}
        </div>

        {auto ? (
          <p className="text-body-sm text-ink-soft">Following Nashville&rsquo;s clock.</p>
        ) : (
          <button
            type="button"
            onClick={followLocalTime}
            aria-label={
              local.ready
                ? `Follow Nashville's clock, where it is ${local.phaseLabel}, ${local.time}`
                : "Follow Nashville's clock"
            }
            className="-my-2 flex min-h-[44px] items-center gap-1 self-start whitespace-nowrap rounded-full text-body-sm font-medium text-accent underline decoration-hairline underline-offset-4 transition-colors hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
          >
            Follow Nashville
            <ChevronRight className="h-3 w-3" strokeWidth={2.6} aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Direct selection for keyboard / assistive tech */}
      <div role="radiogroup" aria-label="Choose theme" className="sr-only">
        {PHASES.map((p) => (
          <button
            key={p.value}
            type="button"
            role="radio"
            aria-checked={theme === p.value}
            onClick={() => setTheme(p.value)}
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  )
}
