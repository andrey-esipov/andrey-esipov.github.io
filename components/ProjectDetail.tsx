'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { Reveal } from '@/components/motion/Reveal'
import { SplitText } from '@/components/motion/SplitText'
import { NextProject } from '@/components/detail/NextProject'
import { PROJECTS } from '@/lib/content'

export type ProjectTag = {
  label: string
  href?: string
  external?: boolean
}

type ProjectDetailProps = {
  /** id into PROJECTS — drives the eyebrow, name, next-project loop. */
  projectId: string
  /** Overrides the PROJECTS tagline for the display headline. */
  tagline: string
  tags?: ReadonlyArray<ProjectTag>
  /** Lead paragraphs shown in the intro band. */
  intro: ReadonlyArray<string>
  /** The staged hero visual (device frame, plate, collage). */
  hero: ReactNode
  /** Compact spec table under the tags, e.g. role / stack / status. */
  specs?: ReadonlyArray<{ k: string; v: string }>
  /** Small colored dot after the wordmark; defaults to the theme accent. */
  dotColor?: string
  /** Page-specific narrative sections. */
  children?: ReactNode
}

/**
 * Case-study scaffold shared by /work, /rallo and /droplet.
 *
 * Chrome is deliberately singular: one back control in the header, one
 * next-project card in the footer, so the three pages form a loop with no
 * redundant dismiss buttons. The hero pairs a typographic title block with a
 * page-supplied visual; everything below the intro is art-directed per page
 * through `children`.
 */
export function ProjectDetail({
  projectId,
  tagline,
  tags,
  intro,
  hero,
  specs,
  dotColor,
  children,
}: ProjectDetailProps) {
  const project = PROJECTS.find((p) => p.id === projectId)
  const name = project?.name ?? projectId
  const kind = project?.kind ?? ''
  const year = project?.year ?? ''

  return (
    <div className="relative min-h-screen">
      <header className="mx-auto flex w-full max-w-[1240px] items-center justify-between px-5 pt-6 md:px-8 lg:px-12">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 rounded-full border border-hairline bg-surface py-2 pl-2.5 pr-4 text-[13px] font-medium text-ink shadow-pill transition-all duration-200 ease-smooth hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-200 ease-smooth group-hover:-translate-x-0.5"
            strokeWidth={2.25}
          />
          Home
        </Link>
        <p className="text-eyebrow uppercase tracking-eyebrow text-ink-soft">{kind}</p>
      </header>

      <main className="mx-auto w-full max-w-[1240px] px-5 pt-10 md:px-8 md:pt-16 lg:px-12">
        {/* Hero */}
        <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-eyebrow uppercase tracking-eyebrow text-ink-soft">
                {kind}
                {year ? <span className="text-ink-soft"> · {year}</span> : null}
              </p>
            </Reveal>
            <Reveal delay={60}>
              <h1 className="mt-4 font-serif text-display-lg tracking-tighter-display text-ink">
                <SplitText text={name} />
                <span
                  style={dotColor ? { color: dotColor } : undefined}
                  className={dotColor ? '' : 'text-accent'}
                >
                  .
                </span>
              </h1>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-5 max-w-[24ch] font-serif text-[26px] leading-[1.12] tracking-tight-display text-ink-soft md:text-[30px]">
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
                          className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface px-3.5 py-1.5 text-[13px] font-medium text-ink shadow-pill transition-colors duration-200 hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                        >
                          {tag.label}
                          <span aria-hidden className="text-ink-soft">
                            ↗
                          </span>
                        </a>
                      </li>
                    ) : (
                      <li
                        key={tag.label}
                        className="inline-flex items-center rounded-full border border-hairline bg-surface-2 px-3.5 py-1.5 text-[13px] font-medium text-ink-soft"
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
                <dl className="mt-10 max-w-sm border-t border-hairline pt-6">
                  {specs.map((s) => (
                    <div
                      key={s.k}
                      className="flex items-baseline justify-between gap-6 border-b border-hairline/60 py-2.5 last:border-b-0"
                    >
                      <dt className="text-eyebrow uppercase tracking-eyebrow text-ink-soft">
                        {s.k}
                      </dt>
                      <dd className="text-right text-[13px] font-medium text-ink">{s.v}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            )}
          </div>

          <Reveal delay={120} variant="blur" className="lg:col-span-7">
            {hero}
          </Reveal>
        </section>

        {/* Intro */}
        <section className="mt-16 border-t border-hairline pt-10 md:mt-24 md:pt-14">
          <div className="grid grid-cols-1 gap-x-14 gap-y-4 md:grid-cols-12">
            <p className="text-eyebrow uppercase tracking-eyebrow text-ink-soft md:col-span-3">
              Overview
            </p>
            <div className="max-w-[64ch] space-y-4 md:col-span-9">
              {intro.map((paragraph, i) => (
                <Reveal key={i} delay={i * 60}>
                  <p
                    className={
                      i === 0
                        ? 'text-lg leading-relaxed text-ink md:text-xl'
                        : 'text-[15px] leading-relaxed text-ink-soft md:text-base'
                    }
                  >
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {children}
      </main>

      <footer className="mx-auto w-full max-w-[1240px] px-5 pb-24 pt-20 md:px-8 md:pt-28 lg:px-12">
        <div className="border-t border-hairline pt-12">
          <Reveal>
            <NextProject currentId={projectId} />
          </Reveal>
        </div>
      </footer>
    </div>
  )
}
