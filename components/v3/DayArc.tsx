'use client'

import { useMemo } from 'react'
import type { DayPhase } from '@/components/motion/useLocalTime'
import styles from './v3.module.css'

type DayArcProps = {
  hour: number
  time: string
  phase: DayPhase
  phaseLabel: string
  ready: boolean
}

/* Geometry: a horizon-to-horizon sky path with a luminous body on it. */
const W = 460
const H = 316
const CX = 230
const CY = 268
const R = 210

/** Point on the semicircle for progress p (0 = left horizon, 1 = right horizon). */
function pointAt(p: number) {
  const a = Math.PI * (1 - Math.min(Math.max(p, 0), 1))
  return { x: CX + R * Math.cos(a), y: CY - R * Math.sin(a) }
}

/** Fraction across the luminous body's visible window, tied to real Nashville time. */
function progressFor(t: number, night: boolean) {
  if (night) {
    // Moon is up 21:00 → 05:00 (8h).
    const since = (t - 21 + 24) % 24
    return since / 8
  }
  // Sun is up 05:00 → 21:00 (16h).
  return (t - 5) / 16
}

/**
 * The day's arc over Nashville. The sun (or moon, after dark) sits where the
 * real local hour puts it. This is the hero's anchor and the literal payoff of
 * "match the light in Nashville".
 */
export function DayArc({ hour, time, phase, phaseLabel, ready }: DayArcProps) {
  const minute = useMemo(() => {
    const m = Number(time.split(':')[1]?.slice(0, 2))
    return Number.isFinite(m) ? m : 0
  }, [time])

  const night = phase === 'night'
  const t = hour + minute / 60
  const p = progressFor(t, night)
  const body = pointAt(p)

  // Keep the trailing time label inside the frame.
  const labelX = Math.min(Math.max(body.x, 52), W - 52)

  const bodyColor = night ? 'rgb(var(--sky))' : 'rgb(var(--accent))'
  const glowColor = night ? 'rgb(var(--sky))' : 'rgb(var(--accent))'

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="h-auto w-full"
      role="img"
      aria-label={
        ready
          ? `The ${night ? 'moon' : 'sun'} over Nashville at ${time}, ${phaseLabel}.`
          : 'The sky over Nashville.'
      }
    >
      <defs>
        <linearGradient id="v3-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={glowColor} stopOpacity={night ? 0.14 : 0.16} />
          <stop offset="70%" stopColor={glowColor} stopOpacity={0} />
        </linearGradient>
        <radialGradient id="v3-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={glowColor} stopOpacity="0.55" />
          <stop offset="45%" stopColor={glowColor} stopOpacity="0.18" />
          <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sky wash under the arc */}
      <path d={`M20 ${CY} A ${R} ${R} 0 0 1 440 ${CY} Z`} fill="url(#v3-sky)" />

      {/* Night stars */}
      {night && (
        <g fill="rgb(var(--ink-soft))" opacity="0.5">
          <circle cx="120" cy="150" r="1.6" />
          <circle cx="330" cy="120" r="1.4" />
          <circle cx="250" cy="196" r="1.2" />
          <circle cx="380" cy="188" r="1.5" />
          <circle cx="90" cy="214" r="1.3" />
        </g>
      )}

      {/* The sky path */}
      <path
        d={`M20 ${CY} A ${R} ${R} 0 0 1 440 ${CY}`}
        fill="none"
        stroke="rgb(var(--ink-soft))"
        strokeOpacity="0.35"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Horizon */}
      <line
        x1="8"
        y1={CY}
        x2={W - 8}
        y2={CY}
        stroke="rgb(var(--hairline))"
        strokeWidth="1.5"
      />

      {/* Phase ticks: sunrise, mid-day, sunset */}
      {[0, 0.5, 1].map((tp) => {
        const pt = pointAt(tp)
        return (
          <circle
            key={tp}
            cx={pt.x}
            cy={pt.y}
            r="3"
            fill="rgb(var(--ink-soft))"
            opacity="0.4"
          />
        )
      })}

      {ready && (
        <g className={styles.arcBody}>
          {/* Glow */}
          <circle cx={body.x} cy={body.y} r="56" fill="url(#v3-glow)" />
          {/* Body */}
          <circle cx={body.x} cy={body.y} r="13" fill={bodyColor} />
          {night && (
            /* Carve a crescent with a hairline-toned overlay disc */
            <circle cx={body.x + 6} cy={body.y - 4} r="11" fill="rgb(var(--bg))" />
          )}

          {/* Time riding with the body */}
          <text
            x={labelX}
            y={body.y - 26}
            textAnchor="middle"
            className="fill-ink"
            style={{
              fontSize: '13px',
              fontWeight: 600,
              letterSpacing: '0.02em',
            }}
          >
            {time}
          </text>
        </g>
      )}
    </svg>
  )
}
