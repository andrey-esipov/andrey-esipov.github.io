'use client'

import { MapPin, TrendingUp, Timer, Gauge } from 'lucide-react'
import { Reveal } from '@/components/motion/Reveal'
import { RoutePolyline } from '@/components/visuals/RoutePolyline'
import { NOW, PERSON } from '@/lib/content'
import strava from '@/public/data/strava-latest.json'

type Activity = {
  name: string
  type: string
  distance_m: number
  moving_time_s: number
  total_elevation_gain_m: number
  start_date_local: string
  summary_polyline: string | null
}

const A = strava as Activity

function miles(m: number) {
  return m / 1609.34
}
function fmtDistance(m: number) {
  const mi = miles(m)
  return `${mi >= 10 ? mi.toFixed(1) : mi.toFixed(2)} mi`
}
function fmtPace(distance_m: number, moving_time_s: number) {
  const mi = miles(distance_m)
  if (mi === 0) return '–'
  const perMile = moving_time_s / 60 / mi
  const min = Math.floor(perMile)
  const sec = Math.round((perMile - min) * 60)
  return `${min}:${sec.toString().padStart(2, '0')}/mi`
}
function fmtElevation(m: number) {
  return `${Math.round(m * 3.28084).toLocaleString()} ft`
}
function fmtDuration(s: number) {
  const h = Math.floor(s / 3600)
  const min = Math.round((s % 3600) / 60)
  return h > 0 ? `${h}h ${min}m` : `${min}m`
}
function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

const NOW_ROWS = [
  { label: 'Building', value: NOW.building },
  { label: 'Reading', value: NOW.reading },
  { label: 'Listening', value: NOW.listening },
] as const

/** Chapter 06 — the life the work fits around. Split layout, real Strava data. */
export function Life() {
  const hasRoute = Boolean(A.summary_polyline)
  const stats = [
    { icon: Gauge, label: 'Distance', value: fmtDistance(A.distance_m) },
    { icon: Timer, label: 'Pace', value: fmtPace(A.distance_m, A.moving_time_s) },
    { icon: TrendingUp, label: 'Climb', value: fmtElevation(A.total_elevation_gain_m) },
    { icon: Timer, label: 'Moving', value: fmtDuration(A.moving_time_s) },
  ]

  return (
    <section
      id="life"
      aria-labelledby="life-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 sm:px-10 lg:py-32"
    >
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Narrative */}
        <div>
          <Reveal>
            <p className="text-eyebrow font-semibold uppercase tracking-eyebrow text-ink-soft">
              <span className="tabular-nums">06</span>
              <span className="ml-3">Off the clock</span>
            </p>
          </Reveal>
          <Reveal delay={80} className="mt-6">
            <h2
              id="life-heading"
              className="font-serif text-display-md leading-[1.0] tracking-tight-display text-ink"
            >
              Dad of three, and out the door early.
            </h2>
          </Reveal>
          <Reveal delay={120} className="mt-6 max-w-[46ch] space-y-5">
            <p className="text-[17px] leading-[1.7] text-ink-soft">
              Three kids set the schedule, which is why the training happens before anyone
              else is up. Long rides and runs around {PERSON.location}, logged without much
              ceremony.
            </p>
            <p className="text-[17px] leading-[1.7] text-ink-soft">
              That map is the last thing I actually did, pulled live from Strava. Not a stock
              route.
            </p>
          </Reveal>

          {/* Currently */}
          <Reveal delay={160} className="mt-10">
            <div className="rounded-card border border-hairline/60 bg-surface p-6 shadow-card">
              <p className="text-eyebrow font-semibold uppercase tracking-eyebrow text-ink-soft">
                Currently · {NOW.updated}
              </p>
              <dl className="mt-4 divide-y divide-hairline/70">
                {NOW_ROWS.map((r) => (
                  <div key={r.label} className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="text-[13px] text-ink-soft">{r.label}</dt>
                    <dd className="text-right font-serif text-[16px] tracking-tight-card text-ink">
                      {r.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        {/* Strava card */}
        <Reveal delay={100} variant="blur">
          <figure
            className="relative overflow-hidden rounded-card border border-hairline/60 shadow-lifted"
            style={{
              background:
                'linear-gradient(160deg, rgb(var(--sage)) 0%, rgb(var(--surface)) 55%, rgb(var(--sky) / 0.4) 100%)',
            }}
          >
            <div className="flex items-center justify-between px-6 pt-6">
              <span className="inline-flex items-center gap-1.5 rounded-pill border border-hairline bg-surface px-3 py-1 text-eyebrow font-semibold uppercase tracking-eyebrow text-ink-soft shadow-pill">
                <MapPin className="h-3 w-3 text-accent" strokeWidth={2.4} aria-hidden="true" />
                Last activity
              </span>
              <span className="rounded-pill border border-hairline bg-surface px-3 py-1 text-eyebrow font-semibold uppercase tracking-eyebrow text-ink-soft shadow-pill">
                {A.type}
              </span>
            </div>

            <div className="map-warmth px-4 py-2">
              {hasRoute ? (
                <RoutePolyline
                  encoded={A.summary_polyline as string}
                  width={520}
                  height={300}
                  className="h-auto w-full"
                />
              ) : (
                <div className="flex aspect-[520/300] items-center justify-center text-[14px] text-ink-soft">
                  Lacing up.
                </div>
              )}
            </div>

            <figcaption className="px-6 pb-6">
              <h3 className="font-serif text-[22px] leading-tight tracking-tight-card text-ink">
                {A.name}
              </h3>
              <p className="mt-1 text-[13px] text-ink-soft">{fmtDate(A.start_date_local)}</p>

              <dl className="mt-5 grid grid-cols-4 gap-3 border-t border-hairline/70 pt-5">
                {stats.map((s) => (
                  <div key={s.label} className="flex flex-col gap-1">
                    <dt className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-eyebrow text-ink-soft">
                      <s.icon className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                      {s.label}
                    </dt>
                    <dd className="font-serif text-[16px] tabular-nums tracking-tight-card text-ink sm:text-[18px]">
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
