'use client'

import { ArrowUpRight } from 'lucide-react'
import { SOCIALS } from '@/lib/content'

export function Socials({ className = '' }: { className?: string }) {
  return (
    <nav aria-label="Elsewhere" className={className}>
      <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
        {SOCIALS.map((social) => {
          const external = social.href.startsWith('http')
          return (
            <li key={social.label}>
              <a
                href={social.href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="group inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-0.5 text-[13px] font-medium text-ink-soft transition-colors duration-200 ease-smooth hover:text-ink lg:min-h-[28px] lg:justify-start"
              >
                <span className="border-b border-transparent pb-0.5 transition-colors duration-200 group-hover:border-accent">
                  {social.label}
                </span>
                <ArrowUpRight
                  className="h-3 w-3 -translate-y-px text-ink-soft transition-[transform,color] duration-200 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  strokeWidth={2.25}
                  aria-hidden="true"
                />
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
