import type { Metadata } from 'next'
import Image from 'next/image'
import { ProjectDetail } from '@/components/ProjectDetail'
import { Plate } from '@/components/detail/Plate'
import { HeroHeading } from '@/components/detail/HeroHeading'
import { HeroChip } from '@/components/detail/HeroChip'
import { SectionHeading } from '@/components/detail/SectionHeading'
import { StatStrip } from '@/components/detail/StatStrip'
import { Tilt } from '@/components/detail/Tilt'
import { FloatLayer } from '@/components/detail/FloatLayer'
import { CyclingWord } from '@/components/detail/CyclingWord'
import { Reveal } from '@/components/motion/Reveal'

export const metadata: Metadata = {
  title: 'OneDrive · Principal PM at Microsoft — Andrey Esipov',
  description:
    'Principal product manager on the OneDrive Sync team at Microsoft: the file engine that keeps documents, photos, and videos moving between device and cloud across Windows, macOS, iOS, Android, and the web.',
  openGraph: {
    title: 'OneDrive · Principal PM at Microsoft',
    description:
      'The sync engine behind OneDrive on Windows, macOS, iOS, Android, and the web.',
    url: 'https://andrey-esipov.github.io/work',
    images: ['/onedrive-hero-blog.jpg'],
  },
}

const FRAMING = [
  {
    term: 'The problem',
    body: 'Keep every file current in two places at once, the device in your hand and the cloud, for hundreds of millions of people across Windows, macOS, iOS, Android, and the web.',
  },
  {
    term: 'Why it is hard',
    body: 'Different operating systems, unreliable networks, and the same file changed in two places. Sync has to reconcile all of it and stay correct, because the moment it loses a file people stop trusting it.',
  },
  {
    term: 'What I own',
    body: 'The product strategy, the specs behind the engine, and the cross-team coordination to ship file experiences inside Windows, Microsoft 365, and a growing set of AI-powered products.',
  },
]

export default function WorkPage() {
  return (
    <ProjectDetail
      projectId="work"
      intro={[
        'I am a principal product manager on the OneDrive Sync team. We build the file engine that runs on Windows, macOS, iOS, Android, and the web, keeping documents, photos, and videos moving between local devices and the cloud.',
        'My work spans product strategy, the specs behind it, and the cross-team coordination it takes to ship file experiences inside Windows, Microsoft 365, and a growing surface of AI-powered products.',
        'The hard part is not the demo. It is making sync trustworthy for hundreds of millions of people who never think about it, on every platform they own, every day.',
      ]}
      hero={
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <HeroHeading
            projectId="work"
            tagline="Files at the scale of a billion devices."
            tags={[
              { label: 'onedrive.com', href: 'https://onedrive.com', external: true },
              { label: 'Principal PM' },
              { label: 'Sync engine' },
            ]}
            specs={[
              { k: 'Role', v: 'Principal PM' },
              { k: 'Team', v: 'OneDrive Sync' },
              { k: 'Runs on', v: 'Win · macOS · iOS · Android · web' },
            ]}
            className="lg:col-span-5"
          />

          <div className="lg:col-span-7 max-md:overflow-hidden">
            <Tilt maxTilt={5} className="relative mx-auto w-full max-w-[680px]">
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute -inset-8 rounded-[3rem] bg-sky/40 blur-3xl"
                />

                <FloatLayer depthPx={12} lift={24} className="relative z-10">
                  <div className="overflow-hidden rounded-card border border-hairline bg-surface-2 shadow-lifted">
                    <Image
                      src="/onedrive-hero-blog.jpg"
                      alt="OneDrive home experience staged as a 3D product render"
                      width={1792}
                      height={1008}
                      sizes="(min-width: 1024px) 680px, 100vw"
                      priority
                      className="block h-auto w-full"
                    />
                  </div>
                </FloatLayer>

                <FloatLayer
                  depthPx={28}
                  lift={58}
                  className="absolute -bottom-8 -right-4 z-20 hidden w-[46%] md:block"
                >
                  <div className="overflow-hidden rounded-[1.4rem] border border-hairline bg-surface shadow-floating">
                    <Image
                      src="/onedrive-home.jpg"
                      alt="OneDrive on the web: For you cards and a recent files list"
                      width={1800}
                      height={1013}
                      sizes="(min-width: 1024px) 300px, 40vw"
                      className="block h-auto w-full"
                    />
                  </div>
                </FloatLayer>

                {/* The scale moment: the surface under the same file engine keeps changing. */}
                <FloatLayer depthPx={40} lift={82} className="absolute -left-3 top-6 z-30">
                  <HeroChip>
                    <span className="text-ink-soft">Current on</span>
                    <CyclingWord className="font-semibold" />
                  </HeroChip>
                </FloatLayer>
              </div>
            </Tilt>
          </div>
        </div>
      }
    >
      {/* The work */}
      <section className="mt-14 md:mt-20">
        <Reveal>
          <SectionHeading
            eyebrow="The work"
            title="What a principal PM on sync owns."
            lead="OneDrive is easy to demo and hard to run. The case study is in the parts nobody sees."
          />
        </Reveal>
        <dl className="mt-9 border-t border-hairline">
          {FRAMING.map((f, i) => (
            <Reveal key={f.term} delay={i * 70}>
              <div className="grid grid-cols-1 gap-2 border-b border-hairline py-6 md:grid-cols-12 md:gap-8 md:py-7">
                <dt className="font-serif text-[20px] leading-tight tracking-tight-card text-ink md:col-span-4">
                  {f.term}
                </dt>
                <dd className="max-w-[62ch] text-body text-ink-soft md:col-span-8">{f.body}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* The surface */}
      <section className="mt-14 md:mt-20">
        <Reveal>
          <SectionHeading
            eyebrow="The surface"
            title="One drive, everywhere you work."
            lead="The same files, reachable from the browser and the phone in your pocket."
          />
        </Reveal>

        <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          <Reveal className="md:col-span-7">
            <figure>
              <Plate
                src="/onedrive-home.jpg"
                alt="OneDrive on the web: For you cards and a recent files list"
                aspect="aspect-[16/10]"
                sizes="(min-width: 768px) 680px, 100vw"
                lead
              />
              <figcaption className="mt-3 text-body-sm text-ink-soft">
                Home on the web. For you, then everything recent.
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={80} className="md:col-span-5">
            <figure>
              <Plate
                src="/od3.jpg"
                alt="OneDrive Photos gallery on a phone"
                aspect="aspect-[16/10]"
                sizes="(min-width: 768px) 480px, 100vw"
                objectPosition="center"
              />
              <figcaption className="mt-3 text-body-sm text-ink-soft">
                Photos, sorted and resurfaced on mobile.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Scale */}
      <section className="mt-14 md:mt-20">
        <Reveal>
          <SectionHeading eyebrow="At a glance" title="What the job actually is." />
        </Reveal>
        <Reveal delay={60}>
          <StatStrip
            className="mt-8"
            items={[
              { value: 'Principal PM', label: 'Role on the OneDrive Sync team' },
              { value: '5', label: 'Platforms it runs on, from Windows to web' },
              { value: 'Device + cloud', label: 'Files in both places, always current' },
              { value: 'Microsoft 365', label: 'Where the work ships' },
            ]}
          />
        </Reveal>
      </section>
    </ProjectDetail>
  )
}
