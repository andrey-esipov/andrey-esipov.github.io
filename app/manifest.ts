import type { MetadataRoute } from 'next'
import { PERSON } from '@/lib/content'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PERSON.fullName} — ${PERSON.role}`,
    short_name: PERSON.firstName,
    description: PERSON.intro,
    start_url: '/',
    display: 'standalone',
    background_color: '#F4EFE6',
    theme_color: '#E8743C',
    icons: [
      { src: '/icon.png', sizes: '256x256', type: 'image/png', purpose: 'any' },
    ],
  }
}
