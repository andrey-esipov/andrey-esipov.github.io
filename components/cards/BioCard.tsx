'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState, type ComponentType } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Linkedin, Github, Mail } from 'lucide-react'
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

const ICONS: Record<string, ComponentType<{ className?: string }>> = {
  LinkedIn: Linkedin,
  GitHub: Github,
  X: XIcon,
  Email: Mail,
}

/** Social links that live on the bio card. Substack has its own tile. */
const BIO_SOCIALS = SOCIALS.filter((s) => s.label in ICONS)

export function BioCard() {
  const ref = useRef<HTMLDivElement>(null)
  const [hovering, setHovering] = useState(false)
  const [waving, setWaving] = useState(false)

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
      className="theme-transition perspective-container relative h-full overflow-hidden rounded-card border border-hairline/60 bg-surface shadow-card transition-[background-color,border-color] duration-[260ms] ease-smooth"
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
        className="relative flex h-full items-center gap-5 p-6 md:gap-6 md:p-7 lg:gap-7 lg:p-8"
      >
        {/* Avatar — click to wave */}
        <button
          type="button"
          onClick={triggerWave}
          aria-label="Wave hello"
          title="Wave hello"
          className="relative shrink-0 overflow-hidden rounded-full shadow-card outline-none ring-accent/40 focus-visible:ring-2"
          style={{
            transform: hovering ? 'translateZ(30px)' : 'translateZ(0)',
            transition: 'transform .35s cubic-bezier(.2,.7,.3,1)',
          }}
        >
          <Image
            src={PERSON.avatar}
            alt={`${PERSON.firstName}, illustrated portrait`}
            width={736}
            height={736}
            priority
            className={`h-[76px] w-[76px] object-cover object-top md:h-[92px] md:w-[92px] lg:h-[104px] lg:w-[104px] ${
              waving ? 'wave-once' : ''
            }`}
          />
        </button>

        {/* Name, brief, socials */}
        <div
          className="min-w-0 flex-1"
          style={{
            transform: hovering ? 'translateZ(18px)' : 'translateZ(0)',
            transition: 'transform .35s cubic-bezier(.2,.7,.3,1)',
          }}
        >
          <h1 className="font-serif text-[24px] leading-[1.12] tracking-tight-display text-ink md:text-[27px] lg:text-[30px]">
            I&rsquo;m <span className="italic text-accent">{PERSON.firstName}</span>
            <span className="text-ink-soft">, {PERSON.role.toLowerCase()} at </span>
            <span className="text-ink">{PERSON.company}</span>
            <span className="text-ink-soft">.</span>
          </h1>

          <p className="mt-2.5 max-w-[52ch] text-[13px] leading-[1.55] text-ink-soft md:text-[13.5px]">
            {PERSON.intro}
          </p>

          <div className="mt-4 flex items-center gap-2">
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
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-surface-2 text-ink-soft transition-[transform,background-color,color] duration-200 ease-smooth hover:-translate-y-0.5 hover:bg-accent hover:text-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
                >
                  <Icon className="h-4 w-4" />
                </Link>
              )
            })}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
