/**
 * Single source of truth for every fact on this site.
 *
 * The bento cards and the project detail pages all read from here, so copy
 * stays consistent and nothing gets invented in one place and not another.
 * If a fact is wrong, fix it here once.
 */

export const PERSON = {
  firstName: 'Andrey',
  lastName: 'Esipov',
  fullName: 'Andrey Esipov',
  role: 'Principal Product Manager',
  company: 'Microsoft',
  team: 'OneDrive',
  location: 'Nashville, TN',
  timezone: 'America/Chicago',
  email: 'andrey.esipov@outlook.com',
  /**
   * `avatar` is the canonical asset for crawlers (JSON-LD, social cards) —
   * PNG, because some scrapers still choke on WebP. `avatarDisplay` is what
   * the page actually paints: the same portrait cropped square and encoded
   * at 320px, which is 2x the largest box it ever renders in. The PNG is
   * 736x908 and 575 KB; this is 7 KB.
   */
  avatar: '/avatar.png',
  avatarDisplay: '/avatar.webp',

  /** One line, used in heroes and social cards. */
  headline: 'I build software that quietly carries a lot of weight.',

  /** Two-sentence version, used under heroes. */
  intro:
    'I work on OneDrive, where hundreds of millions of people trust their files to sync quietly in the background. Off the clock: dad of three, endurance athlete, building with AI on weekends.',

  /** Longer version for narrative sections. */
  bio: [
    'I am a principal product manager at Microsoft on the OneDrive Sync team. We build the file engine that runs on Windows, macOS, iOS, Android, and the web, keeping documents, photos, and videos moving between local devices and the cloud.',
    'My work spans product strategy, specs, and the cross-team coordination it takes to ship file experiences inside Windows, Microsoft 365, and a growing surface area of AI-powered products.',
    'Nights and weekends I build my own things. Rallo is an on-device tennis coach for iPhone. Droplet is a controller that cuts outdoor water use. Both started because I wanted them to exist and nobody had built the version I had in mind.',
  ],
} as const

export const SOCIALS = [
  { label: 'LinkedIn', handle: 'andrey-esipov', href: 'https://www.linkedin.com/in/andrey-esipov/' },
  { label: 'GitHub',   handle: 'andrey-esipov', href: 'https://github.com/andrey-esipov' },
  { label: 'X',        handle: '@andreyesipov', href: 'https://x.com/andreyesipov' },
  { label: 'Substack', handle: 'hands on',      href: 'https://andreyesipov.substack.com' },
  { label: 'Email',    handle: PERSON.email,    href: `mailto:${PERSON.email}` },
] as const

export type Project = {
  id: string
  name: string
  /** Short label shown on tiles. */
  kind: string
  /** One line a stranger can understand instantly. */
  tagline: string
  /** Two lines of context for narrative layouts. */
  blurb: string
  href: string
  external?: boolean
  tags: ReadonlyArray<string>
  /** Bento tile surface token. */
  tone: 'sky' | 'butter' | 'sage'
  year: string
}

export const PROJECTS: ReadonlyArray<Project> = [
  {
    id: 'work',
    name: 'OneDrive',
    kind: 'Work · Microsoft',
    tagline: 'Files at the scale of a billion devices.',
    blurb:
      'The sync engine behind OneDrive on Windows, macOS, iOS, Android, and the web. I own product strategy for how files move between your device and the cloud.',
    href: '/work',
    tags: ['Principal PM', 'Sync engine', 'Cross-platform'],
    tone: 'sky',
    year: 'Now',
  },
  {
    id: 'rallo',
    name: 'Rallo',
    kind: 'Personal · iOS',
    tagline: 'A tennis coach that watches your swing.',
    blurb:
      'Point your phone at the court. Rallo reads your stance, contact point, and follow-through on device, then tells you the one thing to change next.',
    href: '/rallo',
    tags: ['SwiftUI', 'On-device pose', 'Solo build'],
    tone: 'butter',
    year: 'Building',
  },
  {
    id: 'droplet',
    name: 'Droplet',
    kind: 'Personal · Home',
    tagline: 'Your sprinklers, but they read the weather.',
    blurb:
      'A smarter layer on top of a Rain Bird controller. Droplet skips the cycles your lawn does not need and shows you the water and money it saved.',
    href: '/droplet',
    tags: ['Rain Bird', 'Weather-aware', 'Home IoT'],
    tone: 'sage',
    year: 'Building',
  },
] as const

export type Credential = {
  school: string
  detail: string
  year: string
  logo: string
  current?: boolean
}

export const CREDENTIALS: ReadonlyArray<Credential> = [
  { school: 'Stanford',  detail: 'Artificial Intelligence',        year: 'Now',       logo: '/schools/stanford.png', current: true },
  { school: 'Harvard',   detail: 'Data Science',                   year: '’23',      logo: '/schools/harvard.png' },
  { school: 'Arizona',   detail: 'Management Information Systems', year: '’12',      logo: '/schools/arizona.png' },
  { school: 'Tennessee', detail: 'MIS, and an MBA',                year: '’09–’10',   logo: '/schools/utm.png' },
] as const

/** Numbers that make the work legible at a glance. Keep these defensible. */
export const FACTS = [
  { value: 'Microsoft', label: 'Principal PM, OneDrive' },
  { value: 'Nashville', label: 'Based in Tennessee' },
  { value: '3', label: 'Kids, which explains a lot' },
  { value: '2', label: 'Side projects in flight' },
] as const

export const HOT_TAKES: ReadonlyArray<string> = [
  'Ship the demo before the deck.',
  'Specs are for thinking, not handoff.',
  'Details compound.',
  'Show, don’t tell.',
  'Simple beats clever, every time.',
  'Fewer slides. More demos.',
] as const

export const NOW = {
  updated: 'Aug 2026',
  building: 'Rallo + Droplet',
  reading: 'Building a Reasoning Model from Scratch',
  listening: 'The Queen',
} as const

export const NEWSLETTER = {
  name: 'hands on',
  tagline: 'Practical AI for builders with full lives.',
  href: 'https://andreyesipov.substack.com',
} as const
