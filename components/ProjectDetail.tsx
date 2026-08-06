'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { Reveal } from '@/components/motion/Reveal'
import { LivePhase } from '@/components/detail/LivePhase'
import { NextProject } from '@/components/detail/NextProject'

type ProjectDetailProps = {
  /** id into PROJECTS — drives the next-project loop. */
  projectId: string
  /**
   * The fully art-directed hero for this page. Each case study composes its own
   * (via `HeroHeading` plus its own visual) so the three don't share a template.
   */
  hero: ReactNode
  /** Lead paragraphs shown in the intro band. */
  intro: ReadonlyArray<string>
  /** Page-specific narrative sections. */
  children?: ReactNode
}

/**
 * Case-study shell shared by /work, /rallo and /droplet.
 *
 * It owns only the chrome that must stay identical across the three: a single
 * back control, a live day-phase read that ties the page to the same clock the
 * homepage runs on, a tightened intro, and one next-project card that loops the
 * set. Everything visual, the hero and every section below the intro, is
 * art-directed per page.
 */
export function ProjectDetail({ projectId, hero, intro, children }: ProjectDetailProps) {
  return (
    <div className="relative min-h-screen">
      <header className="mx-auto flex w-full max-w-[1240px] items-center justify-between gap-4 px-5 pt-6 md:px-8 lg:px-12">
        <Link
          href="/"
          className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-hairline bg-surface py-2 pl-2.5 pr-4 text-body font-medium text-ink shadow-pill transition-all duration-200 ease-smooth hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-200 ease-smooth group-hover:-translate-x-0.5"
            strokeWidth={2.25}
          />
          Home
        </Link>
        <LivePhase />
      </header>

      <main className="mx-auto w-full max-w-[1240px] px-5 pt-8 md:px-8 md:pt-10 lg:px-12">
        {/* Hero — fills the fold, page-composed. */}
        <section className="flex min-h-[clamp(520px,72vh,760px)] items-center">{hero}</section>

        {/* Intro — one tight lead, not a wall. */}
        <section className="mt-6 border-t border-hairline pt-8 md:mt-10 md:pt-10">
          <div className="grid grid-cols-1 gap-x-12 gap-y-3 md:grid-cols-12">
            <p className="text-eyebrow uppercase tracking-eyebrow text-ink-soft md:col-span-3">
              Overview
            </p>
            <div className="max-w-[62ch] space-y-4 md:col-span-9">
              {intro.map((paragraph, i) => (
                <Reveal key={i} delay={i * 60}>
                  <p className={i === 0 ? 'text-lede text-ink' : 'text-body text-ink-soft'}>
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {children}
      </main>

      <footer className="mx-auto w-full max-w-[1240px] px-5 pb-20 pt-16 md:px-8 md:pt-20 lg:px-12">
        <div className="border-t border-hairline pt-10">
          <Reveal>
            <NextProject currentId={projectId} />
          </Reveal>
        </div>
      </footer>
    </div>
  )
}
