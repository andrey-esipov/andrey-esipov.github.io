import type { ReactNode } from 'react'

type HeroChipProps = {
  children: ReactNode
  /** Accent dot colour (defaults to the theme accent). */
  dotColor?: string
  className?: string
}

/**
 * A small labelled pill that floats beside a hero device to name what the
 * product is doing (the stance it read, the rain it skipped). Backed by solid
 * surface with a hairline so it stays legible over a busy screenshot in every
 * theme, and uses solid `ink` text so `night` never drops below AA.
 */
export function HeroChip({ children, dotColor, className = '' }: HeroChipProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-hairline bg-surface/90 px-3 py-1.5 text-body-sm font-medium text-ink shadow-pill backdrop-blur-sm ${className}`}
    >
      <span
        aria-hidden
        className="h-1.5 w-1.5 shrink-0 rounded-full"
        style={{ backgroundColor: dotColor ?? 'rgb(var(--accent))' }}
      />
      {children}
    </span>
  )
}
