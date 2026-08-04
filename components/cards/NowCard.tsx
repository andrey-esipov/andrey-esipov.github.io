'use client'

import { Hammer, BookOpen, Headphones } from 'lucide-react'
import { Card, CardHeader } from '../ui/Card'
import { NOW } from '@/lib/content'

const ROWS = [
  { Icon: Hammer, label: 'Building', text: NOW.building },
  { Icon: BookOpen, label: 'Reading', text: NOW.reading },
  { Icon: Headphones, label: 'Listening', text: NOW.listening },
] as const

export function NowCard() {
  return (
    <Card
      category="about"
      tone="surface-2"
      density="compact"
      className="min-h-[188px]"
      contentClassName="justify-center gap-4"
    >
      <CardHeader as="h2" eyebrow="Now" aside={NOW.updated} />

      <div className="space-y-3">
        {ROWS.map(({ Icon, label, text }) => (
          <div key={label} className="min-w-0">
            <div className="flex items-center gap-1.5">
              <Icon className="h-3 w-3 shrink-0 text-accent" strokeWidth={2.4} />
              <span className="text-[9.5px] font-semibold uppercase tracking-eyebrow text-ink-soft">
                {label}
              </span>
            </div>
            <p className="mt-0.5 truncate text-[13px] font-medium text-ink">{text}</p>
          </div>
        ))}
      </div>
    </Card>
  )
}
