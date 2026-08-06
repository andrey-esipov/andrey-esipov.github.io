'use client'

import { useEffect, useState } from 'react'
import { PERSON } from '@/lib/content'

export type DayPhase = 'sunrise' | 'day' | 'sunset' | 'night'

/** Maps a local hour onto the same four moods the theme system uses. */
export function phaseForHour(hour: number): DayPhase {
  if (hour >= 5 && hour < 9) return 'sunrise'
  if (hour >= 9 && hour < 17) return 'day'
  if (hour >= 17 && hour < 21) return 'sunset'
  return 'night'
}

const PHASE_LABEL: Record<DayPhase, string> = {
  sunrise: 'first light',
  day: 'mid-day',
  sunset: 'golden hour',
  night: 'after dark',
}

type LocalTime = {
  /** e.g. "6:42 AM" — empty string until hydrated, to avoid SSR mismatch. */
  time: string
  hour: number
  phase: DayPhase
  phaseLabel: string
  ready: boolean
}

/**
 * Live clock in Andrey's timezone, plus the day-phase it falls into.
 *
 * This is the connective tissue of the site: the four themes are named after
 * parts of a day, so showing the real local time makes the palette feel like
 * a consequence rather than a gimmick.
 *
 * Returns `ready: false` on the server and the first client render so callers
 * can render a stable placeholder and avoid hydration mismatch.
 */
export function useLocalTime(): LocalTime {
  const [state, setState] = useState<LocalTime>({
    time: '',
    hour: 12,
    phase: 'day',
    phaseLabel: PHASE_LABEL.day,
    ready: false,
  })

  useEffect(() => {
    function tick() {
      const now = new Date()
      const time = new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        timeZone: PERSON.timezone,
      }).format(now)

      const hour = Number(
        new Intl.DateTimeFormat('en-US', {
          hour: 'numeric',
          hour12: false,
          timeZone: PERSON.timezone,
        }).format(now),
      )

      const phase = phaseForHour(hour)
      setState({ time, hour, phase, phaseLabel: PHASE_LABEL[phase], ready: true })
    }

    tick()
    const id = window.setInterval(tick, 15_000)
    return () => window.clearInterval(id)
  }, [])

  return state
}
