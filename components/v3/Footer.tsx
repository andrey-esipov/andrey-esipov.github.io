'use client'

import { ArrowUpRight } from 'lucide-react'
import { PERSON, SOCIALS } from '@/lib/content'
import { Reveal } from '@/components/motion/Reveal'
import { Magnetic } from '@/components/motion/Magnetic'
import { SplitText } from '@/components/motion/SplitText'
import { useLocalTime } from '@/components/motion/useLocalTime'

/** Chapter 07 — the close. Contact, every handle, colophon. */
export function Footer() {
  const { time, ready } = useLocalTime()
  const year = new Date().getFullYear()

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 border-t border-hairline/60 bg-surface-2/50"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10 lg:py-32">
        <Reveal>
          <p className="text-eyebrow font-semibold uppercase tracking-eyebrow text-ink-soft">
            <span className="tabular-nums">07</span>
            <span className="ml-3">Say hello</span>
          </p>
        </Reveal>

        <Reveal delay={70} className="mt-8">
          <h2
            id="contact-heading"
            className="font-serif text-display-lg leading-[0.95] tracking-tighter-display text-ink"
          >
            <SplitText text="Let’s talk." lift={12} />
          </h2>
        </Reveal>

        <Reveal delay={120} className="mt-6 max-w-[38ch]">
          <p className="text-[18px] leading-[1.65] text-ink-soft">
            Best for a note about files, tennis, sprinklers, or shipping software with a full
            life. I read everything.
          </p>
        </Reveal>

        {/* Primary CTA — email */}
        <Reveal delay={160} className="mt-10">
          <Magnetic strength={8} className="inline-block">
            <a
              href={`mailto:${PERSON.email}`}
              className="group inline-flex flex-wrap items-baseline gap-x-3 font-serif text-display-sm leading-none tracking-tight-display text-ink"
            >
              <span className="border-b-2 border-accent/40 pb-1 transition-colors duration-300 group-hover:border-accent">
                {PERSON.email}
              </span>
              <ArrowUpRight
                className="h-6 w-6 shrink-0 text-accent transition-transform duration-300 ease-smooth group-hover:translate-x-1 group-hover:-translate-y-1"
                strokeWidth={2}
                aria-hidden="true"
              />
            </a>
          </Magnetic>
        </Reveal>

        {/* Socials with handles */}
        <Reveal delay={120} className="mt-16">
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-hairline/70 bg-hairline/50 sm:grid-cols-3 lg:grid-cols-5">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="group flex h-full flex-col justify-between gap-6 bg-surface p-5 transition-colors duration-300 hover:bg-surface-2"
                >
                  <span className="flex items-center justify-between text-[13px] font-semibold text-ink">
                    {s.label}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-ink-soft transition-all duration-300 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="truncate text-[12px] text-ink-soft">{s.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Colophon */}
        <Reveal delay={80} className="mt-16">
          <div className="flex flex-col gap-3 border-t border-hairline/70 pt-6 text-[12px] text-ink-soft sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} {PERSON.fullName}. Built with Next.js and Tailwind.
            </p>
            <p className="flex items-center gap-2">
              <span>{PERSON.location}</span>
              <span className="h-1 w-1 rounded-full bg-ink-soft/40" aria-hidden="true" />
              <span className="tabular-nums">{ready ? `${time} local` : PERSON.timezone}</span>
            </p>
          </div>
        </Reveal>
      </div>
    </footer>
  )
}
