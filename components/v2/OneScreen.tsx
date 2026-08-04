'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Fragment } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { PERSON, NOW, NEWSLETTER } from '@/lib/content'
import { Reveal } from '@/components/motion/Reveal'
import { SplitText } from '@/components/motion/SplitText'
import { Masthead } from './Masthead'
import { Socials } from './Socials'
import { ProjectExplorer } from './ProjectExplorer'
import { CredentialLedger } from './CredentialLedger'

/**
 * Renders each word as its own kinetic unit wrapped in an inline-block box, so
 * the per-character ripple never lets a word break across a line.
 */
function KineticWords({ text, className = '' }: { text: string; className?: string }) {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className={`inline-block ${className}`}>
            <SplitText text={word} lift={9} radius={2.4} />
          </span>{' '}
        </Fragment>
      ))}
    </>
  )
}

export function OneScreen() {
  return (
    <div className="flex min-h-[100svh] flex-col lg:h-[100svh] lg:overflow-hidden">
      <Masthead />

      <main className="relative flex min-h-0 flex-1 flex-col px-5 py-6 md:px-8 lg:grid lg:grid-cols-12 lg:gap-10 lg:px-10 lg:py-8 xl:gap-14 xl:px-14">
        {/* ---------- Left: identity + kinetic hero ---------- */}
        <div className="flex min-w-0 flex-col lg:col-span-7 lg:justify-between lg:pr-6">
          {/* Top anchor: portrait identity */}
          <Reveal variant="blur" delay={20} className="flex items-center gap-4">
            <span className="relative shrink-0">
              <Image
                src={PERSON.avatar}
                alt={PERSON.fullName}
                width={96}
                height={96}
                priority
                className="h-16 w-16 rounded-full object-cover object-top shadow-card ring-1 ring-hairline md:h-[72px] md:w-[72px]"
              />
              <span
                className="absolute bottom-0.5 right-0.5 h-3 w-3 rounded-full border-2 border-bg bg-sage"
                aria-hidden="true"
              />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="font-serif text-[17px] leading-none tracking-tight-display text-ink">
                {PERSON.fullName}
              </span>
              <span className="text-[12.5px] leading-tight text-ink-soft">
                {PERSON.location}
              </span>
            </span>
          </Reveal>

          {/* Center: the statement */}
          <div className="mt-7 lg:mt-0 lg:py-4">
            <Reveal as="p" variant="blur" delay={60} className="text-eyebrow font-medium uppercase tracking-eyebrow text-ink-soft">
              {PERSON.role}
              <span className="mx-2 text-hairline">/</span>
              {PERSON.company} {PERSON.team}
            </Reveal>

            <Reveal
              as="h1"
              variant="blur"
              delay={120}
              className="mt-4 font-serif text-[clamp(2rem,4.4vw,3.35rem)] leading-[1.04] tracking-tighter-display text-ink"
            >
              <KineticWords text="I build software that quietly" />
              <span className="italic text-accent">
                <KineticWords text="carries a lot of weight." />
              </span>
            </Reveal>

            <Reveal as="p" delay={220} className="mt-5 max-w-[46ch] text-[14.5px] leading-[1.6] text-ink-soft md:text-[15px]">
              {PERSON.intro}
            </Reveal>
          </div>

          {/* Bottom anchor on desktop: where to find me. On mobile this moves
              below the project (see the lg:hidden block after the explorer),
              so the intro flows straight into the selectable project. */}
          <Reveal delay={300} className="mt-6 hidden flex-col gap-4 lg:mt-0 lg:flex sm:flex-row sm:items-center sm:gap-6">
            <Socials />
            <span className="hidden h-4 w-px bg-hairline sm:block" aria-hidden="true" />
            <p className="text-[13px] text-ink-soft">
              Dad of three, which explains a lot.
            </p>
          </Reveal>
        </div>

        {/* Hairline rule between the two halves */}
        <div
          className="pointer-events-none absolute inset-y-8 left-[58.333%] hidden w-px bg-hairline lg:block"
          aria-hidden="true"
        />

        {/* ---------- Right: project explorer with in-place detail ---------- */}
        <div className="mt-8 min-h-0 lg:col-span-5 lg:mt-0 lg:pl-2">
          <ProjectExplorer />
        </div>

        {/* Mobile-only: contact sits below the project, so the first screen is
            intro + one project, and "where to find me" reads as the payoff. */}
        <Reveal delay={80} className="mt-8 flex flex-col gap-3 lg:hidden">
          <p className="text-eyebrow font-medium uppercase tracking-eyebrow text-ink-soft">
            Where to find me
          </p>
          <Socials />
          <p className="text-[13px] text-ink-soft">Dad of three, which explains a lot.</p>
        </Reveal>
      </main>

      <footer className="relative z-10 flex shrink-0 flex-col gap-5 border-t border-hairline px-5 py-5 md:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:py-4 xl:px-14">
        <CredentialLedger />

        <div className="flex flex-col gap-1.5 lg:items-end lg:text-right">
          <p className="text-[13px] text-ink-soft">
            <span className="text-ink">Now</span>
            <span className="mx-1.5 text-hairline">·</span>
            building {NOW.building}
            <span className="mx-1.5 text-hairline">·</span>
            <Link
              href={NEWSLETTER.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-0.5 text-ink-soft transition-colors duration-200 hover:text-ink lg:min-h-[28px]"
            >
              <span className="border-b border-transparent pb-0.5 group-hover:border-accent">
                {NEWSLETTER.name}
              </span>
              <ArrowUpRight className="h-3 w-3 -translate-y-px transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2.25} aria-hidden="true" />
            </Link>
          </p>
          <p className="text-[11.5px] text-ink-soft">
            Press <kbd className="rounded border border-hairline bg-surface-2 px-1 py-0.5 text-[10px] font-medium text-ink-soft">⌘K</kbd> to jump anywhere.
          </p>
        </div>
      </footer>
    </div>
  )
}
