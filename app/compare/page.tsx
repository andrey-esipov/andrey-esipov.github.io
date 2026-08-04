'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Monitor, Smartphone, Tablet } from 'lucide-react'
import { PERSON } from '@/lib/content'

/**
 * Side-by-side chooser for the three layout variants.
 *
 * Temporary scaffolding: once Andrey picks a direction, the winner gets
 * promoted to `/` and this route plus the losing variants come out.
 */

type Variant = {
  id: string
  route: string
  name: string
  concept: string
  description: string
  bets: ReadonlyArray<string>
}

const VARIANTS: ReadonlyArray<Variant> = [
  {
    id: 'v1',
    route: '/v1',
    name: 'Bento+',
    concept: 'The grid, with an opening and a close',
    description:
      'Keeps the bento as the centerpiece and gives it the hero band, credentials strip, and footer it never had.',
    bets: ['Familiar but finished', 'Most informative', 'Safest to ship'],
  },
  {
    id: 'v2',
    route: '/v2',
    name: 'One Screen',
    concept: 'Everything at once, no scrolling',
    description:
      'A single composed screen that fits the viewport. Depth lives in interaction rather than scroll.',
    bets: ['Most opinionated', 'Hardest to pull off', 'Best on a big display'],
  },
  {
    id: 'v3',
    route: '/v3',
    name: 'The Long Form',
    concept: 'A scrolling story',
    description:
      'Hero, work, projects, credentials, life, contact. Room to actually explain the things he has built.',
    bets: ['Most room for detail', 'Best for recruiters', 'Lives on pacing'],
  },
]

const DEVICES = [
  { id: 'desktop', label: 'Desktop', width: 1440, height: 900, Icon: Monitor },
  { id: 'tablet', label: 'Tablet', width: 834, height: 1112, Icon: Tablet },
  { id: 'mobile', label: 'Mobile', width: 390, height: 844, Icon: Smartphone },
] as const

type Device = (typeof DEVICES)[number]

/**
 * Renders a variant at its true device width inside an iframe, then scales the
 * whole frame down to fit the column. Scaling rather than resizing keeps each
 * variant's real breakpoints honest in the preview.
 */
function Preview({ route, name, device }: { route: string; name: string; device: Device }) {
  const holder = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.25)

  useEffect(() => {
    const node = holder.current
    if (!node) return
    const observer = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / device.width)
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [device.width])

  return (
    <div
      ref={holder}
      className="relative w-full overflow-hidden"
      style={{ height: device.height * scale }}
    >
      <iframe
        key={`${route}-${device.id}`}
        src={route}
        title={`${name} preview`}
        loading="lazy"
        tabIndex={-1}
        className="absolute left-0 top-0 origin-top-left border-0"
        style={{
          width: device.width,
          height: device.height,
          transform: `scale(${scale})`,
        }}
      />
    </div>
  )
}

export default function ComparePage() {
  const [deviceId, setDeviceId] = useState<Device['id']>('desktop')
  const device = DEVICES.find((d) => d.id === deviceId) ?? DEVICES[0]

  return (
    <main className="mx-auto w-full max-w-[1600px] px-5 py-10 md:px-8 lg:px-12">
      <header className="flex flex-col gap-6 border-b border-hairline/70 pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-eyebrow font-semibold uppercase text-ink-soft">
            Pick a direction
          </p>
          <h1 className="mt-3 font-serif text-display-sm text-ink">
            Three takes on {PERSON.firstName}&rsquo;s site
          </h1>
          <p className="mt-3 max-w-[54ch] text-[15px] leading-relaxed text-ink-soft">
            Each one is built out properly, not a mockup. Open them full-size, or
            scrub the previews below at three widths.
          </p>
        </div>

        <div
          role="group"
          aria-label="Preview width"
          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-hairline bg-surface p-1 shadow-pill"
        >
          {DEVICES.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setDeviceId(id)}
              aria-pressed={deviceId === id}
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors duration-200 ease-smooth ${
                deviceId === id ? 'bg-accent text-white' : 'text-ink-soft hover:text-ink'
              }`}
            >
              <Icon className="h-3.5 w-3.5" strokeWidth={2.25} />
              {label}
            </button>
          ))}
        </div>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {VARIANTS.map((v) => (
          <section key={v.id} className="flex flex-col">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="font-serif text-[26px] leading-none tracking-tight-display text-ink">
                {v.name}
              </h2>
              <Link
                href={v.route}
                className="inline-flex items-center gap-1 rounded-full border border-hairline bg-surface px-3 py-1.5 text-[12px] font-medium text-ink shadow-pill transition-colors duration-200 hover:bg-surface-2"
              >
                Open
                <ArrowUpRight className="h-3 w-3" strokeWidth={2.5} />
              </Link>
            </div>

            <p className="mt-1.5 font-serif italic text-[15px] text-accent">{v.concept}</p>
            <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink-soft">
              {v.description}
            </p>

            <ul className="mt-3 flex flex-wrap gap-1.5">
              {v.bets.map((bet) => (
                <li
                  key={bet}
                  className="rounded-full border border-hairline bg-surface-2 px-2.5 py-1 text-[11px] text-ink-soft"
                >
                  {bet}
                </li>
              ))}
            </ul>

            <div className="mt-5 overflow-hidden rounded-card border border-hairline/70 bg-surface-2 shadow-card">
              <Preview route={v.route} name={v.name} device={device} />
            </div>
          </section>
        ))}
      </div>

      <footer className="mt-12 border-t border-hairline/70 pt-6">
        <Link
          href="/"
          className="text-[13px] font-medium text-ink-soft underline-offset-4 transition-colors hover:text-ink hover:underline"
        >
          Back to the current site
        </Link>
      </footer>
    </main>
  )
}
