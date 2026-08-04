'use client'

import { ArrowDown } from 'lucide-react'
import { SplitText } from '@/components/motion/SplitText'
import { useLocalTime } from '@/components/motion/useLocalTime'
import { PERSON } from '@/lib/content'
import { DayArc } from './DayArc'

/**
 * Hero band. Kept to ~52vh so the bento peeks above the fold and pulls the
 * eye down. The live Nashville clock and day-phase tie the four themes to the
 * actual hour, and the name gets the one kinetic moment via SplitText.
 */
export function V1Hero() {
  const { time, phaseLabel, ready } = useLocalTime()

  return (
    <section
      aria-labelledby="v1-hero-name"
      className="relative flex min-h-[54vh] flex-col justify-center px-4 pb-8 pt-10 md:px-6 md:pb-10 md:pt-14 lg:min-h-[56vh] lg:px-10 lg:pb-12 xl:px-14"
    >
      {/* Soft accent glow behind the name, restrained */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-2 top-6 -z-0 h-56 w-56 rounded-full bg-accent/10 blur-[90px] md:h-72 md:w-72 lg:left-6"
      />

      <div className="relative mx-auto grid w-full max-w-[1280px] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)] lg:gap-14">
        <div>
        {/* Live presence signal */}
        <div className="animate-reveal-up">
          <p className="flex items-center gap-2.5 text-eyebrow font-semibold uppercase tracking-eyebrow text-ink-soft">
            <span className="relative inline-flex h-2 w-2 shrink-0">
              <span className="absolute inset-0 rounded-full bg-accent/50 pulse-soft" />
              <span className="relative inline-block h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="tabular-nums">
              {PERSON.location.replace(', TN', ', Tennessee')}
              <span aria-hidden className="mx-2 text-ink-soft">
                /
              </span>
              {ready ? (
                <>
                  {time}
                  <span aria-hidden className="mx-2 text-ink-soft">
                    /
                  </span>
                  {phaseLabel}
                </>
              ) : (
                <span className="opacity-0">0:00 AM / mid-day</span>
              )}
            </span>
          </p>
        </div>

        {/* Name — the kinetic moment */}
        <h1
          id="v1-hero-name"
          className="mt-5 font-serif text-display-lg leading-[0.92] tracking-tighter-display text-ink md:mt-6"
        >
          <SplitText text="Andrey Esipov" lift={18} radius={3} className="block" />
        </h1>

        {/* Role + statement */}
        <div className="mt-6 max-w-[54ch] animate-reveal-up [animation-delay:120ms] md:mt-7">
          <p className="text-[13px] font-semibold uppercase tracking-eyebrow text-accent">
            {PERSON.role} &middot; {PERSON.team} at {PERSON.company}
          </p>
          <p className="mt-3 font-serif text-display-sm leading-[1.12] tracking-tight-display text-ink">
            {PERSON.headline}
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-soft md:text-base">
            {PERSON.intro}
          </p>
        </div>

        {/* Scroll cue */}
        <div className="mt-8 flex items-center gap-2 animate-reveal-up [animation-delay:220ms] md:mt-9">
          <a
            href="#v1-bento"
            className="group inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-eyebrow text-ink-soft transition-colors duration-200 hover:text-ink"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-surface/70 shadow-pill transition-transform duration-300 ease-expo group-hover:translate-y-0.5">
              <ArrowDown className="h-3.5 w-3.5 float-y" strokeWidth={2.4} />
            </span>
            The rest of it
          </a>
        </div>
        </div>

        {/* Day-phase visual — the theme made legible */}
        <div className="hidden animate-reveal-blur [animation-delay:180ms] lg:block">
          <DayArc />
        </div>
      </div>
    </section>
  )
}
