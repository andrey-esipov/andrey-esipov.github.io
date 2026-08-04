'use client'

import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { PROJECTS, type Project } from '@/lib/content'

/** Bottom scrim that fades the artwork into the tile's own tone colour. */
const SCRIM: Record<Project['tone'], string> = {
  sky: 'from-sky from-[36%] via-sky/85 to-transparent',
  butter: 'from-butter from-[36%] via-butter/85 to-transparent',
  sage: 'from-sage from-[36%] via-sage/85 to-transparent',
}

const TONE_BG: Record<Project['tone'], string> = {
  sky: 'bg-sky',
  butter: 'bg-butter',
  sage: 'bg-sage',
}

type ProjectTileProps = {
  /** Project id in lib/content. */
  id: string
  /** The floating screenshot composition, positioned in the upper region. */
  media: ReactNode
}

/**
 * Legible project tile. Keeps the floating-screenshot composition (passed as
 * `media`) but layers a labelled content band over the bottom, so a visitor
 * reads the product name, what it is, and whether it is work or personal
 * without ever hovering or clicking. The whole tile is one link.
 */
export function ProjectTile({ id, media }: ProjectTileProps) {
  const project = PROJECTS.find((p) => p.id === id)
  if (!project) return null

  const { name, kind, tagline, tags, href, year, tone, external } = project
  const isExternal = external ?? href.startsWith('http')

  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      data-category="projects"
      aria-label={`${name} — ${tagline}`}
      className={[
        'group relative flex h-full flex-col overflow-hidden rounded-card border border-hairline/60 shadow-card',
        TONE_BG[tone],
        'transition-[transform,box-shadow,border-color] duration-[240ms] ease-smooth theme-transition',
        'hover:-translate-y-1 hover:shadow-lifted',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
      ].join(' ')}
    >
      {/* Floating artwork */}
      <div className="pointer-events-none absolute inset-0">{media}</div>

      {/* Status chip */}
      <span className="absolute right-4 top-4 z-30 inline-flex items-center gap-1.5 rounded-full border border-hairline/70 bg-surface/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-eyebrow text-ink-soft shadow-pill backdrop-blur-sm">
        <span className="relative inline-flex h-1.5 w-1.5">
          <span className="absolute inset-0 rounded-full bg-accent/60 pulse-soft" />
          <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-accent" />
        </span>
        {year}
      </span>

      {/* Scrim fading the artwork into the tile tone */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[70%] bg-gradient-to-t ${SCRIM[tone]}`}
      />

      {/* Labelled content band */}
      <div className="relative z-20 mt-auto flex flex-col gap-2 p-6">
        <span className="text-eyebrow font-semibold uppercase tracking-eyebrow text-ink">
          {kind}
        </span>

        <div className="flex items-end justify-between gap-3">
          <h2 className="font-serif text-[30px] leading-[0.98] tracking-tight-display text-ink md:text-[32px]">
            {name}
          </h2>
          <span
            aria-hidden="true"
            className="mb-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-ink text-surface shadow-pill transition-[background-color,transform] duration-[320ms] ease-smooth group-hover:translate-x-0.5 group-hover:bg-accent"
          >
            <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
          </span>
        </div>

        <p className="max-w-[34ch] text-[13px] leading-snug text-ink">{tagline}</p>

        <ul className="mt-1 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-hairline/70 bg-surface/85 px-2 py-0.5 text-[10.5px] font-medium text-ink-soft backdrop-blur-sm"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </a>
  )
}
