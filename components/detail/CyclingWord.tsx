'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useMounted } from '@/components/detail/useMounted'

/** The platforms OneDrive sync runs on, straight from lib/content's blurb. */
const PLATFORMS = ['Windows', 'macOS', 'iOS', 'Android', 'the web'] as const

type CyclingWordProps = {
  className?: string
  /** Dwell per word, in ms. */
  interval?: number
}

/**
 * The OneDrive scale moment. One line, one file engine, but the surface it runs
 * on keeps changing under it, the same way the real product does. Cycles the
 * five platforms with a spring so "everywhere you work" reads as motion rather
 * than a list.
 *
 * Under reduced motion it collapses to a single steady phrase, so the claim
 * still lands without travel. A hidden sizer holds the width of the longest
 * platform so the surrounding line never reflows.
 */
export function CyclingWord({ className = '', interval = 1900 }: CyclingWordProps) {
  const reduced = useReducedMotion()
  const calm = useMounted() && reduced
  const [i, setI] = useState(0)

  useEffect(() => {
    if (reduced) return
    const id = window.setInterval(() => setI((v) => (v + 1) % PLATFORMS.length), interval)
    return () => window.clearInterval(id)
  }, [reduced, interval])

  if (calm) {
    return <span className={className}>every device</span>
  }

  return (
    <span className={`relative inline-grid align-baseline ${className}`}>
      {/* Width holder: longest platform, laid out but invisible. */}
      <span aria-hidden className="col-start-1 row-start-1 opacity-0">
        Windows
      </span>
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={i}
          initial={{ y: '0.55em', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-0.55em', opacity: 0 }}
          transition={{ type: 'spring', stiffness: 430, damping: 34 }}
          className="col-start-1 row-start-1 whitespace-nowrap text-accent-ink"
        >
          {PLATFORMS[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
