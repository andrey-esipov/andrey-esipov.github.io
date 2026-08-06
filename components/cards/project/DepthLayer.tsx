'use client'

import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { useDepthLayer, type PointerDepth } from '@/components/motion/usePointerDepth'

type DepthLayerProps = {
  /** The card's shared pointer-depth state. */
  depth: PointerDepth
  /**
   * Pointer-driven parallax travel, in px, at the far edge of the card. A
   * bigger value reads as closer to the viewer and moves more than the surface.
   */
  depthPx: number
  /**
   * Static push toward the viewer, in px. Under the card's perspective this
   * seats the layer in 3D space so it parallaxes on its own when the card
   * tilts, before the pointer travel is added on top.
   */
  lift?: number
  /** Positioning classes (absolute / left / top / width). No transforms here. */
  className?: string
  children: ReactNode
}

/**
 * One floating screenshot inside a project tile. It owns a parallax offset tied
 * to the card's pointer state, plus a static forward lift so the art sits in
 * front of the surface rather than printed on it. Transforms belong on this
 * wrapper; give `children` a plain element for any 2D rotation or float.
 *
 * Inert under `prefers-reduced-motion` and on touch, because the shared pointer
 * state it reads never leaves rest in those cases.
 */
export function DepthLayer({ depth, depthPx, lift = 0, className, children }: DepthLayerProps) {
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
