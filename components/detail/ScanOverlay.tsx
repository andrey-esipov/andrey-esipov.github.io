'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useMounted } from '@/components/detail/useMounted'

type ScanOverlayProps = {
  className?: string
}

/**
 * Rallo's memorable moment: the phone visibly *reading* a swing. A soft accent
 * band sweeps the frame while a locking reticle breathes at the centre, so the
 * still court screenshot reads as live tracking rather than a marketing shot.
 *
 * Decorative and `aria-hidden`. Under reduced motion the sweep and the pulse
 * both stop, leaving a single quiet guide line, so nothing travels for users
 * who asked it not to.
 */
export function ScanOverlay({ className = '' }: ScanOverlayProps) {
  const reduced = useReducedMotion()
  const calm = useMounted() && reduced

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden rounded-[2.25rem] ${className}`}
    >
      {calm ? (
        <div className="absolute inset-x-0 top-1/2 h-px bg-accent/40" />
      ) : (
        <motion.div
          initial={{ top: '6%' }}
          animate={{ top: '82%' }}
          transition={{ duration: 2.8, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
          className="absolute inset-x-0 h-16 -translate-y-1/2 bg-gradient-to-b from-transparent via-accent/25 to-transparent"
        >
          <div className="absolute inset-x-0 top-1/2 h-px bg-accent/70" />
        </motion.div>
      )}

      {/* Locking reticle over the point of contact. */}
      <motion.div
        className="absolute left-1/2 top-[42%] h-16 w-16 -translate-x-1/2 -translate-y-1/2"
        animate={calm ? undefined : { opacity: [0.4, 0.9, 0.4], scale: [0.94, 1.04, 0.94] }}
        transition={calm ? undefined : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        {['left-0 top-0 border-l-2 border-t-2', 'right-0 top-0 border-r-2 border-t-2',
          'left-0 bottom-0 border-l-2 border-b-2', 'right-0 bottom-0 border-r-2 border-b-2'].map((c) => (
          <span key={c} className={`absolute h-4 w-4 rounded-[3px] border-accent/80 ${c}`} />
        ))}
      </motion.div>
    </div>
  )
}
