'use client'

import { CommandTrigger } from '@/components/command/CommandTrigger'
import { MobileFilterDock } from '@/components/nav/MobileFilterDock'
import { PERSON } from '@/lib/content'
import { PillToggle } from './ui/PillToggle'

export type Filter = 'all' | 'about' | 'projects' | 'activity'

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'about', label: 'About' },
  { value: 'projects', label: 'Projects' },
  { value: 'activity', label: 'Activity' },
] as const

type TopNavProps = {
  filter: Filter
  onFilterChange: (next: Filter) => void
}

export function TopNav({ filter, onFilterChange }: TopNavProps) {
  return (
    <>
      <nav
        aria-label="Primary"
        className="mx-auto flex w-full max-w-[1280px] items-center gap-4 px-4 pt-4 pb-2 md:px-6 lg:px-10 lg:pt-5 lg:pb-3 xl:px-14"
      >
        {/* Wordmark */}
        <div className="flex flex-1 justify-start">
          <a
            href="/"
            aria-label={`${PERSON.fullName}, home`}
            className="group -ml-1 inline-flex min-h-[44px] items-center rounded-full px-1 font-serif text-[27px] leading-none tracking-tight-display focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            <span className="text-ink">andrey</span>
            <span
              aria-hidden
              className="text-accent transition-transform duration-300 ease-smooth group-hover:translate-x-0.5"
            >
              .
            </span>
          </a>
        </div>

        {/* Filter pill (true center, desktop only) */}
        <div className="hidden shrink-0 md:flex">
          <PillToggle
            items={FILTERS}
            value={filter}
            onChange={onFilterChange}
            size="md"
            ariaLabel="Filter cards"
          />
        </div>

        {/* Actions */}
        <div className="flex flex-1 items-center justify-end gap-2">
          <div className="hidden md:flex">
            <CommandTrigger />
          </div>
          <a
            href={`mailto:${PERSON.email}`}
            className="inline-flex min-h-[44px] items-center rounded-full border border-hairline bg-surface/85 px-4 text-[13px] font-medium text-ink shadow-pill backdrop-blur-md transition-colors duration-200 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            Contact
          </a>
        </div>
      </nav>

      {/* Phone control surface: filter + search, thumb-height, bottom-pinned */}
      <MobileFilterDock items={FILTERS} value={filter} onChange={onFilterChange} />
    </>
  )
}
