'use client'

import Image from 'next/image'
import { Reveal } from '@/components/motion/Reveal'
import { CREDENTIALS } from '@/lib/content'

/**
 * Credentials strip. The education was buried in a 12px tile; here it gets a
 * proper horizontal moment: four schools, real logos, serif names at size,
 * with the current program flagged by the same live accent dot the site uses
 * everywhere else.
 */
export function V1Credentials() {
  return (
    <section
      aria-labelledby="v1-creds-heading"
      className="px-4 pt-12 pb-14 md:px-6 md:pt-14 md:pb-16 lg:px-10 lg:pt-16 lg:pb-20 xl:px-14"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <Reveal className="max-w-[40ch]">
          <p className="text-eyebrow font-semibold uppercase tracking-eyebrow text-accent">
            Education
          </p>
          <h2
            id="v1-creds-heading"
            className="mt-3 font-serif text-display-sm leading-[1.05] tracking-tight-display text-ink"
          >
            Still a student.
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
            Four schools across two decades, and one still in progress. The habit
            never really stopped.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-card border border-hairline/60 bg-hairline/60 sm:grid-cols-2 lg:grid-cols-4">
          {CREDENTIALS.map((c, i) => (
            <Reveal
              key={c.school}
              delay={i * 70}
              className="group flex flex-col justify-between gap-6 bg-surface p-6 transition-colors duration-300 hover:bg-surface-2 md:p-7"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface-2 ring-1 ring-hairline/60 transition-transform duration-300 ease-expo group-hover:scale-105">
                  <Image
                    src={c.logo}
                    alt=""
                    width={64}
                    height={64}
                    className="h-6 w-6 object-contain"
                  />
                  {c.current && (
                    <span className="absolute -right-0.5 -top-0.5 inline-flex h-3 w-3">
                      <span className="absolute inset-0 rounded-full bg-accent/55 pulse-soft" />
                      <span className="relative inline-block h-3 w-3 rounded-full bg-accent ring-2 ring-surface" />
                    </span>
                  )}
                </span>
                <span
                  className={`text-[11px] font-semibold uppercase tracking-eyebrow ${
                    c.current ? 'text-accent' : 'text-ink-soft'
                  }`}
                >
                  {c.year}
                </span>
              </div>

              <div>
                <h3 className="font-serif text-[26px] leading-none tracking-tight-display text-ink md:text-[30px]">
                  {c.school}
                </h3>
                <p className="mt-2 text-[13px] leading-snug text-ink-soft">{c.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
