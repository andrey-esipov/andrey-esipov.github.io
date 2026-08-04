import type { Project } from '@/lib/content'

/**
 * v2-local presentation data that does not belong in the shared content file:
 * a representative screenshot and a short work/personal badge per project.
 * Everything factual still comes from PROJECTS in lib/content.
 *
 * `orientation` drives how the detail stage frames each image: the OneDrive
 * marketing render is landscape and fills the frame, while the two iOS apps are
 * tall phone captures shown inside a phone-shaped frame so they read as a phone
 * rather than a cropped strip.
 */
type ProjectMedia = {
  image: string
  badge: string
  orientation: 'portrait' | 'landscape'
  /** object-position for the landscape render / mobile cards. */
  objectPosition: string
}

export const PROJECT_MEDIA: Record<string, ProjectMedia> = {
  work: {
    image: '/onedrive-hero-blog.jpg',
    badge: 'Work',
    orientation: 'landscape',
    objectPosition: '50% 42%',
  },
  rallo: {
    image: '/rallo-today.jpg',
    badge: 'Personal',
    orientation: 'portrait',
    objectPosition: '50% 0%',
  },
  droplet: {
    image: '/droplet-dashboard.jpg',
    badge: 'Personal',
    orientation: 'portrait',
    objectPosition: '50% 0%',
  },
}

const TONE_CLASS: Record<Project['tone'], string> = {
  sky: 'bg-sky',
  butter: 'bg-butter',
  sage: 'bg-sage',
}

export function toneClass(tone: Project['tone']): string {
  return TONE_CLASS[tone]
}
