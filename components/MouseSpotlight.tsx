'use client'

import { useEffect } from 'react'

/**
 * Tiny client-only effect that updates --mouse-x / --mouse-y on body
 * for the soft spotlight gradient defined in globals.css. Renders nothing.
 *
 * No-op on touch-primary devices (coarse pointer) and when the user prefers
 * reduced motion, so we never do pointless per-move writes or animate a
 * gradient for people who asked the system to keep things still. Updates are
 * coalesced to one write per animation frame via requestAnimationFrame.
 */
export function MouseSpotlight() {
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(pointer: coarse)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    let nextX = '50%'
    let nextY = '30%'

    function onMove(e: MouseEvent) {
      nextX = `${e.clientX}px`
      nextY = `${e.clientY}px`
      if (!raf) {
        raf = window.requestAnimationFrame(apply)
      }
    }
    function apply() {
      raf = 0
      document.body.style.setProperty('--mouse-x', nextX)
      document.body.style.setProperty('--mouse-y', nextY)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [])

  return null
}
