'use client'

import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import { Magnetic } from '@/components/motion/Magnetic'
import { Reveal } from '@/components/motion/Reveal'
import { useLocalTime } from '@/components/motion/useLocalTime'
import { PERSON, SOCIALS } from '@/lib/content'

function XIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M3 3l8.5 11.5L3.5 21h2.5l6.5-7.2 5.4 7.2H21l-9-12.1L20.4 3H17.9l-6 6.6L7 3H3z"
        fill="currentColor"
      />
    </svg>
  )
}

function SubstackIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M4 4h16v2.4H4V4zm0 4.3h16V11H4V8.3zM4 12.6l8 4.5 8-4.5V21l-8-4.5L4 21v-8.4z" />
    </svg>
  )
}

const ICONS: Record<string, (props: { className?: string }) => JSX.Element> = {
  LinkedIn: (p) => <Linkedin {...p} strokeWidth={1.9} />,
  GitHub: (p) => <Github {...p} strokeWidth={1.9} />,
  X: XIcon,
  Substack: SubstackIcon,
  Email: (p) => <Mail {...p} strokeWidth={1.9} />,
}

/**
 * Closing act. The base site ended in four tiny icons; this is a real footer:
 * a large contact line the eye lands on, every social with its handle visible,
 * location, and a dry colophon.
 */
export function V1Footer() {
  const { time, ready } = useLocalTime()
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-hairline/70 bg-surface/50">
      <div className="mx-auto w-full max-w-[1280px] px-4 py-14 md:px-6 md:py-16 lg:px-10 lg:py-20 xl:px-14">
        {/* Contact CTA */}
        <Reveal>
          <p className="text-eyebrow font-semibold uppercase tracking-eyebrow text-accent">
            Say hello
          </p>
          <h2 className="mt-4 max-w-[18ch] font-serif text-display-md leading-[0.98] tracking-tighter-display text-ink">
            Building something? Let&rsquo;s talk.
          </h2>
          <div className="mt-8">
            <Magnetic strength={10} className="inline-block">
              <a
                href={`mailto:${PERSON.email}`}
                className="group inline-flex items-center gap-3 rounded-full border border-hairline bg-surface px-6 py-3.5 text-[15px] font-medium text-ink shadow-card transition-[transform,box-shadow,background-color] duration-200 ease-smooth hover:-translate-y-0.5 hover:shadow-card-hover md:text-base"
              >
                {PERSON.email}
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent text-surface transition-transform duration-200 ease-smooth group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.4} />
                </span>
              </a>
            </Magnetic>
          </div>
        </Reveal>

        {/* Socials with handles */}
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-card border border-hairline/60 bg-hairline/60 sm:grid-cols-2 lg:grid-cols-5">
          {SOCIALS.map((s) => {
            const Icon = ICONS[s.label] ?? Mail
            const external = s.label !== 'Email'
            return (
              <a
                key={s.label}
                href={s.href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className={`group flex items-center gap-3 bg-surface p-5 transition-colors duration-300 hover:bg-surface-2 ${
                  external ? '' : 'sm:col-span-2 lg:col-span-1'
                }`}
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-2 text-ink-soft ring-1 ring-hairline/60 transition-colors duration-300 group-hover:text-ink">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-semibold uppercase tracking-eyebrow text-ink-soft">
                    {s.label}
                  </span>
                  <span className="block truncate text-[13px] text-ink transition-colors duration-200 group-hover:text-accent">
                    {s.handle}
                  </span>
                </span>
              </a>
            )
          })}
        </div>

        {/* Meta row */}
        <div className="mt-12 flex flex-col gap-4 border-t border-hairline/60 pt-8 text-[12.5px] text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2">
            <span className="relative inline-flex h-1.5 w-1.5">
              <span className="absolute inset-0 rounded-full bg-accent/50 pulse-soft" />
              <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            {PERSON.location.replace(', TN', ', Tennessee')}
            <span aria-hidden className="text-ink-soft">
              /
            </span>
            <span className="tabular-nums">{ready ? `${time} local` : 'local time'}</span>
          </p>
          <p>
            Built with Next.js and four times too many color themes. &copy; {year}{' '}
            {PERSON.fullName}.
          </p>
        </div>
      </div>
    </footer>
  )
}
