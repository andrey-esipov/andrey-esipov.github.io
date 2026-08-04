'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { PROJECTS, type Project } from '@/lib/content'
import { PROJECT_MEDIA, toneClass } from './projects'

const EASE = [0.16, 1, 0.3, 1] as const

/**
 * The detail stage. Content swaps in place (no navigation) when a different
 * project is selected, on both desktop (hover/focus the index) and mobile
 * (tap the segmented selector). `wrapperClassName` lets the desktop instance
 * fill the remaining column height while the mobile instance stays fixed.
 */
function Stage({
  selected,
  reduce,
  wrapperClassName,
  imageClassName,
}: {
  selected: Project
  reduce: boolean | null
  wrapperClassName: string
  imageClassName: string
}) {
  const media = PROJECT_MEDIA[selected.id]

  return (
    <div
      className={`relative min-h-0 overflow-hidden rounded-card border border-hairline bg-surface shadow-card ${wrapperClassName}`}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={selected.id}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: 0.28, ease: EASE }}
          className="flex h-full flex-col"
        >
          <div className={`relative overflow-hidden bg-surface-2 ${imageClassName}`}>
            {media.orientation === 'landscape' ? (
              <Image
                src={media.image}
                alt={`${selected.name} interface`}
                fill
                sizes="480px"
                style={{ objectPosition: media.objectPosition }}
                className="object-cover"
              />
            ) : (
              <>
                <div
                  className={`absolute inset-0 opacity-30 ${toneClass(selected.tone)}`}
                  aria-hidden="true"
                />
                <div className="absolute inset-0 flex items-center justify-center p-3.5">
                  <div className="relative h-full aspect-[9/19.2] overflow-hidden rounded-[1.4rem] shadow-lifted ring-1 ring-black/10">
                    <Image
                      src={media.image}
                      alt={`${selected.name} app`}
                      fill
                      sizes="170px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </>
            )}
            {media.orientation === 'landscape' && (
              <div
                className={`pointer-events-none absolute inset-0 opacity-20 mix-blend-multiply ${toneClass(
                  selected.tone,
                )}`}
                aria-hidden="true"
              />
            )}
            <span className="absolute left-3 top-3 rounded-full bg-surface/85 px-2 py-1 text-[10px] font-medium uppercase tracking-eyebrow text-ink shadow-pill backdrop-blur-md">
              {selected.kind}
            </span>
            <span className="absolute right-3 top-3 rounded-full bg-surface/85 px-2 py-1 text-[10px] font-medium text-ink-soft shadow-pill backdrop-blur-md">
              {selected.year}
            </span>
          </div>

          <div className="shrink-0 border-t border-hairline p-4">
            <p className="font-serif text-[17px] leading-snug tracking-tight-display text-ink">
              {selected.tagline}
            </p>
            <p className="mt-2 text-[13px] leading-[1.55] text-ink-soft">{selected.blurb}</p>
            <div className="mt-4 flex items-end justify-between gap-3">
              <ul className="flex flex-wrap gap-1.5">
                {selected.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-hairline bg-surface-2 px-2 py-0.5 text-[10.5px] font-medium text-ink-soft"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <Link
                href={selected.href}
                className="group inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-full bg-ink px-4 text-[12px] font-medium text-bg transition-colors duration-200 ease-smooth hover:bg-accent"
              >
                Open
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2.25}
                />
              </Link>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export function ProjectExplorer() {
  const [selectedId, setSelectedId] = useState(PROJECTS[0].id)
  const reduce = useReducedMotion()

  const selected = PROJECTS.find((p) => p.id === selectedId) ?? PROJECTS[0]

  return (
    <section aria-label="Selected work" className="flex h-full min-h-0 flex-col">
      <div className="mb-1 flex items-baseline justify-between">
        <h2 className="text-eyebrow font-medium uppercase tracking-eyebrow text-ink-soft">
          Selected work
        </h2>
        <span className="text-[11px] tabular-nums text-ink-soft">
          {String(PROJECTS.length).padStart(2, '0')} projects
        </span>
      </div>

      {/* ---- Desktop: index list + a stage that swaps in place on hover/focus ---- */}
      <div className="hidden min-h-0 flex-1 flex-col lg:flex">
        <ul className="shrink-0">
          {PROJECTS.map((project, i) => {
            const active = project.id === selectedId
            return (
              <li key={project.id}>
                <Link
                  href={project.href}
                  onMouseEnter={() => setSelectedId(project.id)}
                  onFocus={() => setSelectedId(project.id)}
                  aria-current={active ? 'true' : undefined}
                  className="group grid grid-cols-[auto_1fr_auto] items-center gap-3.5 border-t border-hairline py-2.5 transition-colors duration-200 ease-smooth"
                >
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold tabular-nums transition-colors duration-300 ease-smooth ${
                      active ? 'bg-accent text-surface' : 'bg-surface-2 text-ink-soft'
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <span className="min-w-0">
                    <span className="flex items-center gap-2">
                      <span
                        className={`font-serif text-[19px] leading-none tracking-tight-display transition-colors duration-200 ${
                          active ? 'text-accent' : 'text-ink'
                        }`}
                      >
                        {project.name}
                      </span>
                      <span className="rounded-full border border-hairline bg-surface px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-eyebrow text-ink-soft">
                        {PROJECT_MEDIA[project.id].badge}
                      </span>
                    </span>
                    <span className="mt-1 block truncate text-[12.5px] leading-tight text-ink-soft">
                      {project.tagline}
                    </span>
                  </span>

                  <ArrowUpRight
                    className={`h-4 w-4 transition-[color,transform] duration-200 ease-smooth ${
                      active
                        ? 'text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                        : 'text-ink-soft'
                    }`}
                    strokeWidth={2.25}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            )
          })}
        </ul>

        <Stage
          selected={selected}
          reduce={reduce}
          wrapperClassName="mt-3 flex-1"
          imageClassName="min-h-[130px] flex-1 shrink"
        />
      </div>

      {/* ---- Mobile / tablet: a segmented selector drives the same in-place
             swap, so "one screen" carries down: intro + one project first,
             the rest are one tap away. ---- */}
      <div className="lg:hidden">
        <div
          role="group"
          aria-label="Select a project"
          className="mt-2 grid grid-cols-3 gap-1 rounded-full border border-hairline bg-surface-2/60 p-1"
        >
          {PROJECTS.map((project) => {
            const active = project.id === selectedId
            return (
              <button
                key={project.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedId(project.id)}
                className={`flex min-h-[44px] items-center justify-center rounded-full px-2 text-[13px] font-medium transition-colors duration-200 ease-smooth ${
                  active ? 'bg-surface text-ink shadow-pill' : 'text-ink-soft hover:text-ink'
                }`}
              >
                {project.name}
              </button>
            )
          })}
        </div>

        <Stage
          selected={selected}
          reduce={reduce}
          wrapperClassName="mt-3"
          imageClassName="h-[210px]"
        />

        <p className="mt-2.5 text-center text-[12px] text-ink-soft">
          Tap a name to switch. {String(PROJECTS.length).padStart(2, '0')} projects, one screen.
        </p>
      </div>
    </section>
  )
}
