'use client'

import { NEWSLETTER } from '@/lib/content'

const ORANGE = '#E8743C'

/**
 * Newsletter tile for "hands on". Click anywhere opens Substack. Matches the
 * wordmark: italic serif with the orange period.
 */
export function NewsletterCard() {
  return (
    <a
      href={NEWSLETTER.href}
      target="_blank"
      rel="noopener noreferrer"
      data-category="projects"
      aria-label={`${NEWSLETTER.name}, Andrey's newsletter`}
      className="theme-transition group relative flex h-full min-h-[150px] w-full flex-col overflow-hidden rounded-card border border-hairline/60 bg-surface p-5 text-left shadow-card transition-[transform,box-shadow] duration-[240ms] ease-smooth hover:-translate-y-1 hover:shadow-lifted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg md:min-h-[190px]"
    >
      <div className="flex w-full items-center justify-between">
        <span className="text-eyebrow font-semibold uppercase tracking-eyebrow text-ink-soft">
          Newsletter
        </span>
        <span className="text-[10px] font-medium uppercase tracking-eyebrow text-ink-soft transition-colors group-hover:text-accent">
          read &rarr;
        </span>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-3 py-2">
        <h2
          className="font-serif italic leading-none tracking-tight-display text-ink transition-transform duration-500 ease-smooth group-hover:-translate-y-0.5"
          style={{ fontSize: 'clamp(38px, 4.6vw, 54px)' }}
        >
          {NEWSLETTER.name}
          <span style={{ color: ORANGE }}>.</span>
        </h2>

        <p className="max-w-[26ch] text-balance text-center font-serif italic text-[13.5px] leading-snug text-ink-soft">
          {NEWSLETTER.tagline}
        </p>
      </div>

      <div className="flex items-center justify-center">
        <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: ORANGE }} aria-hidden="true" />
      </div>
    </a>
  )
}
