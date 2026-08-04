'use client'

import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { PROJECTS } from '@/lib/content'
import { Reveal } from '@/components/motion/Reveal'
import { Magnetic } from '@/components/motion/Magnetic'

const WORK = PROJECTS.find((p) => p.id === 'work')!
const PLATFORMS = ['Windows', 'macOS', 'iOS', 'Android', 'Web'] as const

/** Chapter 03 — the day job, told as a scale story. Full-bleed, sky-tinted. */
export function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative scroll-mt-24 overflow-hidden py-24 lg:py-36"
      style={{
        background:
          'linear-gradient(180deg, rgb(var(--surface-2)) 0%, rgb(var(--sky) / 0.28) 60%, rgb(var(--bg)) 100%)',
      }}
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-eyebrow font-semibold uppercase tracking-eyebrow text-ink-soft">
                <span className="tabular-nums">03</span>
                <span className="ml-3">The day job · {WORK.kind}</span>
              </p>
            </Reveal>
            <Reveal delay={80} className="mt-6">
              <h2
                id="work-heading"
                className="font-serif text-display-md leading-[1.0] tracking-tight-display text-ink"
              >
                {WORK.tagline}
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={140}>
              <p className="max-w-[42ch] text-[17px] leading-[1.7] text-ink-soft">{WORK.blurb}</p>
            </Reveal>
          </div>
        </div>

        {/* Layered imagery */}
        <Reveal delay={120} variant="blur" className="mt-14">
          <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-12">
            <figure className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-card border border-hairline/60 shadow-lifted lg:col-span-8 lg:aspect-[16/8]">
              <Image
                src="/onedrive-hero-blog.jpg"
                alt="OneDrive product visual"
                fill
                sizes="(min-width: 1024px) 760px, 100vw"
                className="object-cover"
              />
            </figure>
            <figure className="relative aspect-[3/4] overflow-hidden rounded-card border border-hairline/60 shadow-card lg:col-span-4 lg:aspect-auto">
              <Image
                src="/onedrive-home.jpg"
                alt="OneDrive home: For you and Recent files"
                fill
                sizes="(min-width: 1024px) 360px, 50vw"
                className="object-cover object-top"
              />
            </figure>
            {[
              { src: '/od1.jpg', alt: 'OneDrive on a laptop' },
              { src: '/od2.jpg', alt: 'OneDrive cloud illustration' },
              { src: '/od3.jpg', alt: 'OneDrive Photos on mobile' },
            ].map((img) => (
              <figure
                key={img.src}
                className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-card border border-hairline/60 shadow-card sm:col-span-1 lg:col-span-4"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </figure>
            ))}
          </div>
        </Reveal>

        {/* Platform strip — the actual reach of the sync engine */}
        <Reveal delay={80} className="mt-14">
          <div className="flex flex-col gap-6 border-t border-hairline/70 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[26ch] text-[14px] leading-relaxed text-ink-soft">
              One sync engine, five places your files live.
            </p>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {PLATFORMS.map((p) => (
                <li
                  key={p}
                  className="font-serif text-[22px] tracking-tight-card text-ink sm:text-[26px]"
                >
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={120} className="mt-10">
          <Magnetic strength={6} className="inline-block">
            <a
              href={WORK.href}
              className="group inline-flex items-center gap-2 rounded-pill border border-hairline bg-surface px-5 py-3 text-[14px] font-medium text-ink shadow-pill transition-[transform,border-color] duration-300 ease-smooth hover:-translate-y-0.5 hover:border-accent/40"
            >
              See the OneDrive story
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </a>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  )
}
