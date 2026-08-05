'use client'

import Image from 'next/image'
import { Card, CardHeader } from '../ui/Card'
import { CREDENTIALS } from '@/lib/content'

/**
 * Education tile. In a bento there is no résumé to fall back on, so this one
 * tile is the whole credential story. The move is weight over volume: school
 * names are set in the display serif so a stranger reads "Stanford, Harvard,
 * Arizona, Tennessee" as credentials at a glance, with the field of study kept
 * as always-on supporting text (it is the actual credential, not decoration)
 * and the year lifted onto the name's baseline so the field gets the full
 * width. The current programme carries the accent and the live marker.
 */
export function EducationCard() {
  return (
    <Card
      category="about"
      tone="surface"
      density="compact"
      instrument
      className="min-h-[188px]"
      contentClassName="pb-4"
    >
      <CardHeader
        as="h2"
        eyebrow="Education"
        aside={
          <span className="inline-flex items-center gap-1.5 text-accent-ink">
            <span className="relative inline-flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inset-0 rounded-full bg-accent/60 pulse-soft" />
              <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            In school
          </span>
        }
      />

      <div className="flex flex-1 flex-col justify-center">
        <ul className="flex flex-col gap-2">
        {CREDENTIALS.map((c) => (
          <li key={c.school} className="group/school flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-hairline/70 bg-surface-2 transition-transform duration-[260ms] ease-smooth group-hover/school:scale-[1.08]">
              <Image src={c.logo} alt="" width={64} height={64} className="h-5 w-5 object-contain" />
            </span>

            <span className="min-w-0 flex-1">
              <span className="flex items-baseline gap-2">
                <span className="min-w-0 flex-1 truncate font-serif text-[17px] leading-[1.05] text-ink">
                  {c.school}
                </span>
                <span
                  className={`shrink-0 text-body-sm font-semibold tabular-nums tracking-tight-card ${
                    c.current ? 'text-accent-ink' : 'text-ink-soft'
                  }`}
                >
                  {c.year}
                </span>
              </span>
              <span className="mt-0.5 block text-pretty text-body-sm leading-[1.3] text-ink-soft">
                {c.detail}
              </span>
            </span>
          </li>
        ))}
        </ul>
      </div>
    </Card>
  )
}
