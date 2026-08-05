'use client'

import { useCallback, useRef, useState } from 'react'
import {
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from 'framer-motion'

type TiltOptions = {
  /** Max rotation in degrees at the far edge of the card. Keep it small. */
  maxTilt?: number
  /** Spring settle. Lower stiffness reads heavier. */
  stiffness?: number
  damping?: number
}

export type PointerDepth = {
  /** Spread onto the element that should tilt. */
  bind: {
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => void
    onPointerLeave: () => void
    onPointerEnter: () => void
  }
  /** Whether a fine pointer is currently over the element. */
  hovering: boolean
  /** Rotation for the card itself. */
  rotateX: MotionValue<number>
  rotateY: MotionValue<number>
  /** Signed -1..1 pointer position within the element, spring-smoothed. */
  px: MotionValue<number>
  py: MotionValue<number>
}

/**
 * Pointer-driven depth for a card.
 *
 * The card tilts a couple of degrees toward the cursor while layers inside it
 * travel by different amounts, so the floating art reads as sitting in front of
 * the surface rather than printed on it.
 *
 * Returns inert motion values under `prefers-reduced-motion`, so callers can
 * bind unconditionally without branching. Coarse pointers (touch) never trigger
 * it, which keeps this from firing on a tap.
 */
export function usePointerDepth(options: TiltOptions = {}): PointerDepth {
  const { maxTilt = 4, stiffness = 220, damping = 26 } = options
  const reduced = useReducedMotion()

  const [hovering, setHovering] = useState(false)
  const frame = useRef<number | null>(null)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const spring = { stiffness, damping, mass: 0.6 }
  const px = useSpring(rawX, spring)
  const py = useSpring(rawY, spring)

  const rotateY = useTransform(px, [-1, 1], [-maxTilt, maxTilt])
  const rotateX = useTransform(py, [-1, 1], [maxTilt, -maxTilt])

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (reduced || e.pointerType !== 'mouse') return
      const el = e.currentTarget
      const rect = el.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
      if (frame.current !== null) cancelAnimationFrame(frame.current)
      frame.current = requestAnimationFrame(() => {
        rawX.set(Math.max(-1, Math.min(1, nx)))
        rawY.set(Math.max(-1, Math.min(1, ny)))
      })
    },
    [reduced, rawX, rawY],
  )

  const onPointerEnter = useCallback(() => {
    if (reduced) return
    setHovering(true)
  }, [reduced])

  const onPointerLeave = useCallback(() => {
    if (frame.current !== null) {
      cancelAnimationFrame(frame.current)
      frame.current = null
    }
    setHovering(false)
    rawX.set(0)
    rawY.set(0)
  }, [rawX, rawY])

  return {
    bind: { onPointerMove, onPointerEnter, onPointerLeave },
    hovering,
    rotateX,
    rotateY,
    px,
    py,
  }
}

/**
 * Parallax offsets for one layer inside a card. Bigger `depthPx` reads as
 * closer to the viewer.
 *
 * This is a hook, so call it at the top level of a component, once per layer.
 */
export function useDepthLayer(depth: PointerDepth, depthPx: number) {
  const x = useTransform(depth.px, (v) => v * depthPx)
  const y = useTransform(depth.py, (v) => v * depthPx)
  return { x, y }
}
