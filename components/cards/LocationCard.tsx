'use client'

import { useEffect, useState } from 'react'
import { Map, Marker } from 'pigeon-maps'
import { Plus, Minus, LocateFixed } from 'lucide-react'
import { useLocalTime } from '@/components/motion/useLocalTime'
import { useTheme } from '@/components/ThemeProvider'
import { LiveDot } from './live/LiveDot'
import { useElementSize } from './live/useElementSize'
import { mapFilterFor } from './live/mapSkin'
import { FOCUS_RING_SURFACE, TILE_INSTRUMENT } from '@/components/ui/interaction'

const NASHVILLE: [number, number] = [36.1627, -86.7816]
const MIN_ZOOM = 4
const MAX_ZOOM = 17
const DEFAULT_ZOOM = 9

function tileProvider(x: number, y: number, z: number): string {
  const s = 'abc'.charAt(Math.abs(x + y) % 3)
  // OpenStreetMap Standard — high-contrast roads + clear labels.
  return `https://${s}.tile.openstreetmap.org/${z}/${x}/${y}.png`
}

function MarkerPin() {
  return (
    <div className="relative flex h-7 w-7 items-center justify-center">
      <span className="absolute h-7 w-7 rounded-full bg-accent/35 pulse-soft" />
      <span className="absolute h-4 w-4 rounded-full bg-accent/70" />
      <span className="relative h-2 w-2 rounded-full bg-surface ring-2 ring-accent shadow-pill" />
    </div>
  )
}

export function LocationCard() {
  const [zoom, setZoom] = useState(DEFAULT_ZOOM)
  const [center, setCenter] = useState<[number, number]>(NASHVILLE)
  const { time, phaseLabel, ready } = useLocalTime()
  const { theme } = useTheme()

  // Feed the map its live pixel size so it re-tiles when the grid recomposes
  // (filtering to Activity grows this cell from ~277x210 to ~620x430).
  const [containerRef, size] = useElementSize<HTMLDivElement>({ w: 240, h: 240 })

  // Reframe on Nashville whenever the container resizes, so the marker stays
  // centred instead of sliding toward a corner as the cell grows.
  useEffect(() => {
    setCenter(NASHVILLE)
    setZoom(DEFAULT_ZOOM)
  }, [size])

  function recenter() {
    setCenter(NASHVILLE)
    setZoom(DEFAULT_ZOOM)
  }

  return (
    <div
      ref={containerRef}
      data-category="activity"
      className={`group relative h-full overflow-hidden rounded-card border border-hairline/60 bg-blush shadow-card transition-[transform,box-shadow,background-color,border-color] duration-[260ms] ease-smooth theme-transition ${TILE_INSTRUMENT}`}
    >
      <div
        className="absolute inset-0 transition-[filter] duration-[260ms] ease-smooth"
        style={{ filter: mapFilterFor(theme) }}
      >
        <Map
          provider={tileProvider}
          center={center}
          zoom={zoom}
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
        >
          <Marker anchor={NASHVILLE} width={28} offset={[14, 14]}>
            <MarkerPin />
          </Marker>
        </Map>
      </div>

      {/* Floating label chip — top-left. Carries the live local time so the
          card reads as a real place with a real clock, not a static pin. */}
      <div className="pointer-events-none absolute left-3 top-3 z-20 rounded-xl border border-hairline bg-surface px-3 py-2 shadow-floating">
        <p className="text-eyebrow uppercase tracking-eyebrow text-ink-soft">
          Based in
        </p>
        <h2 className="mt-0.5 font-serif text-[16px] leading-[1.05] tracking-tight-card text-ink md:text-[17px]">
          Nashville,&nbsp;TN.
        </h2>
        <div className="mt-1.5 flex h-3 items-center gap-1.5">
          <LiveDot />
          {ready ? (
            <p className="text-body-sm leading-none text-ink-soft">
              <span className="tabular-nums text-ink">{time}</span> · {phaseLabel}
            </p>
          ) : (
            <span className="h-2 w-20 rounded-full bg-hairline" aria-hidden="true" />
          )}
        </div>
      </div>

      {/* Recenter now lives in the zoom cluster, matching the ride map. */}

      {/* Zoom + recenter — bottom-right. Same control cluster as the ride map:
          three 28px circles. The visible pill stays small so it does not crowd
          the map, but `before:-inset-2` grows the hit area to the 44px a thumb
          actually needs. */}
      <div className="absolute bottom-3 right-3 z-20 flex flex-col gap-1">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(z + 1, MAX_ZOOM))}
          aria-label="Zoom in"
          className={`relative inline-flex h-7 w-7 items-center justify-center rounded-full border border-hairline bg-surface text-ink shadow-floating transition-colors duration-200 before:absolute before:-inset-2 before:content-[''] hover:bg-surface-2 ${FOCUS_RING_SURFACE}`}
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={2.4} />
        </button>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(z - 1, MIN_ZOOM))}
          aria-label="Zoom out"
          className={`relative inline-flex h-7 w-7 items-center justify-center rounded-full border border-hairline bg-surface text-ink shadow-floating transition-colors duration-200 before:absolute before:-inset-2 before:content-[''] hover:bg-surface-2 ${FOCUS_RING_SURFACE}`}
        >
          <Minus className="h-3.5 w-3.5" strokeWidth={2.4} />
        </button>
        <button
          type="button"
          onClick={recenter}
          aria-label="Recenter on Nashville"
          className={`relative inline-flex h-7 w-7 items-center justify-center rounded-full border border-hairline bg-surface text-ink-soft shadow-floating transition-colors duration-200 before:absolute before:-inset-2 before:content-[''] hover:bg-surface-2 hover:text-ink ${FOCUS_RING_SURFACE}`}
        >
          <LocateFixed className="h-3.5 w-3.5" strokeWidth={2.4} />
        </button>
      </div>

      {/* Attribution is a licence requirement, so it has to be legible: an
          opaque chip rather than bare text floating over unpredictable tiles. */}
      <p className="pointer-events-none absolute bottom-2 left-2 z-20 inline-flex h-[20px] items-center rounded-full bg-surface px-2 text-[10px] leading-none text-ink">
        © OpenStreetMap
      </p>
    </div>
  )
}
