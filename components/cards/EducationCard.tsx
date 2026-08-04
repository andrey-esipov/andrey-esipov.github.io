'use client'

import Image from 'next/image'
import { Card, CardHeader } from '../ui/Card'
import { CREDENTIALS } from '@/lib/content'

/**
 * Education tile. Four real credentials, each a school logo, the field, and the
 * year, with the current programme (Stanford) marked live. Sized so the schools
 * read as credentials, not fine print.
 */
export function EducationCard() {
  return (
    <Card category="about" tone="surface" density="compact" className="min-h-[188px]">
      <CardHeader
        as="h2"
        eyebrow="Education"
        aside={
          <span className="inline-flex items-center gap-1.5 text-accent">
            <span className="relative inline-flex h-1.5 w-1.5">
              <span className="absolute inset-0 rounded-full bg-accent/60 pulse-soft" />
              <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            In school
          </span>
        }
      />

      <ul className="mt-3 flex flex-1 flex-col justify-between">
        {CREDENTIALS.map((c) => (
          <li key={c.school} className="group/school flex items-center gap-3">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-hairline/70 bg-surface-2 transition-transform duration-[260ms] ease-smooth group-hover/school:scale-[1.08]">
              <Image src={c.logo} alt="" width={64} height={64} className="h-5 w-5 object-contain" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13.5px] font-semibold leading-tight text-ink">
                {c.school}
              </span>
              <span className="block truncate text-[11.5px] leading-tight text-ink-soft">
                {c.detail}
              </span>
            </span>
            <span
              className={`shrink-0 text-[11px] font-semibold tabular-nums tracking-tight-card ${
                c.current ? 'text-accent' : 'text-ink-soft'
              }`}
            >
              {c.year}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  )
}
