'use client'

import { useEffect, useState } from 'react'
import { Hammer, BookOpen, Headphones } from 'lucide-react'
import { Card, CardHeader } from '../ui/Card'
import { NOW } from '@/lib/content'
import { describeFreshness, type Freshness } from './info/freshness'

const ROWS = [
  { Icon: Hammer, label: 'Building', text: NOW.building },
  { Icon: BookOpen, label: 'Reading', text: NOW.reading },
  { Icon: Headphones, label: 'Listening', text: NOW.listening },
] as const

export function NowCard() {
  /*
   * Freshness is derived from the real clock, so it can only be computed after
   * mount. Rendering it during SSR would either bake in a build-time age or
   * mismatch on hydration, so we start from a neutral resting state and let the
   * effect refine it. The honesty rule lives in describeFreshness: a live dot
   * only appears while the content is genuinely recent.
   */
  const [freshness, setFreshness] = useState<Freshness | null>(null)

  useEffect(() => {
    setFreshness(describeFreshness(NOW.updated, new Date()))
  }, [])

  const isLive = freshness?.isLive ?? false
  const prefix = freshness?.prefix ?? 'Updated'
  const relative = freshness?.relative ?? ''

  return (
    <Card
      category="about"
      tone="surface-2"
      density="compact"
      instrument
      className="min-h-[188px]"
      contentClassName="pb-4"
    >
      <CardHeader as="h2" eyebrow="Now" />

      <div className="flex flex-1 flex-col justify-center">
        <div className="flex flex-col gap-2">
        {ROWS.map(({ Icon, label, text }) => (
          <div key={label} className="min-w-0">
            <div className="flex items-center gap-1.5">
              <Icon className="h-3 w-3 shrink-0 text-accent-ink" strokeWidth={2.4} aria-hidden="true" />
              <span className="text-[10px] font-semibold uppercase tracking-eyebrow text-ink-soft">
                {label}
              </span>
            </div>
            <p className="mt-0.5 truncate text-body font-medium text-ink">{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-2 flex items-center gap-1.5 border-t border-hairline/60 pt-2.5 text-[10px]">
        <span className="relative inline-flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
          {isLive ? (
            <>
              <span className="absolute inset-0 rounded-full bg-accent/60 pulse-soft" />
              <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            </>
          ) : (
            <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-ink-soft" />
          )}
        </span>
        <span className="min-w-0 truncate font-medium uppercase tracking-eyebrow text-ink-soft">
          {prefix} {NOW.updated}
          {relative ? <span className="text-ink-soft"> · {relative}</span> : null}
        </span>
        </div>
      </div>
    </Card>
  )
}
