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
    'My work spans product strategy, specs, and production code. I own the sync engine end to end, including its AI integrations with Windows and Microsoft 365, and the COGS and efficiency work that keeps a service at this scale affordable to run.',
    'Nights and weekends I build my own things. Rallo is an on-device tennis coach for iPhone. Droplet is a controller that cuts outdoor water use. Both started because I wanted them to exist and nobody had built the version I had in mind.',
  ],
} as const

export const SOCIALS = [
  { label: 'LinkedIn', handle: 'andreyesipov', href: 'https://www.linkedin.com/in/andreyesipov/' },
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
    tagline: 'Keeping files current between device and cloud.',
    blurb:
      'I own the OneDrive sync engine end to end, from product strategy to production code. It keeps files current between local devices and the cloud across five platforms.',
    href: '/work',
    tags: ['Principal PM', 'Sync engine', 'Ships production code', 'AI + Windows', 'COGS & efficiency'],
    tone: 'sky',
    year: 'Now',
  },
  {
    id: 'rallo',
    name: 'Rallo',
    kind: 'Personal · iOS',
    tagline: 'Tennis feedback from an iPhone on the fence.',
    blurb:
      'Rallo is a tennis coach for iPhone, still in the build. It will read each swing on-device and hand back one adjustment to drill.',
    href: '/rallo',
    tags: ['SwiftUI', 'On-device pose', 'Solo build'],
    tone: 'butter',
    year: 'Building',
  },
  {
    id: 'droplet',
    name: 'Droplet',
    kind: 'Personal · Home',
    tagline: 'Sprinkler control that checks the weather.',
    blurb:
      'Droplet uses local weather to adjust a Rain Bird schedule. It estimates water use and cost from your setup.',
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
  { school: 'Stanford',  detail: 'Graduate Certificate, AI',       year: 'Now',       logo: '/schools/stanford.png', current: true },
  { school: 'Harvard',   detail: 'Data Science',                   year: '’17–’20',   logo: '/schools/harvard.png' },
  { school: 'Arizona',   detail: 'Management Information Systems', year: '’12',      logo: '/schools/arizona.png' },
  { school: 'Tennessee', detail: 'Undergraduate · D1 tennis',      year: '’06–’09',   logo: '/schools/utm.png' },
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
