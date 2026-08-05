'use client'

import { useEffect, useState } from 'react'
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'

const STORE_KEY = 'andrey-espresso'

/** Rough count of espressos a serious coffee drinker has had by this hour. */
function expectedCount(): number {
  const h = new Date().getHours()
  if (h < 6) return 0
  if (h < 9) return 1
  if (h < 12) return 2
  if (h < 15) return 3
  return 4
}

export function CoffeeCard() {
  const reduced = useReducedMotion()
  const [count, setCount] = useState(0)

  // Espresso level: 1 = the resting half-full surface, 0 = the bottom of a sip.
  const level = useMotionValue(1)
  const fillY = useTransform(level, [0, 1], [68, 46])
  const fillH = useTransform(level, [0, 1], [0, 22])
  const cremaY = useTransform(level, [0, 1], [68, 46])
  const cremaOp = useTransform(level, [0, 0.2, 1], [0, 0.55, 1])

  // Physical response: the cup presses in on tap, the steam puffs off the top.
  const press = useMotionValue(1)
  const puff = useMotionValue(1)

  useEffect(() => {
    const today = new Date().toDateString()
    let base = expectedCount()
    try {
      const raw = window.localStorage.getItem(STORE_KEY)
      if (raw) {
        const saved = JSON.parse(raw) as { d?: string; n?: number }
        if (saved.d === today && typeof saved.n === 'number') base = Math.max(base, saved.n)
      }
    } catch {
      /* storage unavailable — fall back to the hour estimate */
    }
    setCount(base)
  }, [])

  function persist(n: number) {
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify({ d: new Date().toDateString(), n }))
    } catch {
      /* ignore */
    }
  }

  function tap(e: React.MouseEvent) {
    e.stopPropagation()
    setCount((c) => {
      const n = c + 1
      persist(n)
      return n
    })

    if (reduced) {
      level.set(1)
      return
    }

    // Restart on every tap, so rapid taps read as topping the cup up.
    animate(press, [1, 0.92, 1.03, 1], { duration: 0.5, times: [0, 0.18, 0.55, 1], ease: [0.2, 0.7, 0.3, 1] })
    animate(puff, [1, 1.22, 1], { duration: 0.7, times: [0, 0.28, 1], ease: 'easeOut' })
    animate(level, [level.get(), 0.48, 1], { duration: 0.78, times: [0, 0.36, 1], ease: [0.4, 0, 0.3, 1] })
  }

  return (
    <button
      type="button"
      onClick={tap}
      data-category="about"
      aria-label={`Espresso, ${count} so far today. Tap to brew another.`}
      className="theme-transition group relative flex h-full min-h-[150px] w-full flex-col overflow-hidden rounded-card border border-hairline/60 bg-surface-2 px-5 pb-4 pt-4 text-left shadow-card transition-[transform,box-shadow] duration-[240ms] ease-smooth hover:-translate-y-1 hover:shadow-lifted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg active:translate-y-0 md:min-h-[190px]"
    >
      <header className="flex w-full flex-wrap items-center justify-between gap-x-3 gap-y-0.5">
        <h2 className="whitespace-nowrap text-eyebrow font-semibold uppercase tracking-eyebrow text-ink-soft">
          Espresso
        </h2>
        <p className="whitespace-nowrap text-[10px] font-medium uppercase tracking-eyebrow text-ink-soft transition-colors group-hover:text-accent">
          tap to brew &rarr;
        </p>
      </header>

      {/* One illustration: the steam rises straight off the cup mouth, so the
          cause is unmistakable, and it scales to fill the body of the tile.
          Espresso + crema are illustration materials, not theme tokens. */}
      <motion.div style={{ scale: press }} className="flex min-h-0 flex-1 items-center justify-center py-2">
        <svg
          viewBox="0 -30 100 108"
          className="h-full max-h-[168px] w-auto text-ink"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="cc-brew" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#2D1810" />
              <stop offset="55%"  stopColor="#46220F" />
              <stop offset="100%" stopColor="#5E3017" />
            </linearGradient>
            <linearGradient id="cc-crema" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%"   stopColor="#8E5C30" />
              <stop offset="50%"  stopColor="#B57E48" />
              <stop offset="100%" stopColor="#8E5C30" />
            </linearGradient>
            <clipPath id="cc-inside">
              <path d="M34 26 L36 60 Q37 68 42 68 L58 68 Q63 68 64 60 L66 26 Z" />
            </clipPath>
          </defs>

          {/* Steam — rooted at the cup mouth (y=22), rising and puffing on brew.
              Under reduced motion the wisps hold still at a steady opacity
              rather than animating out to nothing. */}
          <motion.g
            style={{ scale: puff, transformBox: 'fill-box', transformOrigin: '50% 100%' }}
            className="text-ink"
            strokeWidth="1.5"
            strokeOpacity={reduced ? 0.45 : undefined}
          >
            <path className={reduced ? undefined : 'steam-wisp'}              d="M42 22 Q 35 8 42 -6 T 42 -26" />
            <path className={reduced ? undefined : 'steam-wisp steam-wisp-2'} d="M50 22 Q 57 8 50 -6 T 50 -26" />
            <path className={reduced ? undefined : 'steam-wisp steam-wisp-3'} d="M58 22 Q 51 8 58 -6 T 58 -26" />
          </motion.g>

          {/* Espresso liquid */}
          <g clipPath="url(#cc-inside)">
            <motion.rect x="34" width="32" style={{ y: fillY, height: fillH }} fill="url(#cc-brew)" />
          </g>

          {/* Crema — golden ellipse riding the surface */}
          <motion.ellipse cx="50" rx="14" ry="1.6" fill="url(#cc-crema)" style={{ cy: cremaY, opacity: cremaOp }} />
          <motion.ellipse cx="50" rx="11" ry="0.9" fill="#D6A06A" fillOpacity="0.55" style={{ cy: cremaY, opacity: cremaOp }} />

          {/* Outer wall + base */}
          <path d="M30 26 L33 64 Q34 72 42 72 L58 72 Q66 72 67 64 L70 26" />
          {/* Handle */}
          <path d="M69 36 Q82 36 82 48 Q82 60 69 60" />
          {/* Outer rim */}
          <ellipse cx="50" cy="26" rx="20" ry="3.2" />
          {/* Inner wall — faded for the double-wall illusion */}
          <path d="M34 26 L36 60 Q37 68 42 68 L58 68 Q63 68 64 60 L66 26" strokeOpacity="0.55" strokeWidth="1.3" />
          <ellipse cx="50" cy="26" rx="16" ry="2.5" strokeOpacity="0.55" strokeWidth="1.3" />
        </svg>
      </motion.div>

      <div className="flex items-baseline gap-2">
        <motion.span
          key={count}
          initial={reduced ? false : { scale: 0.82, opacity: 0.5 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.32, ease: [0.2, 0.7, 0.3, 1] }}
          className="font-serif text-[30px] leading-none tracking-tight-display text-ink [font-variant-numeric:tabular-nums]"
        >
          {count}
        </motion.span>
        <span className="text-[10px] uppercase tracking-eyebrow text-ink-soft">today</span>
      </div>
    </button>
  )
}
