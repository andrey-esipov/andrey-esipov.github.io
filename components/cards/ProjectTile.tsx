'use client'

import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { PROJECTS, type Project } from '@/lib/content'
import { usePointerDepth, type PointerDepth } from '@/components/motion/usePointerDepth'
import { FOCUS_RING, TILE_LINK, TILE_REST } from '@/components/ui/interaction'

/** Bottom scrim that fades the artwork into the tile's own tone colour. */
const SCRIM: Record<Project['tone'], string> = {
  sky: 'from-sky from-[36%] via-sky/85 to-transparent',
  butter: 'from-butter from-[36%] via-butter/85 to-transparent',
  sage: 'from-sage from-[36%] via-sage/85 to-transparent',
}

/**
 * Taller, denser scrim that fades up on attention, so the extra line of context
 * reads as solid tone even where it crosses the closest floating screenshot.
 */
const SCRIM_STRONG: Record<Project['tone'], string> = {
  sky: 'from-sky from-[52%] via-sky to-transparent',
  butter: 'from-butter from-[52%] via-butter to-transparent',
  sage: 'from-sage from-[52%] via-sage to-transparent',
}

const TONE_BG: Record<Project['tone'], string> = {
  sky: 'bg-sky',
  butter: 'bg-butter',
  sage: 'bg-sage',
}

type ProjectTileProps = {
  /** Project id in lib/content. */
  id: string
  /**
   * The floating screenshot composition. Receives the card's pointer-depth
   * state so each screenshot can parallax at its own depth via `DepthLayer`.
   */
  media: (depth: PointerDepth) => ReactNode
}

/**
 * Legible project tile that behaves like a physical object. The whole surface
 * tilts a few degrees toward the cursor on a fine pointer while the floating
 * screenshots (passed as `media`) travel by more, so the art reads as layers
 * sitting in front of the card. A labelled band keeps the product name, what
 * it is, and its status readable with no hover or click, and hovering (or
 * focusing) reveals one more real line of context. The whole tile is one link.
 */
export function ProjectTile({ id, media }: ProjectTileProps) {
  const depth = usePointerDepth()

  const project = PROJECTS.find((p) => p.id === id)
  if (!project) return null

  const { name, kind, tagline, blurb, tags, href, year, tone, external } = project
  const isExternal = external ?? href.startsWith('http')

  return (
    <a
      {...depth.bind}
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      data-category="projects"
      aria-label={`${name}. ${tagline}`}
      className={[
        'group relative block h-full overflow-hidden rounded-card border border-hairline/60 [perspective:1100px]',
        TONE_BG[tone],
        'theme-transition',
        TILE_REST,
        TILE_LINK,
        FOCUS_RING,
      ].join(' ')}
    >
      {/* Tilting surface. Everything inside shares one 3D space. */}
      <motion.div
        className="relative flex h-full w-full flex-col [transform-style:preserve-3d]"
        style={{ rotateX: depth.rotateX, rotateY: depth.rotateY, willChange: 'transform' }}
      >
        {/* Floating artwork */}
        <div className="pointer-events-none absolute inset-0 [transform-style:preserve-3d]">
          {media(depth)}
        </div>

        {/* Status chip, seated slightly in front of the surface */}
        <span
          className="absolute right-4 top-4 z-30 inline-flex items-center h-[26px] gap-1.5 rounded-full border border-hairline/70 bg-surface px-2.5 text-[11px] font-semibold uppercase tracking-eyebrow text-ink shadow-pill"
          style={{ transform: 'translateZ(34px)' }}
        >
          <span className="relative inline-flex h-1.5 w-1.5">
            <span className="absolute inset-0 rounded-full bg-accent/60 pulse-soft" />
            <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          {year}
        </span>

        {/* Scrim fading the artwork into the tile tone. Seated in front of the
            floating art so it reliably fades it, but behind the label band. */}
        <div
          aria-hidden="true"
          style={{ transform: 'translateZ(28px)' }}
          className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[70%] bg-gradient-to-t ${SCRIM[tone]}`}
        />

        {/* Denser scrim that fades up on attention, backing the revealed line */}
        <div
          aria-hidden="true"
          style={{ transform: 'translateZ(28px)' }}
          className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[86%] bg-gradient-to-t opacity-0 transition-opacity duration-400 ease-smooth group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none ${SCRIM_STRONG[tone]}`}
        />

        {/* Labelled content band, lifted a touch above the surface */}
        <div
          className="relative z-20 mt-auto flex flex-col gap-2 p-6"
          style={{ transform: 'translateZ(40px)' }}
        >
          <span className="text-eyebrow font-semibold uppercase tracking-eyebrow text-ink">
            {kind}
          </span>

          <div className="flex items-end justify-between gap-3">
            <h2 className="font-serif text-[30px] leading-[0.98] tracking-tight-display text-ink md:text-[32px]">
              {name}
            </h2>
            <span
              aria-hidden="true"
              className="mb-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-ink text-surface shadow-pill transition-[background-color,color,transform] duration-[320ms] ease-smooth group-hover:translate-x-0.5 group-hover:bg-accent group-hover:text-on-accent group-focus-visible:bg-accent group-focus-visible:text-on-accent"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </span>
          </div>

          {/* Reserve two lines whether the tagline needs them or not. Without
              this, a one-line tagline pulls its whole bottom-anchored text
              block up by a line-height, and the eyebrows across the row stop
              sharing a reading line. */}
          <p className="min-h-[3em] max-w-[34ch] text-body text-ink">{tagline}</p>

          {/* Reward attention: one more true line, revealed on hover or focus */}
          <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-400 ease-smooth group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr] motion-reduce:transition-none">
            <div className="overflow-hidden">
              <p className="max-w-[38ch] pt-0.5 text-body-sm text-ink opacity-0 transition-opacity duration-300 ease-smooth group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none">
                {blurb}
              </p>
            </div>
          </div>

          <ul className="mt-1 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <li
                key={tag}
                className="inline-flex h-[26px] items-center rounded-full border border-hairline/70 bg-surface px-2.5 text-[11px] font-medium text-ink-soft"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </a>
  )
}
