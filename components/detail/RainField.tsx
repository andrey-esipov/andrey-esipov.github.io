'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { DropletGlyph } from '@/components/visuals/DropletGlyph'
import { useMounted } from '@/components/detail/useMounted'

/** Fixed lanes so the field is deterministic across SSR and renders. */
const DROPS = [
  { left: '8%', size: 16, delay: 0.0, duration: 6.0 },
  { left: '22%', size: 11, delay: 1.6, duration: 7.2 },
  { left: '37%', size: 20, delay: 0.8, duration: 5.4 },
  { left: '54%', size: 13, delay: 2.4, duration: 6.8 },
  { left: '69%', size: 17, delay: 0.4, duration: 6.2 },
  { left: '83%', size: 12, delay: 1.9, duration: 7.6 },
  { left: '92%', size: 15, delay: 3.1, duration: 5.8 },
] as const

type RainFieldProps = {
  className?: string
}

/**
 * Droplet's ambient weather: teal drops drifting down behind the device, the
 * water the controller is deciding whether to add or skip. Purely decorative
 * (no data claim), `aria-hidden`, and held at low opacity so it never fights
 * the screenshot.
 *
 * Under reduced motion the drops settle into a still scatter, so the weather is
 * present without any falling.
 */
export function RainField({ className = '' }: RainFieldProps) {
  const reduced = useReducedMotion()
  const calm = useMounted() && reduced

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {DROPS.map((d, i) => (
        <motion.span
          key={i}
          className="absolute top-0 block opacity-[0.22]"
          style={{ left: d.left, width: d.size, height: d.size }}
          initial={{ y: calm ? `${20 + i * 9}%` : '-12%', opacity: calm ? 0.16 : 0 }}
          animate={
            calm
              ? { opacity: 0.16 }
              : { y: ['-12%', '112%'], opacity: [0, 0.28, 0.28, 0] }
          }
          transition={
            calm
              ? { duration: 0 }
              : { duration: d.duration, delay: d.delay, repeat: Infinity, ease: 'easeIn' }
          }
        >
          <DropletGlyph className="h-full w-full" />
        </motion.span>
      ))}
    </div>
  )
}
