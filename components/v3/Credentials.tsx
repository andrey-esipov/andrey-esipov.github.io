'use client'

import Image from 'next/image'
import { CREDENTIALS } from '@/lib/content'
import { Reveal } from '@/components/motion/Reveal'
import styles from './v3.module.css'

/** Chapter 05 — the schooling, pulled out of a 12px tile and given a stage. */
export function Credentials() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="scroll-mt-24 border-y border-hairline/60 bg-surface-2/60 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="text-eyebrow font-semibold uppercase tracking-eyebrow text-ink-soft">
                <span className="tabular-nums">05</span>
                <span className="ml-3">Schooling</span>
              </p>
            </Reveal>
            <Reveal delay={80} className="mt-6">
              <h2
                id="credentials-heading"
                className="font-serif text-display-md leading-[1.0] tracking-tight-display text-ink"
              >
                Still a student.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4">
            <Reveal delay={120}>
              <p className="max-w-[34ch] text-[16px] leading-[1.7] text-ink-soft">
                Four schools over fifteen years, and one still in progress at Stanford.
              </p>
            </Reveal>
          </div>
        </div>

        <ul className="mt-14 border-t border-hairline/70">
          {CREDENTIALS.map((c, i) => (
            <Reveal as="li" key={c.school} delay={i * 70} className="block">
              <div
                className={`${styles.credRow} relative flex items-center gap-5 border-b border-hairline/70 py-6 sm:gap-8 sm:py-8`}
              >
                <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-hairline/60 bg-surface shadow-pill sm:h-16 sm:w-16">
                  <Image
                    src={c.logo}
                    alt={`${c.school} logo`}
                    width={64}
                    height={64}
                    className="h-8 w-8 object-contain sm:h-10 sm:w-10"
                  />
                </span>

                <div className="relative z-10 flex flex-1 flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <div className="flex items-baseline gap-3">
                    <h3 className="font-serif text-[30px] leading-none tracking-tight-display text-ink sm:text-[44px]">
                      {c.school}
                    </h3>
                    {c.current && (
                      <span className="inline-flex items-center gap-1.5 rounded-pill border border-accent/30 bg-accent/10 px-2.5 py-1 text-eyebrow font-semibold uppercase tracking-eyebrow text-accent">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                        Now
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-4">
                    <p className="text-[14px] text-ink-soft sm:text-[15px]">{c.detail}</p>
                    <span
                      className="font-serif text-[18px] tabular-nums tracking-tight-card text-ink-soft sm:text-[20px]"
                      aria-label={`Year ${c.year}`}
                    >
                      {c.year}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
