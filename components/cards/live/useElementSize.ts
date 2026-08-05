'use client'

import { useEffect, useRef, useState, type RefObject } from 'react'

export type Size = { w: number; h: number }

/**
 * Tracks an element's pixel size with a ResizeObserver.
 *
 * Filtering the grid animates a card from ~277x210 to ~620x430, and the
 * framer-motion layout animation fires resize callbacks repeatedly across
 * ~400ms. This coalesces that burst into one state update per frame, rounds to
 * whole pixels, and skips updates when the size is unchanged, so a consumer
 * that must be re-told its dimensions (a pigeon-maps <Map>, which otherwise
 * only re-measures on a window resize) re-renders the minimum number of times.
 *
 * Disconnects the observer and cancels any pending frame on unmount.
 */
export function useElementSize<T extends HTMLElement>(
  fallback: Size,
): [RefObject<T>, Size] {
  const ref = useRef<T>(null)
  const [size, setSize] = useState<Size>(fallback)
  const frame = useRef<number | null>(null)
  const latest = useRef<Size>(fallback)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof ResizeObserver === 'undefined') return

    const ro = new ResizeObserver((entries) => {
      const entry = entries[entries.length - 1]
      const w = Math.round(entry.contentRect.width)
      const h = Math.round(entry.contentRect.height)
      if (w <= 0 || h <= 0) return
      latest.current = { w, h }
      if (frame.current !== null) return
      frame.current = requestAnimationFrame(() => {
        frame.current = null
        setSize((prev) =>
          prev.w === latest.current.w && prev.h === latest.current.h
            ? prev
            : latest.current,
        )
      })
    })

    ro.observe(el)
    return () => {
      ro.disconnect()
      if (frame.current !== null) cancelAnimationFrame(frame.current)
    }
  }, [])

  return [ref, size]
}
