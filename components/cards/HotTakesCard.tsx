'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HOT_TAKES } from '@/lib/content'

export function HotTakesCard() {
  const [idx, setIdx] = useState(0)

  function next() {
    setIdx((i) => (i + 1) % HOT_TAKES.length)
  }

  return (
    <button
      type="button"
      onClick={next}
      data-category="about"
      aria-label={`Hot take ${idx + 1} of ${HOT_TAKES.length}. Tap for the next one.`}
      className="theme-transition group relative flex h-full min-h-[140px] w-full flex-col overflow-hidden rounded-card border border-hairline/60 bg-surface p-5 text-left shadow-card transition-[transform,box-shadow] duration-[240ms] ease-smooth hover:-translate-y-1 hover:shadow-lifted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg md:min-h-[190px]"
    >
      {/* Oversized serif quote mark, bleeding off the corner */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 -top-6 select-none font-serif text-[120px] leading-none text-accent/10"
      >
        &rdquo;
      </span>

      <div className="flex items-center justify-between">
        <h2 className="text-eyebrow font-semibold uppercase tracking-eyebrow text-ink-soft">
          Hot take
        </h2>
        <span className="text-[10px] font-medium tabular-nums text-ink-soft">
          {String(idx + 1).padStart(2, '0')} / {String(HOT_TAKES.length).padStart(2, '0')}
        </span>
      </div>

      <div className="relative flex flex-1 items-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={idx}
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={{ duration: 0.34, ease: [0.2, 0.7, 0.3, 1] }}
            className="text-balance font-serif text-[23px] leading-[1.14] tracking-tight-card text-ink md:text-[25px]"
          >
            {HOT_TAKES[idx]}
          </motion.p>
        </AnimatePresence>
      </div>

      <span className="text-[9.5px] uppercase tracking-eyebrow text-ink-soft transition-colors group-hover:text-accent">
        tap for the next &rarr;
      </span>
    </button>
  )
}
