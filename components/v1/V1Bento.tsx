'use client'

import { useState } from 'react'
import { motion, useDragControls, type PanInfo } from 'framer-motion'
import { GripVertical, Sparkles } from 'lucide-react'
import BentoGrid from '@/components/BentoGrid'
import { WorkCard } from '@/components/cards/WorkCard'
import { RalloCard } from '@/components/cards/RalloCard'
import { DropletCard } from '@/components/cards/DropletCard'
import { LocationCard } from '@/components/cards/LocationCard'
import { StravaCard } from '@/components/cards/StravaCard'
import { HotTakesCard } from '@/components/cards/HotTakesCard'
import { NowCard } from '@/components/cards/NowCard'
import { CoffeeCard } from '@/components/cards/CoffeeCard'
import { NewsletterCard } from '@/components/cards/NewsletterCard'
import { ThemeCard } from '@/components/cards/ThemeCard'
import { StatsCard } from './StatsCard'
import type { Filter } from './V1Nav'

const SHOW_FOR: Record<Filter, ReadonlyArray<string>> = {
  all: ['bio', 'projects', 'activity', 'about', 'meta'],
  about: ['bio', 'about'],
  projects: ['projects'],
  activity: ['activity'],
}

function dimFor(filter: Filter, category: string): string {
  if (filter === 'all' || SHOW_FOR[filter].includes(category)) return 'opacity-100'
  return 'opacity-40 saturate-[0.15] pointer-events-none'
}

type TileDef = {
  id: string
  category: string
  span: string
  Component: React.ComponentType
}

const PILLAR = 'md:col-span-3 lg:col-span-1 lg:row-span-2'
const VISUAL = 'md:col-span-3 lg:col-span-1 lg:row-span-1'
const SMALL = 'md:col-span-3 lg:col-span-1 lg:row-span-1'
const WIDE = 'md:col-span-6 lg:col-span-2 lg:row-span-1'

// Education lives in the dedicated credentials strip below, so it is not a tile
// here. Location is the wide anchor that keeps the desktop grid a clean four
// rows with no trailing hole.
const TILES: ReadonlyArray<TileDef> = [
  { id: 'stats', category: 'bio', span: WIDE, Component: StatsCard },
  { id: 'work', category: 'projects', span: PILLAR, Component: WorkCard },
  { id: 'rallo', category: 'projects', span: PILLAR, Component: RalloCard },
  { id: 'droplet', category: 'projects', span: PILLAR, Component: DropletCard },
  { id: 'strava', category: 'activity', span: VISUAL, Component: StravaCard },
  { id: 'now', category: 'about', span: SMALL, Component: NowCard },
  { id: 'location', category: 'activity', span: WIDE, Component: LocationCard },
  { id: 'hottakes', category: 'about', span: SMALL, Component: HotTakesCard },
  { id: 'coffee', category: 'about', span: SMALL, Component: CoffeeCard },
  { id: 'newsletter', category: 'projects', span: SMALL, Component: NewsletterCard },
  { id: 'theme', category: 'meta', span: SMALL, Component: ThemeCard },
]

const TILES_BY_ID: Record<string, TileDef> = Object.fromEntries(TILES.map((t) => [t.id, t]))
const INITIAL_ORDER = TILES.map((t) => t.id)

// Mobile reads top to bottom as a story, not a flat queue: the short version,
// the three projects, a pair of high-signal cards, then the small utility tiles
// collapsed under one Elsewhere heading so none of them eats a full screen.
const MOBILE_LEAD = ['stats']
const MOBILE_PROJECTS = ['work', 'rallo', 'droplet']
const MOBILE_SIGNAL = ['location', 'strava', 'now', 'newsletter']
const MOBILE_ELSEWHERE = ['hottakes', 'coffee', 'theme']

// The map cards fill their container, so on mobile (no grid auto-rows) they need
// a definite height or they collapse. Theme spans the full row so it doesn't
// orphan an empty cell.
const MOBILE_HEIGHT: Record<string, string> = {
  location: 'h-[200px]',
  strava: 'h-[200px]',
  theme: 'col-span-2',
}

type DraggableTileProps = {
  id: string
  span: string
  category: string
  dimClass: string
  onSwap: (id: string, info: PanInfo) => void
  children: React.ReactNode
}

function DraggableTile({ id, span, category, dimClass, onSwap, children }: DraggableTileProps) {
  const dragControls = useDragControls()
  return (
    <motion.div
      layout
      drag
      dragControls={dragControls}
      dragListener={false}
      dragMomentum={false}
      dragSnapToOrigin
      whileDrag={{ scale: 1.03, zIndex: 50 }}
      transition={{ layout: { type: 'spring', stiffness: 360, damping: 32 } }}
      onDragEnd={(_, info) => onSwap(id, info)}
      className={`group/drag relative min-h-0 min-w-0 ${span} ${dimClass} transition-[opacity,filter] duration-[320ms] ease-smooth`}
      data-tile-id={id}
      data-category={category}
    >
      <button
        type="button"
        onPointerDown={(e) => {
          e.stopPropagation()
          dragControls.start(e)
        }}
        aria-label="Drag to rearrange this card"
        title="Drag to rearrange"
        className="absolute right-2.5 top-2.5 z-40 inline-flex h-7 w-7 cursor-grab touch-none items-center justify-center rounded-full border border-hairline/70 bg-surface/85 text-ink-soft opacity-0 shadow-pill backdrop-blur-md transition-[opacity,color,transform] duration-200 ease-smooth hover:scale-105 hover:text-ink hover:!opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 active:cursor-grabbing group-hover/drag:opacity-100 group-focus-within/drag:opacity-100"
      >
        <GripVertical className="h-3.5 w-3.5" strokeWidth={2.4} />
      </button>
      {children}
    </motion.div>
  )
}

type MobileTileProps = {
  id: string
  filter: Filter
  index: number
  className?: string
}

function MobileTile({ id, filter, index, className = '' }: MobileTileProps) {
  const t = TILES_BY_ID[id]
  const Component = t.Component
  return (
    <div
      className={`${dimFor(filter, t.category)} ${className} transition-[opacity,filter] duration-[320ms] ease-smooth`}
    >
      <div className="tile-in h-full" style={{ animationDelay: `${Math.min(index * 40, 320)}ms` }}>
        <Component />
      </div>
    </div>
  )
}

type V1BentoProps = {
  filter: Filter
}

/**
 * The centerpiece bento. Desktop keeps the swap-on-drag grid; the grip fades in
 * only on hover or keyboard focus of its own card. Below lg the grid is replaced
 * by a curated mobile sequence with real hierarchy (drag and its hint are
 * desktop-only, since one-column rearranging buys nothing on a phone).
 */
export function V1Bento({ filter }: V1BentoProps) {
  const [order, setOrder] = useState<string[]>(INITIAL_ORDER)

  function handleSwap(id: string, info: PanInfo) {
    const el = document.elementFromPoint(info.point.x, info.point.y)
    if (!el) return
    const tileEl = (el as Element).closest('[data-tile-id]') as HTMLElement | null
    if (!tileEl) return
    const targetId = tileEl.dataset.tileId
    if (!targetId || targetId === id) return
    setOrder((prev) => {
      const next = [...prev]
      const i1 = next.indexOf(id)
      const i2 = next.indexOf(targetId)
      if (i1 === -1 || i2 === -1) return prev
      ;[next[i1], next[i2]] = [next[i2], next[i1]]
      return next
    })
  }

  return (
    <section
      id="v1-bento"
      aria-labelledby="v1-bento-heading"
      className="scroll-mt-24 px-4 pb-4 md:px-6 lg:px-10 xl:px-14"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <h2 id="v1-bento-heading" className="sr-only">
          Andrey at a glance
        </h2>
        <div className="mb-4 hidden items-center justify-between gap-4 lg:flex">
          <p className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-eyebrow text-ink-soft">
            <Sparkles className="h-3.5 w-3.5 text-accent" strokeWidth={2.2} />
            Cards move. Drag one where you want it.
          </p>
        </div>

        {/* Desktop: draggable four-row grid */}
        <div className="hidden lg:block">
          <BentoGrid className="lg:grid-cols-4 lg:auto-rows-[210px]">
            {order.map((id, index) => {
              const t = TILES_BY_ID[id]
              const Component = t.Component
              return (
                <DraggableTile
                  key={id}
                  id={id}
                  span={t.span}
                  category={t.category}
                  dimClass={dimFor(filter, t.category)}
                  onSwap={handleSwap}
                >
                  <div
                    className="tile-in h-full"
                    style={{ animationDelay: `${Math.min(index * 35, 350)}ms` }}
                  >
                    <Component />
                  </div>
                </DraggableTile>
              )
            })}
          </BentoGrid>
        </div>

        {/* Mobile / tablet: curated sequence, no drag */}
        <div className="lg:hidden">
          <div className="grid grid-cols-1 gap-4">
            {MOBILE_LEAD.map((id, i) => (
              <MobileTile key={id} id={id} filter={filter} index={i} />
            ))}
            {MOBILE_PROJECTS.map((id, i) => (
              <MobileTile key={id} id={id} filter={filter} index={i + 1} className="min-h-[300px]" />
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4">
            {MOBILE_SIGNAL.map((id, i) => (
              <MobileTile
                key={id}
                id={id}
                filter={filter}
                index={i + 4}
                className={MOBILE_HEIGHT[id] ?? ''}
              />
            ))}
          </div>

          <div className="mt-8">
            <p className="mb-3 text-eyebrow font-semibold uppercase tracking-eyebrow text-ink-soft">
              Elsewhere
            </p>
            <div className="grid grid-cols-2 gap-4">
              {MOBILE_ELSEWHERE.map((id, i) => (
                <MobileTile
                  key={id}
                  id={id}
                  filter={filter}
                  index={i + 8}
                  className={MOBILE_HEIGHT[id] ?? ''}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
