'use client'

import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ChevronLeft } from 'lucide-react'
import { HOT_TAKES } from '@/lib/content'
import { FOCUS_RING_SURFACE, TILE_INSTRUMENT, TILE_REST } from '../ui/interaction'

const LAST = HOT_TAKES.length - 1

export function HotTakesCard() {
  const reduced = useReducedMotion()
  // `dir` is +1 forward / -1 back, so takes enter from the side you're headed.
  const [{ idx, dir }, setState] = useState({ idx: 0, dir: 1 })

  function go(nextIdx: number) {
    setState((prev) => {
      const wrapped = (nextIdx + HOT_TAKES.length) % HOT_TAKES.length
      if (wrapped === prev.idx) return prev
      // Wrapping across the ends should still travel the short, sensible way.
      let d = wrapped > prev.idx ? 1 : -1
      if (prev.idx === LAST && wrapped === 0) d = 1
      if (prev.idx === 0 && wrapped === LAST) d = -1
      return { idx: wrapped, dir: d }
    })
  }

  const travel = reduced ? 0 : 16

  return (
    <div
      data-category="about"
      role="group"
      aria-roledescription="carousel"
      aria-label="Hot takes"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); go(idx + 1) }
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx - 1) }
      }}
      className={`theme-transition group relative flex h-full min-h-[140px] w-full flex-col overflow-hidden rounded-card border border-hairline/60 bg-surface p-4 md:min-h-[190px] md:p-5 ${TILE_REST} ${TILE_INSTRUMENT}`}
    >
      {/* Oversized serif quote mark, nudging with each take */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={reduced ? { rotate: 0, x: 0 } : { rotate: dir * 3, x: dir * 4 }}
        transition={{ type: 'spring', stiffness: 200, damping: 18 }}
        className="pointer-events-none absolute -right-2 -top-5 select-none font-serif text-[88px] leading-none text-accent/10 md:-top-6 md:text-[120px]"
      >
        &rdquo;
      </motion.span>

      <h2 className="text-eyebrow font-semibold uppercase tracking-eyebrow text-ink-soft">Hot take</h2>

      {/* Primary interaction: the whole reading area advances to the next take.
          The quote is centred in the body and sized to hold the optical centre;
          position lives in the dots below rather than a duplicate header count.
          Type shrinks on the short 140px phone tile and grows on the tall desktop one. */}
      <button
        type="button"
        onClick={() => go(idx + 1)}
        aria-label={`Hot take ${idx + 1} of ${HOT_TAKES.length}. Next take.`}
        className={`relative -mx-1 flex flex-1 flex-col justify-center overflow-hidden rounded-xl px-1 text-left ${FOCUS_RING_SURFACE}`}
      >
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          <motion.p
            key={idx}
            custom={dir}
            initial={{ y: dir * travel, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: dir * -travel, opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.34, ease: [0.2, 0.7, 0.3, 1] }}
            className="text-balance font-serif text-[19px] leading-[1.15] tracking-tight-card text-ink md:text-[31px] md:leading-[1.1] lg:text-[36px]"
          >
            {HOT_TAKES[idx]}
          </motion.p>
        </AnimatePresence>
      </button>

      {/* Back, plus one dot per take so a reader can jump straight back to one */}
      <div className="mt-1 flex items-center gap-1 md:mt-2">
        <button
          type="button"
          onClick={() => go(idx - 1)}
          aria-label="Previous take"
          className={`inline-flex h-11 w-11 flex-none items-center justify-center rounded-full text-ink-soft transition-colors hover:text-accent-ink ${FOCUS_RING_SURFACE}`}
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
        </button>

        <div className="flex flex-1 items-center">
          {HOT_TAKES.map((take, i) => (
            <button
              key={take}
              type="button"
              onClick={() => go(i)}
              aria-label={`Take ${i + 1}${i === idx ? ', current' : ''}`}
              aria-current={i === idx}
              className="group/dot flex h-11 flex-1 items-center justify-center focus-visible:outline-none"
            >
              <motion.span
                animate={{ width: i === idx ? 18 : 6, opacity: i === idx ? 1 : 0.4 }}
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                className="block h-1.5 rounded-full bg-accent group-hover/dot:opacity-80 group-focus-visible/dot:opacity-100 group-focus-visible/dot:ring-2 group-focus-visible/dot:ring-accent-ink group-focus-visible/dot:ring-offset-2 group-focus-visible/dot:ring-offset-surface"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
