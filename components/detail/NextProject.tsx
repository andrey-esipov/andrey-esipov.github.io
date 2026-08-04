import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PROJECTS } from '@/lib/content'

type NextProjectProps = {
  /** id of the current project; the next one in the PROJECTS loop is shown. */
  currentId: string
}

/**
 * Foot-of-page navigation that turns the three detail pages into a loop. Derives
 * the next project from PROJECTS so order stays in one place.
 */
export function NextProject({ currentId }: NextProjectProps) {
  const index = PROJECTS.findIndex((p) => p.id === currentId)
  const next = PROJECTS[(index + 1) % PROJECTS.length]

  return (
    <Link
      href={next.href}
      className="group block rounded-card border border-hairline bg-surface p-7 shadow-card transition-all duration-300 ease-smooth hover:-translate-y-1 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg md:p-9"
    >
      <p className="text-eyebrow uppercase tracking-eyebrow text-ink-soft">
        Next · {next.kind}
      </p>
      <div className="mt-3 flex items-end justify-between gap-6">
        <div>
          <p className="font-serif text-display-sm tracking-tight-display text-ink">
            {next.name}
          </p>
          <p className="mt-1 max-w-[42ch] text-[15px] leading-snug text-ink-soft md:text-base">
            {next.tagline}
          </p>
        </div>
        <span className="mb-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface-2 text-ink transition-all duration-300 ease-smooth group-hover:translate-x-1 group-hover:bg-accent group-hover:text-white">
          <ArrowRight className="h-5 w-5" strokeWidth={2} />
        </span>
      </div>
    </Link>
  )
}
