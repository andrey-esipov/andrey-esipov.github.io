'use client'

import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { PROJECTS, type Project } from '@/lib/content'
import { Reveal } from '@/components/motion/Reveal'
import { Magnetic } from '@/components/motion/Magnetic'

type Shot = { src: string; alt: string }

const SHOTS: Record<string, [Shot, Shot]> = {
  rallo: [
    { src: '/rallo-today.jpg', alt: 'Rallo: today’s session summary' },
    { src: '/rallo-stats.jpg', alt: 'Rallo: weekly training load and on-court stats' },
  ],
  droplet: [
    { src: '/droplet-dashboard.jpg', alt: 'Droplet dashboard: this week’s watering, on target' },
    { src: '/droplet-savings.jpg', alt: 'Droplet savings: real dollars, right-sized to the weather' },
  ],
}

const TONE_BG: Record<Project['tone'], string> = {
  sky: 'bg-sky',
  butter: 'bg-butter',
  sage: 'bg-sage',
}

const RALLO = PROJECTS.find((p) => p.id === 'rallo')!
const DROPLET = PROJECTS.find((p) => p.id === 'droplet')!

function Phones({ shots, tone }: { shots: [Shot, Shot]; tone: Project['tone'] }) {
  return (
    <div
      className={`relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-card border border-hairline/60 shadow-card ${TONE_BG[tone]}`}
    >
      {/* Back phone */}
      <div className="absolute left-[14%] top-[16%] w-[42%] rotate-[-7deg]">
        <Image
          src={shots[1].src}
          alt={shots[1].alt}
          width={680}
          height={1478}
          className="h-auto w-full rounded-[1.4rem] border border-white/50 shadow-[0_18px_36px_rgb(var(--shadow-rgb)/0.22)]"
        />
      </div>
      {/* Front phone */}
      <div className="absolute bottom-[-6%] right-[13%] w-[46%] rotate-[5deg]">
        <Image
          src={shots[0].src}
          alt={shots[0].alt}
          width={680}
          height={1478}
          className="h-auto w-full rounded-[1.5rem] border border-white/50 shadow-[0_24px_44px_rgb(var(--shadow-rgb)/0.26)]"
        />
      </div>
    </div>
  )
}

function ProjectMoment({
  project,
  folio,
  reverse,
}: {
  project: Project
  folio: string
  reverse?: boolean
}) {
  const shots = SHOTS[project.id]
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Reveal
        variant="blur"
        className={reverse ? 'lg:order-2' : 'lg:order-1'}
      >
        <Phones shots={shots} tone={project.tone} />
      </Reveal>

      <div className={reverse ? 'lg:order-1' : 'lg:order-2'}>
        <Reveal>
          <p className="text-eyebrow font-semibold uppercase tracking-eyebrow text-ink-soft">
            <span className="tabular-nums">{folio}</span>
            <span className="ml-3">
              {project.kind} · {project.year}
            </span>
          </p>
        </Reveal>
        <Reveal delay={70} className="mt-4">
          <h3 className="font-serif text-display-sm leading-none tracking-tight-display text-ink">
            {project.name}
            <span className="text-accent">.</span>
          </h3>
        </Reveal>
        <Reveal delay={110} className="mt-4">
          <p className="max-w-[34ch] font-serif text-[22px] leading-[1.3] tracking-tight-card text-ink sm:text-[24px]">
            {project.tagline}
          </p>
        </Reveal>
        <Reveal delay={150} className="mt-5">
          <p className="max-w-[44ch] text-[16px] leading-[1.7] text-ink-soft">{project.blurb}</p>
        </Reveal>
        <Reveal delay={190} className="mt-7">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.tags.map((t) => (
              <span
                key={t}
                className="rounded-pill border border-hairline bg-surface px-3 py-1.5 text-[12px] font-medium text-ink-soft shadow-pill"
              >
                {t}
              </span>
            ))}
          </div>
        </Reveal>
        <Reveal delay={230} className="mt-8">
          <Magnetic strength={6} className="inline-block">
            <a
              href={project.href}
              className="group inline-flex items-center gap-2 text-[15px] font-medium text-ink"
            >
              <span className="border-b border-accent/40 pb-0.5 transition-colors duration-300 group-hover:border-accent">
                Look closer at {project.name}
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-accent transition-transform duration-300 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </a>
          </Magnetic>
        </Reveal>
      </div>
    </div>
  )
}

/** Chapter 04 — the things he built alone, each as its own moment. */
export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 sm:px-10 lg:py-32"
    >
      <Reveal>
        <p className="text-eyebrow font-semibold uppercase tracking-eyebrow text-ink-soft">
          <span className="tabular-nums">04</span>
          <span className="ml-3">Nights and weekends</span>
        </p>
      </Reveal>
      <Reveal delay={80} className="mt-6">
        <h2
          id="projects-heading"
          className="max-w-[19ch] font-serif text-display-md leading-[1.0] tracking-tight-display text-ink"
        >
          Two tools I wanted enough to build myself.
        </h2>
      </Reveal>

      <div className="mt-20 space-y-24 lg:mt-24 lg:space-y-32">
        <ProjectMoment project={RALLO} folio="04.1" />
        <ProjectMoment project={DROPLET} folio="04.2" reverse />
      </div>
    </section>
  )
}
