'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Search } from 'lucide-react'
import { useCommandPalette } from '@/components/command/CommandPaletteProvider'
import { PillToggle } from '@/components/ui/PillToggle'
import type { Filter } from '@/components/TopNav'

type MobileFilterDockProps = {
  items: ReadonlyArray<{ value: Filter; label: string }>
  value: Filter
  onChange: (next: Filter) => void
}

/**
 * The phone control surface. A pure bento has no hero and no footer, so on a
 * phone the two primary actions (filter the grid, jump anywhere) have nowhere
 * to live in a top bar without cramming. This is a thumb-height dock pinned to
 * the bottom of the viewport, where it stays reachable through a long single
 * column of cards. Hidden at `md` and up, where the top nav carries the pills.
 *
 * A matching aria-hidden spacer is portalled to the end of <body> so the last
 * card can always scroll clear of the dock instead of hiding under it.
 */
export function MobileFilterDock({ items, value, onChange }: MobileFilterDockProps) {
  const reduce = useReducedMotion()
  const { open } = useCommandPalette()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  return (
    <>
      <motion.div
        className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 md:hidden"
        style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 12px)' }}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          reduce ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 34, delay: 0.15 }
        }
      >
        <div className="pointer-events-auto flex w-full max-w-[420px] items-center gap-1.5 rounded-full border border-hairline bg-surface/90 p-1.5 shadow-floating backdrop-blur-xl">
          <PillToggle
            items={items}
            value={value}
            onChange={onChange}
            size="lg"
            fill
            ariaLabel="Filter cards"
            className="border-0 bg-transparent p-0 shadow-none backdrop-blur-none"
          />

          <span aria-hidden className="h-6 w-px shrink-0 bg-hairline" />

          <button
            type="button"
            aria-label="Search and jump anywhere"
            onClick={open}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink transition-colors duration-200 hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 focus-visible:ring-offset-surface"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={2.25} />
          </button>
        </div>
      </motion.div>

      {mounted
        ? createPortal(
            <div
              aria-hidden
              className="md:hidden"
              style={{ height: 'calc(env(safe-area-inset-bottom) + 84px)' }}
            />,
            document.body
          )
        : null}
    </>
  )
}
