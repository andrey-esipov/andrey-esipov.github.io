#!/usr/bin/env node
/**
 * Fetches the most recent Strava activity for the authenticated athlete and
 * writes it to `public/data/strava-latest.json` in a public-safe shape.
 *
 * Required environment variables:
 *   STRAVA_CLIENT_ID
 *   STRAVA_CLIENT_SECRET
 *   STRAVA_REFRESH_TOKEN  (one-time obtained via scripts/strava-auth.mjs)
 *
 * Designed to run inside a GitHub Action — see .github/workflows/strava-sync.yml.
 */

import polyline from '@mapbox/polyline'
import { writeFile, readFile } from 'node:fs/promises'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const OUT = resolve(__dirname, '..', 'public', 'data', 'strava-latest.json')

function requireEnv(name) {
  const v = process.env[name]
  if (!v) {
    console.error(`Missing required env var: ${name}`)
    process.exit(1)
  }
  return v
}

async function getAccessToken() {
  const res = await fetch('https://www.strava.com/api/v3/oauth/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      client_id: requireEnv('STRAVA_CLIENT_ID'),
      client_secret: requireEnv('STRAVA_CLIENT_SECRET'),
      grant_type: 'refresh_token',
      refresh_token: requireEnv('STRAVA_REFRESH_TOKEN'),
    }),
  })
  if (!res.ok) {
    throw new Error(`Token exchange failed: ${res.status} ${await res.text()}`)
  }
  const json = await res.json()
  return json.access_token
}

async function getLatestActivity(accessToken) {
  const res = await fetch('https://www.strava.com/api/v3/athlete/activities?per_page=1', {
    headers: { Authorization: `Bearer ${accessToken}` },
  })
  if (!res.ok) {
    throw new Error(`Activities fetch failed: ${res.status} ${await res.text()}`)
  }
  const list = await res.json()
  return list[0] || null
}

/**
 * Radius, in metres, trimmed from both ends of a route before publishing.
 *
 * Strava does not apply the athlete's own privacy zones to activities fetched
 * with that athlete's token, so `map.summary_polyline` comes back with the real
 * start and end coordinates at roughly 1 m precision. A ride that begins and
 * ends at the same point publishes a home address, and the card on the site
 * zooms to level 18. This file is committed to a public repo and served at
 * /data/strava-latest.json, so the trim has to happen here, before the write.
 */
const PRIVACY_RADIUS_M = 800

function metresBetween(a, b) {
  const R = 6371000
  const rad = (x) => (x * Math.PI) / 180
  const dLat = rad(b[0] - a[0])
  const dLon = rad(b[1] - a[1])
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.sin(dLon / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

/** Drop every point within PRIVACY_RADIUS_M of either endpoint. */
function trimEndpoints(encoded) {
  if (!encoded) return null
  let points
  try {
    points = polyline.decode(encoded)
  } catch {
    return null
  }
  if (points.length < 3) return null

  const start = points[0]
  const end = points[points.length - 1]
  const kept = points.filter(
    (p) =>
      metresBetween(p, start) > PRIVACY_RADIUS_M &&
      metresBetween(p, end) > PRIVACY_RADIUS_M
  )

  // A short loop can vanish entirely once both ends are trimmed. Publishing no
  // route is the correct outcome there: the card already degrades to a
  // text-only "latest ride" state, which is better than leaking the start.
  if (kept.length < 2) return null
  return polyline.encode(kept)
}

function shape(activity) {
  if (!activity) return null
  return {
    name: activity.name || 'Untitled activity',
    type: activity.sport_type || activity.type || 'Activity',
    distance_m: Math.round(activity.distance || 0),
    moving_time_s: Math.round(activity.moving_time || 0),
    total_elevation_gain_m: Math.round(activity.total_elevation_gain || 0),
    start_date_local: activity.start_date_local || activity.start_date,
    summary_polyline: trimEndpoints(activity.map?.summary_polyline),
  }
}

async function main() {
  const token = await getAccessToken()
  const raw = await getLatestActivity(token)
  const next = shape(raw)
  if (!next) {
    console.log('No activities found; leaving existing file untouched.')
    return
  }

  // Compare to existing JSON so we only write when something changed
  let prev = null
  try {
    prev = JSON.parse(await readFile(OUT, 'utf8'))
  } catch {
    // file may not exist yet
  }
  if (prev && prev.start_date_local === next.start_date_local && prev.name === next.name) {
    console.log('Latest activity unchanged.')
    return
  }
  await writeFile(OUT, JSON.stringify(next, null, 2) + '\n', 'utf8')
  console.log('Wrote', OUT, '·', next.name)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
