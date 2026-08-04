'use client'

import { ArrowDown, Check } from 'lucide-react'
import { PERSON } from '@/lib/content'
import { Reveal } from '@/components/motion/Reveal'
import { SplitText } from '@/components/motion/SplitText'
import { useLocalTime } from '@/components/motion/useLocalTime'
import { useTheme } from '@/components/ThemeProvider'
import { DayArc } from './DayArc'
import styles from './v3.module.css'

/** Chapter 01 — full viewport first impression, tuned to the real hour. */
export function Hero() {
  const { time, hour, phase, phaseLabel, ready } = useLocalTime()
  const { theme, setTheme } = useTheme()
  const inSync = ready && theme === phase

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col overflow-hidden px-6 pb-10 pt-24 sm:px-10 lg:px-16 lg:pb-14"
    >
      <div className={styles.aurora} aria-hidden="true" />

      <div className="relative z-10 grid flex-1 items-stretch gap-y-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-x-10 xl:gap-x-16">
        {/* Text column: keeps the top / center / bottom rhythm */}
        <div className="flex flex-col">
          {/* Eyebrow: live local time + phase */}
          <Reveal as="div" variant="blur">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-eyebrow font-semibold uppercase tracking-eyebrow text-ink-soft">
              <span>{PERSON.location}</span>
              <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
              <span className="tabular-nums text-ink" aria-live="polite">
                {ready ? `${time} local` : '\u00A0'}
              </span>
              <span className="h-1 w-1 rounded-full bg-ink-soft/40" aria-hidden="true" />
              <span>{ready ? phaseLabel : '\u00A0'}</span>
            </p>
          </Reveal>

          {/* Monumental stacked wordmark */}
          <div className="flex flex-1 flex-col justify-center py-10">
            <h1 className="font-serif text-display-xl leading-[0.88] tracking-tighter-display text-ink">
              <Reveal variant="up" className="block">
                <SplitText text="Andrey" className="block" lift={14} />
              </Reveal>
              <Reveal delay={80} variant="up" className="block">
                <span className="block">
                  <SplitText text="Esipov" lift={14} />
                  <span className="text-accent">.</span>
                </span>
              </Reveal>
            </h1>

            <Reveal delay={180} variant="up" className="mt-8">
              <p className="max-w-[20ch] font-serif text-display-sm leading-[1.05] tracking-tight-display text-ink">
                {PERSON.headline}
              </p>
            </Reveal>
          </div>

          {/* Role, anchored to the bottom of the text column */}
          <Reveal delay={120} variant="up" as="div">
            <p className="max-w-[38ch] text-[15px] leading-relaxed text-ink-soft">
              <span className="text-ink">
                {PERSON.role}, {PERSON.company} {PERSON.team}.
              </span>{' '}
              {PERSON.intro.split('. ').slice(1).join('. ')}
            </p>
          </Reveal>
        </div>

        {/* Anchor column: the day's arc over Nashville + its control */}
        <Reveal
          delay={140}
          variant="blur"
          as="div"
          className="flex flex-col items-center justify-center gap-8 lg:pr-10 xl:pr-6"
        >
          <div className="w-full max-w-[480px]">
            <DayArc
              hour={hour}
              time={time}
              phase={phase}
              phaseLabel={phaseLabel}
              ready={ready}
            />
          </div>

          <div className="flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => setTheme(phase)}
              disabled={!ready || inSync}
              className="group inline-flex items-center gap-2.5 rounded-pill border border-hairline bg-surface/80 px-4 py-2.5 text-[13px] font-medium text-ink shadow-pill backdrop-blur transition-[transform,background-color,border-color] duration-300 ease-smooth hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface disabled:cursor-default disabled:opacity-100"
              aria-label={
                inSync
                  ? `The palette already matches ${phaseLabel} in ${PERSON.location}`
                  : `Match the palette to ${phaseLabel} in ${PERSON.location}`
              }
            >
              <span
                className={`h-2.5 w-2.5 rounded-full transition-colors duration-300 ${
                  inSync ? 'bg-accent' : 'bg-ink-soft/40 group-hover:bg-accent'
                }`}
                aria-hidden="true"
              />
              {inSync ? (
                <>
                  <span className="text-ink-soft">Palette follows Nashville</span>
                  <Check className="h-3.5 w-3.5 text-accent" strokeWidth={2.5} aria-hidden="true" />
                </>
              ) : (
                <span>Match the light in Nashville</span>
              )}
            </button>
            <p className="text-eyebrow font-medium uppercase tracking-eyebrow text-ink-soft">
              The palette tracks the hour
            </p>
          </div>
        </Reveal>
      </div>

      {/* Scroll cue */}
      <a
        href="#intro"
        className="pointer-events-auto absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-eyebrow font-semibold uppercase tracking-eyebrow text-ink-soft transition-colors duration-300 hover:text-ink lg:inline-flex"
      >
        Read on
        <ArrowDown className={`h-3.5 w-3.5 ${styles.scrollCue}`} strokeWidth={2.5} aria-hidden="true" />
      </a>
    </section>
  )
}
