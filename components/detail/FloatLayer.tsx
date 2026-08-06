'use client'

import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { useDepthLayer } from '@/components/motion/usePointerDepth'
import { useTiltDepth } from './Tilt'

type FloatLayerProps = {
  /** Pointer-driven parallax travel, in px, at the card edge. Bigger reads closer. */
  depthPx: number
  /** Static forward push, in px, so the layer seats in front of the surface. */
  lift?: number
  /** Positioning classes only. No transforms here. */
  className?: string
  children: ReactNode
}

/**
 * One floating layer inside a `Tilt` (an overlay chip, a second screenshot). It
 * reads the shared pointer-depth from context, so it owns a parallax offset
 * plus a static forward lift, matching the homepage project tiles. Give
 * `children` a plain element for any 2D rotation of its own.
 *
 * Must be rendered inside a `Tilt`.
 */
export function FloatLayer({ depthPx, lift = 0, className = '', children }: FloatLayerProps) {
  const depth = useTiltDepth()
  const { x, y } = useDepthLayer(depth, depthPx)
  return (
    <motion.div
      className={className}
      style={{ x, y, z: lift, transformStyle: 'preserve-3d', willChange: 'transform' }}
    >
      {children}
    </motion.div>
  )
}
