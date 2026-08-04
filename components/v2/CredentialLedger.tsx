'use client'

import Image from 'next/image'
import { CREDENTIALS } from '@/lib/content'

export function CredentialLedger({ className = '' }: { className?: string }) {
  return (
    <section aria-label="Education" className={className}>
      <p className="mb-2.5 text-eyebrow font-medium uppercase tracking-eyebrow text-ink-soft">
        Studied at
      </p>
      <ul className="flex flex-col gap-x-8 gap-y-2.5 sm:flex-row sm:flex-wrap sm:items-center">
        {CREDENTIALS.map((c) => (
          <li key={c.school} className="group flex items-center gap-2.5">
            <span className="relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-hairline bg-surface">
              <Image
                src={c.logo}
                alt=""
                width={40}
                height={40}
                className="h-5 w-5 object-contain opacity-80 grayscale transition-[filter,opacity] duration-300 ease-smooth group-hover:opacity-100 group-hover:grayscale-0"
              />
            </span>
            <span className="min-w-0">
              <span className="flex items-baseline gap-1.5">
                <span className="text-[13.5px] font-medium leading-tight text-ink">{c.school}</span>
                {c.current ? (
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-label="current"
                  />
                ) : null}
                <span className="text-[11px] leading-tight text-ink-soft">{c.year}</span>
              </span>
              <span className="block text-[11.5px] leading-tight text-ink-soft">{c.detail}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
