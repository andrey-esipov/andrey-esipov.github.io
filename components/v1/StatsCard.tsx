'use client'

import { Card } from '@/components/ui/Card'
import { FACTS } from '@/lib/content'

/**
 * A wide anchor tile for the v1 grid. Surfaces FACTS as a four-up stat strip
 * (word or number set large in serif, dry label underneath). Replaces the
 * removed BioCard slot without repeating the hero's intro.
 */
export function StatsCard() {
  return (
    <Card tone="surface" density="spacious" category="bio" className="justify-between">
      <div className="flex items-center justify-between">
        <span className="text-eyebrow font-semibold uppercase tracking-eyebrow text-ink-soft">
          The short version
        </span>
        <span className="text-[10px] font-medium uppercase tracking-eyebrow text-ink-soft">
          0{FACTS.length}
        </span>
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4 sm:gap-x-4">
        {FACTS.map((fact) => (
          <div key={fact.label} className="flex flex-col gap-1.5">
            <dt className="order-2 text-[11px] font-medium leading-snug tracking-tight-card text-ink-soft">
              {fact.label}
            </dt>
            <dd className="order-1 font-serif text-[34px] leading-[0.95] tracking-tight-display text-ink lg:text-[40px]">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>
    </Card>
  )
}
