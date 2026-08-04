import type { Metadata } from 'next'
import V1Root from '@/components/v1/V1Root'

export const metadata: Metadata = {
  title: 'Andrey Esipov - Bento+',
  description:
    'Andrey Esipov: Principal Product Manager at Microsoft on OneDrive. Bento layout with a live day-phase hero, projects, and education.',
}

export default function V1Page() {
  return <V1Root />
}
