'use client'

import { useLocalTime } from '@/components/motion/useLocalTime'

/**
 * A quiet day-phase visual for the hero. A dome arc stands in for the sun's
 * daily track: the disc sits where the real Nashville hour falls, low on the
 * left at dawn, overhead at noon, low on the right at dusk, and swaps to a moon
 * after dark. It makes the theme feel like a consequence of the hour, not a
 * toggle. Position comes from the live clock, so no looping animation is needed
 * and reduced-motion users lose nothing.
 */

const CX = 220
const CY = 236
const R = 188

const r2 = (n: number) => Math.round(n * 100) / 100

function polar(theta: number) {
  return { x: r2(CX + R * Math.cos(theta)), y: r2(CY - R * Math.sin(theta)) }
}

export function DayArc() {
  const { time, hour, phase, phaseLabel, ready } = useLocalTime()

  const minute = (() => {
    const m = time?.match(/:(\d{1,2})/)
    return m ? Math.min(59, parseInt(m[1], 10)) : 0
  })()

  // Fraction of the 24h day, mapped onto a left-to-right dome (noon at the top).
  const p = (((hour % 24) + 24) % 24) * 60
  const dayFraction = (p + minute) / 1440
  const theta = Math.PI * (1 - dayFraction)
  const disc = polar(theta)

  const isNight = phase === 'night'

  // Phase markers sitting on the arc: dawn, noon, dusk.
  const marks = [6, 12, 18].map((h) => polar(Math.PI * (1 - h / 24)))

  return (
    <div className="relative w-full select-none" aria-hidden="true">
      <svg
        viewBox="0 0 440 260"
        className="h-auto w-full overflow-visible"
        role="presentation"
      >
        {/* Horizon */}
        <line
          x1="24"
          y1={CY}
          x2="416"
          y2={CY}
          className="text-ink-soft"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          opacity="0.3"
        />

        {/* The day track */}
        <path
          d={`M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`}
          className="text-ink-soft"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
          strokeDasharray="1.5 9"
          strokeLinecap="round"
          opacity="0.4"
        />

        {/* Traveled portion, up to the current hour */}
        <path
          d={`M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${disc.x} ${disc.y}`}
          className="text-accent"
          stroke="currentColor"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          style={{ opacity: ready ? 0.7 : 0, transition: 'opacity 700ms ease' }}
        />

        {/* Phase ticks */}
        {marks.map((m, i) => (
          <circle
            key={i}
            cx={m.x}
            cy={m.y}
            r="2.5"
            className="text-ink-soft"
            fill="currentColor"
            opacity="0.5"
          />
        ))}

        {/* The celestial body */}
        <g
          style={{
            opacity: ready ? 1 : 0,
            transition: 'opacity 700ms ease',
            transform: `translate(${disc.x}px, ${disc.y}px)`,
          }}
        >
          {/* Glow */}
          <circle
            r="40"
            className="text-accent motion-safe:animate-breathe"
            fill="currentColor"
            opacity="0.16"
            style={{ transformOrigin: 'center' }}
          />
          <circle r="24" className="text-accent" fill="currentColor" opacity="0.2" />

          {isNight ? (
            // Crescent moon: a lit disc with an offset cutout.
            <g className="text-butter">
              <circle r="13" fill="currentColor" />
              <circle r="13" cx="6.5" cy="-3.5" className="text-bg" fill="currentColor" />
            </g>
          ) : (
            <g className="text-accent">
              <circle r="12.5" fill="currentColor" />
              {Array.from({ length: 12 }).map((_, i) => {
                const a = (i / 12) * Math.PI * 2
                const x1 = r2(Math.cos(a) * 18)
                const y1 = r2(Math.sin(a) * 18)
                const x2 = r2(Math.cos(a) * 24)
                const y2 = r2(Math.sin(a) * 24)
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="currentColor"
                    strokeWidth="2.25"
                    strokeLinecap="round"
                    opacity="0.85"
                  />
                )
              })}
            </g>
          )}
        </g>
      </svg>

      {/* Caption echoing the phase, kept small */}
      <p className="mt-1 text-center text-eyebrow font-semibold uppercase tracking-eyebrow text-ink-soft">
        {ready ? (
          <span>the palette follows the hour &middot; {phaseLabel}</span>
        ) : (
          <span className="opacity-0">the palette follows the hour</span>
        )}
      </p>
    </div>
  )
}
