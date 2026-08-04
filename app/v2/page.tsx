import type { Metadata } from 'next'
import { OneScreen } from '@/components/v2/OneScreen'

export const metadata: Metadata = {
  title: 'Andrey Esipov — One screen',
  description:
    'Andrey Esipov, Principal PM on OneDrive at Microsoft. Everything on one screen: the work, the side projects, the schools, and where to find me.',
}

export default function V2Page() {
  return <OneScreen />
}
