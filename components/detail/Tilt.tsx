'use client'

import { createContext, useContext, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { usePointerDepth, type PointerDepth } from '@/components/motion/usePointerDepth'

const DepthContext = createContext<PointerDepth | null>(null)

/** Read the enclosing `Tilt`'s pointer-depth. Throws if used outside one. */
export function useTiltDepth(): PointerDepth {
  const depth = useContext(DepthContext)
  if (!depth) throw new Error('useTiltDepth (FloatLayer) must be used inside <Tilt>')
  return depth
}

type TiltProps = {
  /** Max rotation at the far edge, in degrees. */
  maxTilt?: number
  /** Classes on the perspective wrapper (positioning, sizing). */
  className?: string
  /** Classes on the tilting inner surface. */
  innerClassName?: string
  children: ReactNode
}

/**
 * Shares the homepage's pointer-depth vocabulary with the case-study heroes.
 * The surface tilts a few degrees toward the cursor on a fine pointer while any
 * `FloatLayer` inside travels further, so device frames and overlays read as
 * objects in space rather than pictures on a slab.
 *
 * Depth is handed to inner layers through context (not a render-prop child), so
 * a Server Component page can compose the hero as plain JSX without pushing a
 * function across the server/client boundary.
 *
 * Inert under `prefers-reduced-motion` and on touch, because `usePointerDepth`
 * never leaves rest there.
 */
export function Tilt({ maxTilt = 5, className = '', innerClassName = '', children }: TiltProps) {
  const depth = usePointerDepth({ maxTilt })
  return (
    <div {...depth.bind} className={`[perspective:1200px] ${className}`}>
      <DepthContext.Provider value={depth}>
        <motion.div
          className={`[transform-style:preserve-3d] ${innerClassName}`}
          style={{ rotateX: depth.rotateX, rotateY: depth.rotateY, willChange: 'transform' }}
        >
          {children}
        </motion.div>
      </DepthContext.Provider>
    </div>
  )
}
