'use client'

import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react'

/**
 * Scroll-triggered reveal. Uses IntersectionObserver rather than a scroll
 * listener so it costs nothing while off-screen, and it respects
 * prefers-reduced-motion by rendering the resting state immediately.
 *
 * Shared by every layout variant so entrance choreography feels identical
 * across the site.
 */

type RevealProps = {
  children: ReactNode
  /** Stagger offset in ms. */
  delay?: number
  /** `up` translates in; `blur` also defocuses. */
  variant?: 'up' | 'blur'
  /** Fraction of the element that must be visible before it fires. */
  amount?: number
  as?: ElementType
  className?: string
}

export function Reveal({
  children,
  delay = 0,
  variant = 'up',
  amount = 0.15,
  as: Tag = 'div',
  className = '',
}: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced || typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { threshold: amount, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(node)

    /*
     * Safety net. If the observer never fires (offscreen capture, a
     * transformed ancestor, a stale layout), the content would stay at
     * opacity 0 forever. Content being permanently invisible is a far worse
     * failure than an unanimated entrance, so reveal regardless after a beat.
     */
    const fallback = window.setTimeout(() => {
      setShown(true)
      observer.disconnect()
    }, 2500)

    return () => {
      observer.disconnect()
      window.clearTimeout(fallback)
    }
  }, [amount])

  const animation = variant === 'blur' ? 'animate-reveal-blur' : 'animate-reveal-up'

  return (
    <Tag
      ref={ref}
      className={`${shown ? animation : 'opacity-0'} ${className}`}
      style={shown ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}
