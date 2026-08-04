'use client'

import { Sunrise, Sun, Sunset, Moon } from 'lucide-react'
import { PERSON } from '@/lib/content'
import { useLocalTime, type DayPhase } from '@/components/motion/useLocalTime'
import { CommandButton } from './CommandButton'

const PHASE_ICON = {
  sunrise: Sunrise,
  day: Sun,
  sunset: Sunset,
  night: Moon,
} as const satisfies Record<DayPhase, typeof Sun>

export function Masthead() {
  const { time, phase, phaseLabel, ready } = useLocalTime()
  const PhaseIcon = PHASE_ICON[phase]

  return (
    <header className="relative z-10 flex shrink-0 items-center justify-between gap-4 border-b border-hairline px-5 py-3.5 md:px-8 lg:px-10 lg:py-4">
    {/* The name belongs to the portrait card below. Here the live Nashville
        clock stands in for a wordmark: the four themes are named after parts
        of a day, so the hour reads as the reason the palette looks the way it
        does. */}
    <div
      className="flex items-center gap-2 rounded-full border border-hairline bg-surface/70 px-3.5 py-1.5 backdrop-blur-md"
      aria-live="off"
    >
      <PhaseIcon className="h-3.5 w-3.5 text-accent" strokeWidth={2.25} aria-hidden="true" />
      <span className="tabular-nums text-[13px] font-medium leading-none text-ink">
        {ready ? time : '—:—'}
      </span>
      {ready ? (
        <span className="text-[11px] leading-none text-ink-soft">{phaseLabel}</span>
      ) : null}
      <span className="sr-only">
        Local time in {PERSON.location}. {ready ? `It is ${phaseLabel}.` : ''}
      </span>
    </div>

    <CommandButton />
    </header>
  )
}
