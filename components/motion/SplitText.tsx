'use client'

import { useRef } from 'react'

/**
 * Kinetic display type. Splits a string into per-character spans that lift and
 * warm toward the accent as the cursor passes over them, with neighbouring
 * characters responding at a falloff so the whole word ripples.
 *
 * Characters stay inside a single accessible label, so screen readers and
 * copy-paste get the plain string, not a pile of spans.
 */

type SplitTextProps = {
  text: string
  className?: string
  /** Travel distance of the peak character, in px. */
  lift?: number
  /** How many neighbours react, in character units. */
  radius?: number
}

export function SplitText({ text, className = '', lift = 10, radius = 2.6 }: SplitTextProps) {
  const ref = useRef<HTMLSpanElement>(null)

  function apply(activeIndex: number | null) {
    const node = ref.current
    if (!node) return
    if (
      typeof window !== 'undefined' &&
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        window.matchMedia('(pointer: coarse)').matches)
    ) {
      return
    }

    const chars = node.querySelectorAll<HTMLElement>('[data-char]')
    chars.forEach((char, i) => {
      if (activeIndex === null) {
        char.style.transform = 'translate3d(0,0,0)'
        char.style.color = ''
        return
      }
      const distance = Math.abs(i - activeIndex)
      const falloff = Math.max(0, 1 - distance / radius)
      char.style.transform = `translate3d(0, ${-lift * falloff}px, 0)`
      char.style.color = falloff > 0.55 ? 'rgb(var(--accent))' : ''
    })
  }

  return (
    <span
      ref={ref}
      className={className}
      onMouseLeave={() => apply(null)}
      aria-label={text}
    >
      {text.split('').map((char, i) => (
        <span
          key={`${char}-${i}`}
          data-char
          aria-hidden="true"
          onMouseEnter={() => apply(i)}
          className="inline-block transition-[transform,color] duration-400 ease-expo will-change-transform"
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  )
}
