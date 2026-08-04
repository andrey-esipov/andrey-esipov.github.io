import type { Metadata } from 'next'
import { LongForm } from '@/components/v3/LongForm'

export const metadata: Metadata = {
  title: 'Andrey Esipov — The Long Form',
  description:
    'Andrey Esipov: Principal PM on OneDrive at Microsoft, dad of three, endurance athlete, builder of Rallo and Droplet. A long-form read.',
}

export default function V3Page() {
  return <LongForm />
}
