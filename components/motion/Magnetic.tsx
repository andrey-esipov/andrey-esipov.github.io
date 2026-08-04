'use client'

import { useRef, type ReactNode } from 'react'

/**
 * Magnetic hover. The child drifts toward the cursor while it is inside the
 * element's padded hit area, then springs back on leave.
 *
 * Written with direct transform writes instead of React state so it stays at
 * 60fps, and it no-ops entirely for pointer-coarse devices and users who
 * asked for reduced motion.
 */

type MagneticProps = {
  children: ReactNode
  /** How far the child may travel, in px. */
  strength?: number
  className?: string
}

export function Magnetic({ children, strength = 12, className = '' }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null)

  function shouldSkip() {
    if (typeof window === 'undefined') return true
    return (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches
    )
  }

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const node = ref.current
    if (!node || shouldSkip()) return
    const rect = node.getBoundingClientRect()
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)
    node.style.transition = 'transform 120ms cubic-bezier(.2,.7,.3,1)'
    node.style.transform = `translate3d(${dx * strength}px, ${dy * strength}px, 0)`
  }

  function handleLeave() {
    const node = ref.current
    if (!node) return
    node.style.transition = 'transform 520ms cubic-bezier(.16,1,.3,1)'
    node.style.transform = 'translate3d(0, 0, 0)'
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`will-change-transform ${className}`}
    >
      {children}
    </div>
  )
}
