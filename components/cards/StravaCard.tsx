'use client'

import { useEffect, useMemo, useState } from 'react'
import { Map } from 'pigeon-maps'
import { Activity, MountainSnow, Plus, Minus, LocateFixed } from 'lucide-react'
import { fitBoundsForRoute, MapPolylineOverlay } from '../visuals/MapPolylineOverlay'
import latest from '../../public/data/strava-latest.json'
import { LiveDot } from './live/LiveDot'
import { useElementSize } from './live/useElementSize'
import { mapFilterFor } from './live/mapSkin'
import { useTheme } from '@/components/ThemeProvider'
import { useMounted } from '@/components/detail/useMounted'
import { FOCUS_RING_SURFACE, TILE_INSTRUMENT } from '@/components/ui/interaction'

type StravaActivity = {
  name: string
  type: string
  distance_m: number
  moving_time_s: number
  total_elevation_gain_m: number
  start_date_local: string
  summary_polyline: string | null
}

const STALE_DAYS = 30
const FALLBACK_VIEWPORT = { w: 240, h: 240 }
const MIN_ZOOM = 2
const MAX_ZOOM = 18
// Slightly aggressive padding so the route is comfortably inside the
// tile no matter what the actual rendered size ends up being.
const FIT_PADDING = 0.16

function formatDistance(m: number): string {
  const miles = m / 1609.34
  return miles >= 10 ? `${miles.toFixed(1)} mi` : `${miles.toFixed(2)} mi`
}
function formatPace(distance_m: number, moving_time_s: number): string {
  if (distance_m === 0) return '–'
  const miles = distance_m / 1609.34
  const minPerMile = (moving_time_s / 60) / miles
  const min = Math.floor(minPerMile)
  const sec = Math.round((minPerMile - min) * 60)
  return `${min}:${sec.toString().padStart(2, '0')}/mi`
}
function formatElevation(m: number): string {
  return `${Math.round(m * 3.28084).toLocaleString('en-US')} ft`
}
function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'America/Chicago',
  })
}
/** Relative recency. `fresh` gates the live dot so we never imply freshness we
 *  don't have: a ride from three weeks ago gets a plain date, not a pulse. */
function relRide(iso: string): { label: string; fresh: boolean } {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000)
  if (Number.isNaN(days)) return { label: '', fresh: false }
  if (days <= 0) return { label: 'Today', fresh: true }
  if (days === 1) return { label: 'Yesterday', fresh: true }
  if (days < 14) return { label: `${days} days ago`, fresh: true }
  return { label: formatDate(iso), fresh: false }
}
function isStale(iso: string): boolean {
  const d = new Date(iso).getTime()
  const days = (Date.now() - d) / (1000 * 60 * 60 * 24)
  return Number.isNaN(days) || days > STALE_DAYS
}

function tileProvider(x: number, y: number, z: number): string {
  const s = 'abc'.charAt(Math.abs(x + y) % 3)
  // OpenStreetMap Standard — natively high-contrast roads and labels
  // so the route reads even on a small tile. No retina variant.
  return `https://${s}.tile.openstreetmap.org/${z}/${x}/${y}.png`
}

const cardClass =
  'group relative h-full overflow-hidden rounded-card border border-hairline/60 bg-sage shadow-card transition-[transform,box-shadow,background-color,border-color] duration-[260ms] ease-smooth theme-transition ' +
  TILE_INSTRUMENT

export function StravaCard() {
  const a = latest as StravaActivity
  // Every value below derived from the current time must be gated behind mount.
  // This is a static export: whatever renders on the server is frozen into the
  // HTML at build time and served for weeks. `isStale` and `relRide` both read
  // Date.now(), and they select *structure* (the fallback subtree, the live
  // dot), so letting them run during prerender guarantees a hydration mismatch
  // once the build date and the visit date diverge. Assume fresh until mounted,
  // then let the real clock decide.
  const mounted = useMounted()
  const stale = mounted && (!a?.start_date_local || isStale(a.start_date_local))
  const { theme } = useTheme()

  // Track the live container size so the map is re-told its pixel dimensions
  // when the grid recomposes (pigeon-maps only re-measures on window resize),
  // and so the polyline overlay and the initial fit match the real tile size.
  const [containerRef, size] = useElementSize<HTMLDivElement>(FALLBACK_VIEWPORT)
  const [center, setCenter] = useState<[number, number] | null>(null)
  const [zoom, setZoom] = useState<number | null>(null)

  const initialFit = useMemo(() => {
    if (stale || !a.summary_polyline) return null
    return fitBoundsForRoute(a.summary_polyline, size, FIT_PADDING)
  }, [a.summary_polyline, size, stale])

  // Reframe to the route whenever the container resizes. `initialFit` is
  // recomputed from `size`, so this fires on mount and every time the grid
  // recomposes the cell, keeping the ride centred instead of drifting.
  useEffect(() => {
    if (!initialFit) return
    setCenter(initialFit.center)
    setZoom(initialFit.zoom)
  }, [initialFit])

  if (stale || !a.summary_polyline || !initialFit) {
    const lastSeen =
      a?.start_date_local && !Number.isNaN(new Date(a.start_date_local).getTime())
        ? formatDate(a.start_date_local)
        : null
    return (
      <div className={`${cardClass} p-5`} data-category="activity">
        <div className="flex h-full flex-col">
          <p className="text-eyebrow uppercase tracking-eyebrow text-ink-soft">
            Latest ride
          </p>
          <h3 className="mt-1 font-serif text-[18px] leading-tight tracking-tight-card text-ink">
            No ride this week.
          </h3>
          <p className="mt-auto text-body-sm text-ink-soft">
            {lastSeen ? `Last one logged ${lastSeen}.` : 'Back on the bike soon.'}
          </p>
        </div>
      </div>
    )
  }

  const rel = mounted
    ? relRide(a.start_date_local)
    : { label: '', fresh: false }

  return (
    <div ref={containerRef} className={cardClass} data-category="activity">
      <div
        className="absolute inset-0 transition-[filter] duration-[260ms] ease-smooth"
        style={{ filter: mapFilterFor(theme) }}
      >
        <Map
          provider={tileProvider}
          center={center ?? initialFit.center}
          zoom={zoom ?? initialFit.zoom}
          width={size.w}
          height={size.h}
          minZoom={MIN_ZOOM}
          maxZoom={MAX_ZOOM}
          attribution={false}
          metaWheelZoom
          metaWheelZoomWarning="Use ⌘ + scroll to zoom"
          twoFingerDrag
          onBoundsChanged={({ center: c, zoom: z }) => {
            setCenter([c[0], c[1]])
            setZoom(z)
          }}
        />
      </div>

      {/* Polyline uses the same live size as the tile, so it never
          stretches against the map underneath. */}
      <div className="pointer-events-none absolute inset-0">
        <MapPolylineOverlay
          encoded={a.summary_polyline}
          center={center ?? initialFit.center}
          zoom={zoom ?? initialFit.zoom}
          width={size.w}
          height={size.h}
          className="h-full w-full"
        />
      </div>

      {/* Top-left chip — live dot when the ride is genuinely recent */}
      <div className="pointer-events-none absolute left-3 top-3 z-20 inline-flex items-center h-[20px] gap-1.5 rounded-full border border-hairline bg-surface px-2 shadow-floating">
        {rel.fresh && <LiveDot />}
        <h2 className="text-eyebrow uppercase tracking-eyebrow text-ink-soft">
          Latest ride
        </h2>
      </div>

      {/* Top-right activity badge */}
      <span className="pointer-events-none absolute right-3 top-3 z-20 inline-flex items-center h-[20px] gap-1 rounded-full border border-hairline bg-surface px-2 text-eyebrow uppercase tracking-eyebrow text-ink-soft shadow-floating">
        <Activity className="h-2.5 w-2.5" strokeWidth={2.4} />
        {a.type}
      </span>

      {/* Zoom + recenter — bottom-right */}
      <div className="absolute right-3 top-12 z-20 flex flex-col gap-1">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min((z ?? initialFit.zoom) + 1, MAX_ZOOM))}
          aria-label="Zoom in"
          className={`relative inline-flex h-7 w-7 items-center justify-center rounded-full border border-hairline bg-surface text-ink shadow-floating transition-colors duration-200 before:absolute before:-inset-2 before:content-[''] hover:bg-surface-2 ${FOCUS_RING_SURFACE}`}
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={2.4} />
        </button>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max((z ?? initialFit.zoom) - 1, MIN_ZOOM))}
          aria-label="Zoom out"
          className={`relative inline-flex h-7 w-7 items-center justify-center rounded-full border border-hairline bg-surface text-ink shadow-floating transition-colors duration-200 before:absolute before:-inset-2 before:content-[''] hover:bg-surface-2 ${FOCUS_RING_SURFACE}`}
        >
          <Minus className="h-3.5 w-3.5" strokeWidth={2.4} />
        </button>
        <button
          type="button"
          onClick={() => {
            setCenter(initialFit.center)
            setZoom(initialFit.zoom)
          }}
          aria-label="Recenter on route"
          className={`relative inline-flex h-7 w-7 items-center justify-center rounded-full border border-hairline bg-surface text-ink-soft shadow-floating transition-colors duration-200 before:absolute before:-inset-2 before:content-[''] hover:bg-surface-2 hover:text-ink ${FOCUS_RING_SURFACE}`}
        >
          <LocateFixed className="h-3.5 w-3.5" strokeWidth={2.4} />
        </button>
      </div>

      {/* Bottom stats chip — activity name, recency, and inline stats */}
      <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 rounded-xl border border-hairline bg-surface px-3 py-2 shadow-floating">
        <div className="flex items-baseline justify-between gap-2">
          <p className="line-clamp-1 font-serif text-body leading-none tracking-tight-card text-ink">
            {a.name}
          </p>
          <span className="shrink-0 text-[11.5px] font-medium leading-none text-ink-soft">
            {rel.label}
          </span>
        </div>
        <div className="mt-1.5 flex items-center gap-2 text-[11.5px] text-ink-soft">
          <span className="font-serif text-body-sm leading-none tabular-nums text-ink">
            {formatDistance(a.distance_m)}
          </span>
          <span className="h-0.5 w-0.5 shrink-0 rounded-full bg-ink-soft" aria-hidden />
          <span className="tabular-nums">{formatPace(a.distance_m, a.moving_time_s)}</span>
          <span className="h-0.5 w-0.5 shrink-0 rounded-full bg-ink-soft" aria-hidden />
          <span className="inline-flex items-center gap-0.5">
            <MountainSnow className="h-2.5 w-2.5" strokeWidth={2.4} />
            <span className="tabular-nums">{formatElevation(a.total_elevation_gain_m)}</span>
          </span>
        </div>
      </div>
    </div>
  )
}
