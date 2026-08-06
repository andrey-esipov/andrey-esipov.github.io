'use client'

import { Reveal } from '@/components/motion/Reveal'
import { SplitText } from '@/components/motion/SplitText'
import { PROJECTS } from '@/lib/content'

export type HeroTag = {
  label: string
  href?: string
  external?: boolean
}

type HeroHeadingProps = {
  /** id into PROJECTS — supplies the name and eyebrow. */
  projectId: string
  /** Display headline under the wordmark. */
  tagline: string
  tags?: ReadonlyArray<HeroTag>
  /** Compact spec rows (role / stack / status). */
  specs?: ReadonlyArray<{ k: string; v: string }>
  /** Overrides the accent dot after the wordmark (Droplet uses teal). */
  dotColor?: string
  className?: string
}

/**
 * The shared title family for all three case studies: eyebrow, kinetic serif
 * wordmark with an accent full-stop, the display tagline, then tags and a spec
 * table. Kept in one place so the three heroes read as siblings even though
 * each page arranges its visual differently around this block.
 */
export function HeroHeading({
  projectId,
  tagline,
  tags,
  specs,
  dotColor,
  className = '',
}: HeroHeadingProps) {
  const project = PROJECTS.find((p) => p.id === projectId)
  const name = project?.name ?? projectId
  const kind = project?.kind ?? ''
  const year = project?.year ?? ''

  return (
    <div className={className}>
      <Reveal>
        <p className="text-eyebrow uppercase tracking-eyebrow text-ink-soft">
          {kind}
          {year ? <span> · {year}</span> : null}
        </p>
      </Reveal>

      <Reveal delay={60}>
        <h1 className="mt-4 font-serif text-display-lg tracking-tighter-display text-ink">
          <SplitText text={name} />
          <span style={dotColor ? { color: dotColor } : undefined} className={dotColor ? '' : 'text-accent'}>
            .
          </span>
        </h1>
      </Reveal>

      <Reveal delay={120}>
        <p className="mt-5 max-w-[22ch] font-serif text-[26px] leading-[1.12] tracking-tight-display text-ink md:text-[30px]">
          {tagline}
        </p>
      </Reveal>

      {tags && tags.length > 0 && (
        <Reveal delay={180}>
          <ul className="mt-7 flex flex-wrap gap-2">
            {tags.map((tag) =>
              tag.href ? (
                <li key={tag.label}>
                  <a
                    href={tag.href}
                    target={tag.external ? '_blank' : undefined}
                    rel={tag.external ? 'noopener noreferrer' : undefined}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-hairline bg-surface px-3.5 py-1.5 text-body-sm font-medium text-ink shadow-pill transition-colors duration-200 hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                  >
                    {tag.label}
                    <span aria-hidden className="text-ink-soft">↗</span>
                  </a>
                </li>
              ) : (
                <li
                  key={tag.label}
                  className="inline-flex min-h-[36px] items-center rounded-full border border-hairline bg-surface-2 px-3.5 py-1.5 text-body-sm font-medium text-ink-soft"
                >
                  {tag.label}
                </li>
              ),
            )}
          </ul>
        </Reveal>
      )}

      {specs && specs.length > 0 && (
        <Reveal delay={220}>
          <dl className="mt-8 max-w-sm border-t border-hairline pt-5">
            {specs.map((s) => (
              <div
                key={s.k}
                className="flex items-baseline justify-between gap-6 border-b border-hairline/60 py-2.5 last:border-b-0"
              >
                <dt className="text-eyebrow uppercase tracking-eyebrow text-ink-soft">{s.k}</dt>
                <dd className="text-right text-body-sm font-medium text-ink">{s.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      )}
    </div>
  )
}
