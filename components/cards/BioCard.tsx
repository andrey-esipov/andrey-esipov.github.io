'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState, type ComponentType } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Linkedin, Github, Mail, Sunrise, Sun, Sunset, Moon } from 'lucide-react'
import { PERSON, SOCIALS } from '@/lib/content'
import { useLocalTime, type DayPhase } from '@/components/motion/useLocalTime'
import { FOCUS_RING_SURFACE, TILE_INSTRUMENT, TILE_REST } from '@/components/ui/interaction'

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

const ICONS: Record<string, ComponentType<{ className?: string }>> = {
  LinkedIn: Linkedin,
  GitHub: Github,
  X: XIcon,
  Email: Mail,
}

const PHASE_ICON: Record<DayPhase, ComponentType<{ className?: string }>> = {
  sunrise: Sunrise,
  day: Sun,
  sunset: Sunset,
  night: Moon,
}

/** Social links that live on the bio card. Substack has its own tile. */
const BIO_SOCIALS = SOCIALS.filter((s) => s.label in ICONS)

export function BioCard() {
  const ref = useRef<HTMLDivElement>(null)
  const [hovering, setHovering] = useState(false)
  const [waving, setWaving] = useState(false)
  const { phase, phaseLabel, ready } = useLocalTime()
  const PhaseIcon = PHASE_ICON[phase]

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const xs = useSpring(x, { stiffness: 160, damping: 22 })
  const ys = useSpring(y, { stiffness: 160, damping: 22 })
  const rotateX = useTransform(ys, [-0.5, 0.5], ['2deg', '-2deg'])
  const rotateY = useTransform(xs, [-0.5, 0.5], ['-2deg', '2deg'])

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width - 0.5)
    y.set((e.clientY - r.top) / r.height - 0.5)
  }
  function handleLeave() {
    setHovering(false)
    x.set(0)
    y.set(0)
  }
  function triggerWave() {
    setWaving(true)
    window.setTimeout(() => setWaving(false), 850)
  }

  return (
    <div
      data-category="bio"
      className={`theme-transition perspective-container group relative h-full overflow-hidden rounded-card border border-hairline/60 bg-surface ${TILE_REST} ${TILE_INSTRUMENT}`}
    >
      {/* Warm corner glow */}
      <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-butter/40 blur-3xl" />

      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={handleLeave}
        style={{
          rotateX: hovering ? rotateX : 0,
          rotateY: hovering ? rotateY : 0,
          transformStyle: 'preserve-3d',
        }}
        /* Padding scale: every standard tile is p-5 (20px). The hero is the one
           deliberate exception, stepping 24px → 32px. It carries roughly three
           times the area of a standard tile, and holding it at 20px would read
           as cramped rather than as consistent. Two documented steps, not drift:
           `tile` = 20, `hero` = 24/32. Nothing else may introduce a third. */
        className="relative flex h-full items-center gap-5 p-6 md:gap-6 lg:gap-7 lg:p-8"
      >
        {/* Portrait — framed, click to wave, with a live day-phase badge */}
        <div
          className="relative shrink-0"
          style={{
            transform: hovering ? 'translateZ(30px)' : 'translateZ(0)',
            transition: 'transform .35s cubic-bezier(.2,.7,.3,1)',
          }}
        >
          {/* Backing plate — lifts the portrait off the surface */}
          <div className="pointer-events-none absolute -inset-1.5 rounded-full bg-surface-2 shadow-card ring-1 ring-hairline" />
          <div className="pointer-events-none absolute -inset-1.5 rounded-full bg-gradient-to-b from-butter/25 to-transparent" />

          <button
            type="button"
            onClick={triggerWave}
            aria-label="Wave hello"
            title="Wave hello"
            className="relative block overflow-hidden rounded-full shadow-card outline-none ring-1 ring-hairline focus-visible:ring-2 focus-visible:ring-accent-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <Image
              src={PERSON.avatarDisplay}
              alt={`${PERSON.firstName}, illustrated portrait`}
              width={320}
              height={320}
              priority
              className={`h-[76px] w-[76px] object-cover object-top md:h-[92px] md:w-[92px] lg:h-[104px] lg:w-[104px] ${
                waving ? 'wave-once' : ''
              }`}
            />
          </button>

          {/* Live day-phase badge — reflects the real hour in Nashville.
              Rendered only after hydration so it never flashes the wrong
              phase; absolutely positioned, so it costs no layout shift. */}
          {ready && (
            <span
              title={`Nashville, ${phaseLabel}`}
              className="absolute -bottom-1 -right-1 z-10 inline-flex h-7 w-7 items-center justify-center rounded-full border border-hairline bg-surface text-accent-ink shadow-floating"
            >
              <span className="absolute inset-0 rounded-full bg-accent/25 animate-breathe" />
              <PhaseIcon className="relative h-3.5 w-3.5" />
            </span>
          )}
        </div>

        {/* Name, brief, socials */}
        <div
          className="min-w-0 flex-1"
          style={{
            transform: hovering ? 'translateZ(18px)' : 'translateZ(0)',
            transition: 'transform .35s cubic-bezier(.2,.7,.3,1)',
          }}
        >
          <h1 className="font-serif text-[24px] leading-[1.12] tracking-tight-display text-ink md:text-[27px] lg:text-[30px]">
            I&rsquo;m <span className="italic text-accent-ink">{PERSON.firstName}</span>
            <span className="text-ink-soft">, {PERSON.role.toLowerCase()} at </span>
            <span className="text-ink">{PERSON.company}</span>
            <span className="text-ink-soft">.</span>
          </h1>

          <p className="mt-2.5 max-w-[52ch] text-lede text-ink-soft">
            {PERSON.intro}
          </p>

          {/* Where to find me — 44px targets, not an afterthought */}
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="text-eyebrow uppercase tracking-eyebrow text-ink-soft">
              Find me
            </span>
            <div className="flex items-center gap-1.5">
              {BIO_SOCIALS.map(({ label, href }) => {
                const Icon = ICONS[label]
                const external = href.startsWith('http')
                return (
                  <Link
                    key={label}
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    aria-label={label}
                    title={label}
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-surface-2 text-ink-soft transition-[transform,background-color,color] duration-200 ease-smooth hover:-translate-y-0.5 hover:bg-accent hover:text-on-accent ${FOCUS_RING_SURFACE}`}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
