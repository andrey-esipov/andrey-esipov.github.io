'use client'

import { forwardRef, type ElementType, type HTMLAttributes, type ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { FOCUS_RING, TILE_INSTRUMENT, TILE_LINK, TILE_REST } from './interaction'

export type CardTone =
  | 'surface'
  | 'surface-2'
  | 'sky'
  | 'sage'
  | 'blush'
  | 'butter'

export type CardDensity = 'compact' | 'default' | 'spacious' | 'flush'

const TONE_BG: Record<CardTone, string> = {
  surface: 'bg-surface',
  'surface-2': 'bg-surface-2',
  sky: 'bg-sky',
  sage: 'bg-sage',
  blush: 'bg-blush',
  butter: 'bg-butter',
}

const DENSITY_PAD: Record<CardDensity, string> = {
  compact: 'p-5',
  default: 'p-6 lg:p-7',
  spacious: 'p-7 md:p-8 lg:p-9',
  flush: 'p-0',
}

type CardProps = HTMLAttributes<HTMLDivElement> & {
  tone?: CardTone
  density?: CardDensity
  span?: string
  category?: 'bio' | 'projects' | 'activity' | 'about' | 'meta'
  href?: string
  external?: boolean
  interactive?: boolean
  /**
   * Non-navigating tile that should still acknowledge the pointer (a map, a
   * counter, a static list). Gets the instrument attention state instead of the
   * link lift. Ignored when `href` is set — a link always lifts like a link.
   */
  instrument?: boolean
  ariaLabel?: string
  /** Absolutely-positioned layer painted behind the content (art, maps, glow). */
  media?: ReactNode
  /** Adds the default corner arrow affordance. Auto-on for href unless set false. */
  arrow?: boolean
  className?: string
  contentClassName?: string
  children: ReactNode
}

/**
 * Shared card primitive. Handles the chrome (radius, border, dual-layer shadow,
 * tone fill, hover lift, optional media layer, optional corner arrow) so cards
 * stop hand-rolling it. Layout spans live at the grid level via `span`.
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  {
    tone = 'surface',
    density = 'default',
    span = '',
    category,
    href,
    external,
    interactive,
    instrument,
    ariaLabel,
    media,
    arrow,
    className = '',
    contentClassName = '',
    children,
    ...rest
  },
  ref,
) {
  const showArrow = arrow ?? Boolean(href)

  // One family, two attention archetypes: a link lifts to invite a click; an
  // instrument merely acknowledges the pointer. See ui/interaction.ts.
  const attention = href
    ? `${TILE_LINK} ${FOCUS_RING}`
    : instrument || interactive
      ? TILE_INSTRUMENT
      : ''

  const shell = [
    TONE_BG[tone],
    'group relative flex h-full flex-col overflow-hidden rounded-card border border-hairline/60 theme-transition',
    TILE_REST,
    attention,
    span,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {media ? <div className="pointer-events-none absolute inset-0">{media}</div> : null}
      <div
        className={['relative z-10 flex h-full flex-col', DENSITY_PAD[density], contentClassName]
          .filter(Boolean)
          .join(' ')}
      >
        {children}
      </div>
      {showArrow ? (
        <span
          aria-hidden="true"
          className="absolute right-5 top-5 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full bg-surface/85 text-ink shadow-pill backdrop-blur-sm transition-transform duration-200 ease-smooth group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        >
          <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} />
        </span>
      ) : null}
    </>
  )

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        aria-label={ariaLabel}
        data-category={category}
        className={shell + ' block'}
      >
        {content}
      </a>
    )
  }

  return (
    <div ref={ref} data-category={category} className={shell} {...rest}>
      {content}
    </div>
  )
})

type CardHeaderProps = {
  eyebrow?: ReactNode
  aside?: ReactNode
  className?: string
  /** Element to render the eyebrow as. Use "h2"/"h3" when it's the card title. */
  as?: ElementType
}

/**
 * The eyebrow row shared by the info cards: a small uppercase label on the left
 * and an optional muted aside (date, count, "read →") on the right.
 */
export function CardHeader({ eyebrow, aside, className = '', as: Eyebrow = 'span' }: CardHeaderProps) {
  return (
    <div className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 ${className}`}>
      {eyebrow ? (
        <Eyebrow className="whitespace-nowrap text-eyebrow font-semibold uppercase tracking-eyebrow text-ink-soft">
          {eyebrow}
        </Eyebrow>
      ) : (
        <span />
      )}
      {aside ? (
        <span className="whitespace-nowrap text-eyebrow font-medium uppercase tracking-eyebrow text-ink-soft">
          {aside}
        </span>
      ) : null}
    </div>
  )
}
