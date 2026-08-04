'use client'

import { useEffect, useState } from 'react'
import { PERSON } from '@/lib/content'

/** Slim, mostly-invisible top bar. Provides the header landmark + a monogram
 *  home affordance that firms up once you scroll off the hero. */
export function Header() {
  const [lifted, setLifted] = useState(false)

  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-30">
      <div
        className={`transition-colors duration-400 ease-smooth ${
          lifted ? 'border-b border-hairline/60 bg-bg/80 backdrop-blur-md' : 'border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5 sm:px-10">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-[13px] font-semibold tracking-tight-card text-ink"
            aria-label={`${PERSON.fullName}, back to top`}
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-hairline bg-surface font-serif text-[13px] shadow-pill">
              AE
            </span>
            <span className={`transition-opacity duration-400 ${lifted ? 'opacity-100' : 'opacity-0'}`}>
              {PERSON.fullName}
            </span>
          </a>
          <a
            href="#contact"
            className="rounded-pill border border-hairline bg-surface/70 px-3.5 py-1.5 text-[12px] font-medium text-ink-soft shadow-pill backdrop-blur transition-colors duration-300 hover:text-ink"
          >
            Contact
          </a>
        </div>
      </div>
    </header>
  )
}
