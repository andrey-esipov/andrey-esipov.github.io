'use client'

import Image from 'next/image'
import { PERSON, FACTS } from '@/lib/content'
import { Reveal } from '@/components/motion/Reveal'

/** Chapter 02 — who he is, set as editorial serif. Contained and calm. */
export function Intro() {
  return (
    <section
      id="intro"
      aria-labelledby="intro-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 sm:px-10 lg:py-36"
    >
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Left: label + portrait + facts */}
        <div className="lg:col-span-4">
          <Reveal>
            <p className="text-eyebrow font-semibold uppercase tracking-eyebrow text-ink-soft">
              <span className="tabular-nums">02</span>
              <span className="ml-3">Who he is</span>
            </p>
          </Reveal>

          <Reveal delay={80} className="mt-8">
            <div className="relative aspect-square w-40 overflow-hidden rounded-card border border-hairline/60 bg-surface-2 shadow-card sm:w-48">
              <Image
                src={PERSON.avatar}
                alt={`${PERSON.fullName}, portrait`}
                fill
                sizes="192px"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={140} className="mt-10">
            <dl className="flex flex-col divide-y divide-hairline/70 border-t border-hairline/70">
              {FACTS.map((f) => (
                <div key={f.label} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-[13px] text-ink-soft">{f.label}</dt>
                  <dd className="font-serif text-[17px] tracking-tight-card text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Right: the bio, at real editorial scale */}
        <div className="lg:col-span-8">
          <h2 id="intro-heading" className="sr-only">
            About {PERSON.fullName}
          </h2>
          <div className="max-w-[46ch] space-y-8">
            {PERSON.bio.map((para, i) => (
              <Reveal key={i} delay={i * 90} variant="up">
                <p
                  className={
                    i === 0
                      ? 'font-serif text-[26px] leading-[1.32] tracking-tight-card text-ink sm:text-[32px] sm:leading-[1.3]'
                      : 'text-[17px] leading-[1.7] text-ink-soft sm:text-[18px]'
                  }
                >
                  {para}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
