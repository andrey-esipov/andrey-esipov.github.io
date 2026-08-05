'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { NEWSLETTER } from '@/lib/content'
import { usePointerDepth, useDepthLayer } from '../motion/usePointerDepth'

/**
 * Newsletter tile for "hands on". Click anywhere opens Substack. The wordmark
 * floats over faint ruled paper as the pointer moves, and a signature stroke
 * draws itself under the name. Reduced motion keeps it flat and legible.
 */
export function NewsletterCard() {
  const reduced = useReducedMotion()
  const depth = usePointerDepth({ maxTilt: 5 })
  const word = useDepthLayer(depth, 10)
  const paper = useDepthLayer(depth, -5)
  const [drawKey, setDrawKey] = useState(0)

  return (
    <a
      href={NEWSLETTER.href}
      target="_blank"
      rel="noopener noreferrer"
      data-category="projects"
      aria-label={`${NEWSLETTER.name}, Andrey's newsletter`}
      onMouseEnter={() => setDrawKey((k) => k + 1)}
      {...depth.bind}
      className="perspective-container theme-transition group relative flex h-full min-h-[150px] w-full flex-col overflow-hidden rounded-card border border-hairline/60 bg-surface p-5 text-left shadow-card transition-[transform,box-shadow] duration-[240ms] ease-smooth hover:-translate-y-1 hover:shadow-lifted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg md:min-h-[190px]"
    >
      {/* Faint ruled paper, parallaxing behind the wordmark */}
      <motion.div
        aria-hidden="true"
        style={{ x: paper.x, y: paper.y }}
        className="pointer-events-none absolute inset-0 z-0 flex flex-col justify-center gap-[13px] px-6 opacity-[0.5]"
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className="block h-px w-full bg-hairline" />
        ))}
      </motion.div>

      <div className="relative z-10 flex w-full items-center justify-between">
        <span className="text-eyebrow font-semibold uppercase tracking-eyebrow text-ink-soft">Newsletter</span>
        <span className="text-[10px] font-medium uppercase tracking-eyebrow text-ink-soft transition-colors group-hover:text-accent">
          read &rarr;
        </span>
      </div>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-3 py-2">
        <motion.div
          style={{ x: word.x, y: word.y, rotateX: depth.rotateX, rotateY: depth.rotateY }}
          className="relative flex flex-col items-center"
        >
          <h2
            className="font-serif italic leading-none tracking-tight-display text-ink"
            style={{ fontSize: 'clamp(38px, 4.6vw, 54px)' }}
          >
            {NEWSLETTER.name}
            <span className="text-accent">.</span>
          </h2>

          {/* Signature stroke, drawing under the name */}
          <svg
            viewBox="0 0 120 12"
            preserveAspectRatio="none"
            className="mt-1 h-2.5 w-[86%] text-accent"
            fill="none"
            aria-hidden="true"
          >
            <motion.path
              key={drawKey}
              d="M3 7 Q 24 1 46 6 T 90 5 Q 106 4 117 8"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: reduced ? 0 : 0.7, ease: [0.2, 0.7, 0.3, 1] }}
            />
          </svg>
        </motion.div>

        <p className="max-w-[26ch] text-balance text-center font-serif italic text-body text-ink-soft">
          {NEWSLETTER.tagline}
        </p>
      </div>

      {/* Publish signal — alive, not a fabricated number */}
      <div className="relative z-10 flex items-center justify-center">
        <span className="relative flex h-1.5 w-1.5">
          <span className="pulse-soft absolute inline-flex h-full w-full rounded-full bg-accent" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
        </span>
      </div>
    </a>
  )
}
