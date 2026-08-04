'use client'

import { useEffect, useRef, useState } from 'react'
import { ChevronUp } from 'lucide-react'
import { CHAPTERS } from './chapters'

/**
 * Persistent wayfinding. On desktop it's a vertical rail of folios pinned to the
 * right edge; the active chapter expands to show its label and a filled tick.
 *
 * On small screens the rail is useless (no room for labels, sub-44px targets),
 * so it becomes a labeled control docked to the bottom: a pill that names the
 * current chapter and its progress, and taps open a menu of every section with
 * real 44px touch targets. It stays out of the way during the hero.
 *
 * Active tracking uses one IntersectionObserver over the section anchors, so it
 * costs nothing on scroll and needs no wheel listeners.
 */
export function ChapterRail() {
  const [active, setActive] = useState(CHAPTERS[0].id)
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState(false)
  const mobileRef = useRef<HTMLDivElement>(null)

  const activeChapter = CHAPTERS.find((c) => c.id === active) ?? CHAPTERS[0]
  const inHero = active === CHAPTERS[0].id

  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    )

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] },
    )
    sections.forEach((s) => observer.observe(s))

    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight
        setProgress(scrollable > 0 ? window.scrollY / scrollable : 0)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  // Close the mobile menu on Escape or an outside tap.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onPointer = (e: PointerEvent) => {
      if (mobileRef.current && !mobileRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  function jump(id: string) {
    const el = document.getElementById(id)
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <>
      {/* Desktop: right-edge chapter rail */}
      <nav
        aria-label="Chapters"
        className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 lg:block xl:right-9"
      >
        <ul className="flex flex-col items-end gap-1.5">
          {CHAPTERS.map((c) => {
            const isActive = c.id === active
            return (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => jump(c.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className="group flex items-center justify-end gap-3 rounded-pill py-1.5 pl-3 pr-1 text-right"
                >
                  <span
                    className={`text-eyebrow font-semibold uppercase tracking-eyebrow transition-all duration-400 ease-smooth ${
                      isActive
                        ? 'translate-x-0 text-ink opacity-100'
                        : 'translate-x-1 text-ink-soft opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                    }`}
                  >
                    <span className="tabular-nums text-ink-soft">{c.folio}</span>
                    <span className="ml-2">{c.label}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`block rounded-full transition-all duration-400 ease-expo ${
                      isActive
                        ? 'h-2.5 w-2.5 bg-accent shadow-[0_0_0_4px_rgb(var(--accent)/0.16)]'
                        : 'h-1.5 w-1.5 bg-ink-soft/40 group-hover:bg-ink-soft'
                    }`}
                  />
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Mobile / tablet: labeled bottom control. Hidden through the hero. */}
      <div
        ref={mobileRef}
        className={`fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 transition-all duration-500 ease-smooth lg:hidden ${
          inHero && !open ? 'pointer-events-none translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <div className="relative">
          {open && (
            <nav
              id="v3-chapter-menu"
              aria-label="Chapters"
              className="absolute bottom-full left-1/2 mb-3 w-[248px] -translate-x-1/2 rounded-card border border-hairline bg-surface p-1.5 shadow-floating"
            >
              {CHAPTERS.map((c) => {
                const isActive = c.id === active
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      jump(c.id)
                      setOpen(false)
                    }}
                    aria-current={isActive ? 'true' : undefined}
                    className={`flex min-h-[44px] w-full items-center gap-3 rounded-2xl px-3 text-left transition-colors duration-200 ${
                      isActive ? 'bg-ink/[0.06]' : 'active:bg-ink/[0.04]'
                    }`}
                  >
                    <span className="w-6 text-eyebrow font-semibold uppercase tracking-eyebrow tabular-nums text-ink-soft">
                      {c.folio}
                    </span>
                    <span
                      className={`text-[15px] text-ink ${isActive ? 'font-semibold' : 'font-medium'}`}
                    >
                      {c.label}
                    </span>
                    {isActive && (
                      <span className="ml-auto h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                    )}
                  </button>
                )
              })}
            </nav>
          )}

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="v3-chapter-menu"
            aria-label={`Section ${activeChapter.folio}, ${activeChapter.label}. Open chapter menu.`}
            className="flex min-h-[48px] items-center gap-3 rounded-pill border border-hairline bg-surface/90 pl-4 pr-3.5 shadow-floating backdrop-blur transition-transform duration-300 ease-smooth active:scale-[0.98]"
          >
            <span className="text-eyebrow font-semibold uppercase tracking-eyebrow tabular-nums text-ink-soft">
              {activeChapter.folio}
            </span>
            <span className="text-[14px] font-medium text-ink">{activeChapter.label}</span>
            <span
              aria-hidden="true"
              className="relative h-1 w-8 overflow-hidden rounded-full bg-ink-soft/25"
            >
              <span
                className="absolute inset-y-0 left-0 rounded-full bg-accent transition-[width] duration-150 ease-smooth"
                style={{ width: `${Math.max(progress * 100, 5)}%` }}
              />
            </span>
            <ChevronUp
              className={`h-4 w-4 text-ink-soft transition-transform duration-300 ease-smooth ${
                open ? 'rotate-180' : ''
              }`}
              strokeWidth={2}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </>
  )
}
