'use client'

import { Search } from 'lucide-react'
import { useCommandPalette } from '@/components/command/CommandPaletteProvider'
import { CommandTrigger } from '@/components/command/CommandTrigger'
import { PillToggle } from '@/components/ui/PillToggle'
import { PERSON } from '@/lib/content'

export type Filter = 'all' | 'about' | 'projects' | 'activity'

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'about', label: 'About' },
  { value: 'projects', label: 'Projects' },
  { value: 'activity', label: 'Activity' },
] as const

type V1NavProps = {
  filter: Filter
  onFilterChange: (next: Filter) => void
}

/**
 * V1 top nav. Sticky, translucent, and (unlike the base nav) fully populated
 * on mobile: the filter pills scroll horizontally on their own row below the
 * wordmark, and the command palette is reachable from a compact icon button.
 */
export function V1Nav({ filter, onFilterChange }: V1NavProps) {
  const { open } = useCommandPalette()

  return (
    <header className="sticky top-0 z-30">
      <div className="border-b border-hairline/60 bg-bg/72 backdrop-blur-xl">
        <nav
          aria-label="Primary"
          className="mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-10 xl:px-14"
        >
          {/* Row 1: wordmark + actions */}
          <div className="flex items-center gap-3 py-3 lg:py-3.5">
            <div className="flex flex-1 items-center justify-start">
              <a
                href="/v1"
                aria-label={`${PERSON.firstName}, home`}
                className="font-serif text-[24px] leading-none tracking-tight-display text-ink transition-opacity duration-200 hover:opacity-70 md:text-[26px]"
              >
                andrey<span className="text-accent">.</span>
              </a>
            </div>

            {/* Filter pills — centered on md+ */}
            <div className="hidden shrink-0 md:flex">
              <PillToggle
                items={FILTERS}
                value={filter}
                onChange={onFilterChange}
                size="md"
                ariaLabel="Filter cards"
              />
            </div>

            <div className="flex flex-1 items-center justify-end gap-2">
              {/* Full command trigger on sm+, icon-only on the smallest screens */}
              <div className="hidden sm:flex">
                <CommandTrigger />
              </div>
              <button
                type="button"
                onClick={open}
                aria-label="Open command palette"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface/85 text-ink shadow-pill backdrop-blur-md transition-colors duration-200 hover:bg-surface sm:hidden"
              >
                <Search className="h-4 w-4" strokeWidth={2.25} />
              </button>
              <a
                href={`mailto:${PERSON.email}`}
                className="inline-flex items-center rounded-full border border-hairline bg-surface/85 px-3.5 py-2 text-[13px] font-medium text-ink shadow-pill backdrop-blur-md transition-colors duration-200 hover:bg-surface"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Row 2: scrollable filter pills on mobile only */}
          <div className="-mx-4 overflow-x-auto px-4 pb-3 md:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <PillToggle
              items={FILTERS}
              value={filter}
              onChange={onFilterChange}
              size="md"
              ariaLabel="Filter cards"
              className="w-max"
            />
          </div>
        </nav>
      </div>
    </header>
  )
}
