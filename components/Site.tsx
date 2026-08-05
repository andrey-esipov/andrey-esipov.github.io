'use client'

import { forwardRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useDragControls,
  useReducedMotion,
  type PanInfo,
} from 'framer-motion'
import { GripVertical } from 'lucide-react'
import BentoGrid from './BentoGrid'
import { TopNav, type Filter } from './TopNav'
import { BioCard } from './cards/BioCard'
import { WorkCard } from './cards/WorkCard'
import { RalloCard } from './cards/RalloCard'
import { DropletCard } from './cards/DropletCard'
import { LocationCard } from './cards/LocationCard'
import { StravaCard } from './cards/StravaCard'
import { EducationCard } from './cards/EducationCard'
import { HotTakesCard } from './cards/HotTakesCard'
import { NowCard } from './cards/NowCard'
import { CoffeeCard } from './cards/CoffeeCard'
import { NewsletterCard } from './cards/NewsletterCard'
import { ThemeCard } from './cards/ThemeCard'
import { PERSON } from '@/lib/content'

const SHOW_FOR: Record<Filter, ReadonlyArray<string>> = {
  all: ['bio', 'projects', 'activity', 'about', 'meta'],
  about: ['bio', 'about'],
  projects: ['projects'],
  activity: ['activity'],
}

type TileDef = {
  id: string
  label: string
  category?: string
  span: string
  Component?: React.ComponentType
  placeholder?: boolean
}

/*
 * Default order — auto-flow packs these into a 4×4 grid on large screens:
 *
 *   Row 1: Bio       Bio        Work      Rallo
 *   Row 2: Droplet   Strava     Work      Rallo
 *   Row 3: Droplet   Now        Education Location
 *   Row 4: HotTakes  Newsletter Coffee    Theme
 *
 * Bio is a wide 2×1 lead card; Work / Rallo / Droplet are three matching 1×2
 * project pillars. Everything else is a 1×1. The image-driven tiles carry a
 * mobile/tablet min-height so they don't collapse before the large-screen row
 * spans kick in. Tiles can be dragged to swap (drag handle, top-right on hover).
 *
 * The base grid is two columns so the most compact tiles (espresso, theme) can
 * sit side by side on a phone instead of each eating a full screen. Everything
 * substantial spans both mobile columns.
 */
const PILLAR = 'col-span-2 md:col-span-3 lg:col-span-1 lg:row-span-2 min-h-[420px] lg:min-h-0'
const VISUAL = 'col-span-2 md:col-span-3 lg:col-span-1 lg:row-span-1 min-h-[210px] lg:min-h-0'
const SMALL = 'col-span-2 md:col-span-3 lg:col-span-1 lg:row-span-1'
/** Compact enough to pair two-up on a phone. */
const TINY = 'col-span-1 md:col-span-3 lg:col-span-1 lg:row-span-1'
const WIDE = 'col-span-2 md:col-span-6 lg:col-span-2 lg:row-span-1'

const TILES: ReadonlyArray<TileDef> = [
  { id: 'bio',       label: 'Intro',       category: 'bio',      span: WIDE, Component: BioCard },
  { id: 'work',      label: 'OneDrive',    category: 'projects', span: PILLAR, Component: WorkCard },
  { id: 'rallo',     label: 'Rallo',       category: 'projects', span: PILLAR, Component: RalloCard },
  { id: 'droplet',   label: 'Droplet',     category: 'projects', span: PILLAR, Component: DropletCard },
  { id: 'strava',    label: 'Latest ride', category: 'activity', span: VISUAL, Component: StravaCard },
  { id: 'now',       label: 'Now',         category: 'about',    span: SMALL,  Component: NowCard },
  { id: 'education', label: 'Education',   category: 'about',    span: SMALL,  Component: EducationCard },
  { id: 'location',  label: 'Nashville',   category: 'activity', span: VISUAL, Component: LocationCard },
  { id: 'hottakes',  label: 'Hot takes',   category: 'about',    span: SMALL,  Component: HotTakesCard },
  { id: 'newsletter',label: 'Newsletter',  category: 'projects', span: SMALL,  Component: NewsletterCard },
  { id: 'coffee',    label: 'Espresso',    category: 'about',    span: TINY,   Component: CoffeeCard },
  { id: 'theme',     label: 'Time of day', category: 'meta',     span: TINY,   Component: ThemeCard },
]

const TILES_BY_ID: Record<string, TileDef> = Object.fromEntries(TILES.map((t) => [t.id, t]))
const INITIAL_ORDER = TILES.map((t) => t.id)

/**
 * A filtered view can be as small as two tiles. Reusing the twelve-tile geometry
 * would strand them in the corner of an empty canvas, so each filter carries its
 * own composition: fewer tiles, bigger tiles. Filtering then reads as zooming in
 * rather than as deleting, and the maps and project art get room they never get
 * in the full grid. Only the large-screen half is overridden; the phone stacks
 * the same way in every view.
 */
type Layout = {
  grid: string
  spans?: Record<string, string>
}

const LAYOUTS: Record<Filter, Layout> = {
  all: { grid: 'lg:grid-cols-4 lg:auto-rows-[268px]' },
  projects: {
    grid: 'lg:grid-cols-4 lg:auto-rows-[268px]',
    spans: {
      newsletter: 'col-span-2 md:col-span-3 lg:col-span-1 lg:row-span-2',
    },
  },
  about: {
    grid: 'lg:grid-cols-4 lg:auto-rows-[260px]',
    spans: {
      hottakes: 'col-span-2 md:col-span-3 lg:col-span-2 lg:row-span-1',
      coffee: 'col-span-1 md:col-span-3 lg:col-span-2 lg:row-span-1',
    },
  },
  activity: {
    // Two tiles only. Let the maps take the viewport rather than float in it.
    grid: 'lg:grid-cols-2 lg:auto-rows-[min(620px,calc(100vh-200px))]',
  },
}

function PlaceholderInner() {
  return (
    <div className="h-full overflow-hidden rounded-card border border-hairline/40 bg-surface-2/55 shadow-card theme-transition" />
  )
}

type DraggableTileProps = {
  id: string
  label: string
  span: string
  category?: string
  onSwap: (id: string, info: PanInfo) => void
  onMove: (id: string, delta: -1 | 1) => void
  placeholder?: boolean
  reduced: boolean
  children: React.ReactNode
}

const DraggableTile = forwardRef<HTMLDivElement, DraggableTileProps>(function DraggableTile(
  { id, label, span, category, onSwap, onMove, placeholder, reduced, children },
  ref,
) {
  const dragControls = useDragControls()
  return (
    <motion.div
      ref={ref}
      layout
      initial={false}
      exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94, filter: 'blur(4px)' }}
      drag={!placeholder}
      dragControls={dragControls}
      dragListener={false}
      dragMomentum={false}
      dragSnapToOrigin
      whileDrag={{ scale: 1.03, zIndex: 50 }}
      transition={
        reduced
          ? { duration: 0 }
          : {
              layout: { type: 'spring', stiffness: 340, damping: 34, mass: 0.9 },
              opacity: { duration: 0.18 },
              scale: { duration: 0.22 },
            }
      }
      onDragEnd={(_, info) => onSwap(id, info)}
      className={`group/drag relative min-h-0 min-w-0 ${span}`}
      data-tile-id={id}
      data-category={category ?? ''}
    >
      {!placeholder && (
        <button
          type="button"
          onPointerDown={(e) => {
            e.stopPropagation()
            dragControls.start(e)
          }}
          onKeyDown={(e) => {
            // The grid reads left-to-right, so left/right and up/down both walk
            // the order. Keyboard users get the same rearranging toy the mouse gets.
            const back = e.key === 'ArrowLeft' || e.key === 'ArrowUp'
            const fwd = e.key === 'ArrowRight' || e.key === 'ArrowDown'
            if (!back && !fwd) return
            e.preventDefault()
            onMove(id, back ? -1 : 1)
          }}
          aria-label={`Rearrange ${label}. Drag it, or use the arrow keys.`}
          title="Drag, or use arrow keys"
          className="absolute right-2.5 top-2.5 z-40 inline-flex h-9 w-9 cursor-grab items-center justify-center rounded-full border border-hairline/60 bg-surface/90 text-ink-soft opacity-0 shadow-pill backdrop-blur-md transition-opacity duration-200 ease-smooth [@media(hover:none)]:opacity-50 hover:text-ink active:cursor-grabbing group-hover/drag:opacity-90 hover:!opacity-100 focus-visible:!opacity-100"
        >
          <GripVertical className="h-3.5 w-3.5" strokeWidth={2.4} />
        </button>
      )}
      {children}
    </motion.div>
  )
})

export default function Site() {
  const [filter, setFilter] = useState<Filter>('all')
  const [order, setOrder] = useState<string[]>(INITIAL_ORDER)
  const [moveNote, setMoveNote] = useState('')
  const reduced = useReducedMotion()

  const visible = SHOW_FOR[filter]
  const layout = LAYOUTS[filter]

  /**
   * Filtering reflows the grid rather than dimming what does not match.
   * Tiles that stay keep their identity, so framer-motion animates them from
   * their old cell to their new one instead of cutting.
   */
  const shown = order.filter((id) => {
    const category = TILES_BY_ID[id]?.category
    if (!category) return true
    return visible.includes(category)
  })

  function handleSwap(id: string, info: PanInfo) {    const el = document.elementFromPoint(info.point.x, info.point.y)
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

  /**
   * Keyboard equivalent of the drag. Steps through the tiles that are actually
   * on screen, so an arrow press never swaps with something a filter hid.
   */
  function handleMove(id: string, delta: -1 | 1) {
    const from = shown.indexOf(id)
    const targetId = shown[from + delta]
    if (from === -1 || !targetId) return
    setOrder((prev) => {
      const next = [...prev]
      const i1 = next.indexOf(id)
      const i2 = next.indexOf(targetId)
      if (i1 === -1 || i2 === -1) return prev
      ;[next[i1], next[i2]] = [next[i2], next[i1]]
      return next
    })
    setMoveNote(
      `Moved ${TILES_BY_ID[id]?.label ?? 'card'} to position ${from + delta + 1} of ${shown.length}.`,
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <TopNav filter={filter} onFilterChange={setFilter} />

      <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-4 pb-10 pt-1 md:px-6 lg:px-10 lg:pb-14 lg:pt-2 xl:px-14">
        {/*
          BioCard carries the visible h1, but a filter can remove it from the
          grid. Rather than leave the page headingless, stand in for it while it
          is away so the document outline never loses its root.
        */}
        {!shown.includes('bio') && <h1 className="sr-only">{PERSON.fullName}</h1>}
        <BentoGrid className={layout.grid}>
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((id, index) => {
              const t = TILES_BY_ID[id]
              const Component = t.Component
              return (
                <DraggableTile
                  key={id}
                  id={id}
                  label={t.label}
                  span={layout.spans?.[id] ?? t.span}
                  category={t.category}
                  onSwap={handleSwap}
                  onMove={handleMove}
                  placeholder={t.placeholder}
                  reduced={!!reduced}
                >
                  <div
                    className="tile-in h-full"
                    style={{ animationDelay: `${Math.min(index * 35, 350)}ms` }}
                  >
                    {t.placeholder ? <PlaceholderInner /> : Component ? <Component /> : null}
                  </div>
                </DraggableTile>
              )
            })}
          </AnimatePresence>
        </BentoGrid>
        <p aria-live="polite" className="sr-only">
          {filter === 'all'
            ? `Showing all ${shown.length} cards.`
            : `Showing ${shown.length} ${filter} cards.`}
        </p>
        <p aria-live="polite" className="sr-only">
          {moveNote}
        </p>
      </main>
    </div>
  )
}
