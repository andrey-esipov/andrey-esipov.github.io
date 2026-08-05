'use client'

import type { KeyboardEvent, ReactNode } from 'react'
import { useId, useMemo, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { FOCUS_RING_SURFACE } from './interaction'

type Item<T extends string> = {
  value: T
  label: ReactNode
  ariaLabel?: string
}

type PillToggleProps<T extends string> = {
  items: ReadonlyArray<Item<T>>
  value: T
  onChange: (next: T) => void
  size?: 'sm' | 'md' | 'lg'
  /** Segments share the row equally and stretch to fill. Used by the mobile dock. */
  fill?: boolean
  ariaLabel: string
  className?: string
}

/**
 * Heights are chosen so the *track* lands on the 44px nav rhythm, not the
 * segment. The track adds p-1 (4px top + 4px bottom) plus its own 1px border
 * top and bottom, so it is 10px taller than the segment: a 34px segment yields
 * a 44px control that lines up with the wordmark, the search trigger and
 * Contact. `lg` is for the mobile dock, where the segment itself is the touch
 * target and has to clear 44 on its own.
 *
 * Text is 13px across the nav row so the filter labels match the search
 * trigger and Contact rather than sitting a size larger inside a shorter box.
 */
const SIZES = {
  sm: { pad: 'px-3', minH: 'min-h-[34px]', text: 'text-[13px]' },
  md: { pad: 'px-4', minH: 'min-h-[34px]', text: 'text-[13px]' },
  lg: { pad: 'px-4', minH: 'min-h-[44px]', text: 'text-[15px]' },
} as const

/**
 * Segmented pill control (ARIA radiogroup) with a single moving indicator that
 * slides between the active segments via a shared framer-motion layout element.
 *
 * Keyboard: it is a radiogroup, so arrow keys move between options and selection
 * follows focus (Home/End jump to the ends). Roving tabindex keeps the group a
 * single tab stop. Everything is gated on `prefers-reduced-motion`: the
 * indicator still moves to the right place, it just gets there instantly.
 */
export function PillToggle<T extends string>({
  items,
  value,
  onChange,
  size = 'md',
  fill = false,
  ariaLabel,
  className = '',
}: PillToggleProps<T>) {
  const reduce = useReducedMotion()
  const layoutId = useId()
  const buttonsRef = useRef<Array<HTMLButtonElement | null>>([])
  const s = SIZES[size]

  const activeIndex = useMemo(
    () => Math.max(0, items.findIndex((item) => item.value === value)),
    [items, value]
  )

  function focusIndex(index: number) {
    const clamped = (index + items.length) % items.length
    onChange(items[clamped].value)
    buttonsRef.current[clamped]?.focus()
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        event.preventDefault()
        focusIndex(index + 1)
        break
      case 'ArrowLeft':
      case 'ArrowUp':
        event.preventDefault()
        focusIndex(index - 1)
        break
      case 'Home':
        event.preventDefault()
        focusIndex(0)
        break
      case 'End':
        event.preventDefault()
        focusIndex(items.length - 1)
        break
      default:
        break
    }
  }

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={[
        'inline-flex items-center gap-1 rounded-full border border-hairline bg-surface/80 p-1 shadow-pill backdrop-blur-md',
        fill ? 'w-full' : '',
        className,
      ].join(' ')}
    >
      {items.map((item, index) => {
        const active = index === activeIndex
        return (
          <button
            key={item.value}
            ref={(node) => {
              buttonsRef.current[index] = node
            }}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={item.ariaLabel}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(item.value)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={[
              'relative inline-flex items-center justify-center gap-2 rounded-full font-medium',
              // The visible segment is 34px so the p-1 track lands on 44px, but
              // the segment is the thing you tap. A transparent pseudo-element
              // grows the hit area back to the 44px minimum without changing
              // the optical height of the control.
              "before:absolute before:inset-x-0 before:-inset-y-[5px] before:content-['']",
              'transition-colors duration-200 ease-smooth',
              FOCUS_RING_SURFACE,
              s.pad,
              s.minH,
              s.text,
              fill ? 'flex-1' : '',
              active ? 'text-on-accent' : 'text-ink-soft hover:text-ink',
            ].join(' ')}
          >
            {active ? (
              <motion.span
                layoutId={`pill-indicator-${layoutId}`}
                className="absolute inset-0 -z-10 rounded-full bg-accent shadow-pill"
                transition={
                  reduce
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 460, damping: 36, mass: 0.7 }
                }
              />
            ) : null}
            <span className="relative">{item.label}</span>
          </button>
        )
      })}
    </div>
  )
}
