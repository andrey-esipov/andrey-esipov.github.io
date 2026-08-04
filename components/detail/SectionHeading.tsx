import type { ReactNode } from 'react'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  lead?: ReactNode
  className?: string
}

/**
 * Consistent section hierarchy across the three case studies: an eyebrow label,
 * a serif h2, and an optional lead paragraph held to a readable measure.
 */
export function SectionHeading({ eyebrow, title, lead, className = '' }: SectionHeadingProps) {
  return (
    <div className={className}>
      <p className="text-eyebrow uppercase tracking-eyebrow text-ink-soft">{eyebrow}</p>
      <h2 className="mt-3 font-serif text-display-sm tracking-tight-display text-ink">{title}</h2>
      {lead ? (
        <p className="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-ink-soft md:text-base">
          {lead}
        </p>
      ) : null}
    </div>
  )
}
