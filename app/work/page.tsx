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
  title: 'OneDrive · Principal PM at Microsoft',
  description:
    'Principal product manager on the OneDrive Sync team at Microsoft. I own the engine that keeps files current between a device and the cloud, and ship production code across my areas, including AI integrations with Windows and COGS and efficiency.',
  openGraph: {
    title: 'OneDrive · Principal PM at Microsoft',
    description:
      'The OneDrive engine that keeps files current between a device and the cloud.',
    url: 'https://andrey-esipov.github.io/work',
    images: ['/onedrive-hero-blog.jpg'],
  },
}

const FRAMING = [
  {
    term: 'The problem',
    body: 'Keep the copy on your device current with the copy in the cloud. The system has to do it quietly for hundreds of millions of people.',
  },
  {
    term: 'Why it is hard',
    body: 'Networks drop. Operating systems handle files differently. Two devices can change the same file before either reconnects. Sync has to reconcile that without losing the user’s work.',
  },
  {
    term: 'What I own',
    body: 'I set product direction for the sync engine and write the specs, and I ship production code across my areas of ownership. Most of the job is getting decisions made across teams before the code ships into Microsoft products, including sync’s AI integrations with Windows. It also includes the COGS and efficiency of the service behind the engine, because sync at this scale is a cost problem as much as a product one.',
  },
]

export default function WorkPage() {
  return (
    <ProjectDetail
      projectId="work"
      intro={[
        'I am a principal product manager on OneDrive Sync at Microsoft. The engine keeps files current between the device in your hand and the cloud, on every platform people actually work on.',
        'I spend most of my time turning messy system behavior into product decisions, and shipping production code across the areas I own. I write the spec, force the tradeoffs, and live with them in the codebase.',
        'A good sync feature is boring once it ships. Getting there means surviving dropped networks and conflicting edits across operating systems.',
      ]}
      hero={
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <HeroHeading
            projectId="work"
            tagline="Keeping files current between device and cloud."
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
            lead="Most of the work happens below the UI. Here is the part I own."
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
            title="The same files on web and mobile."
            lead="Your files are available in the browser and on your phone."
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
              { value: 'Device + cloud', label: 'Files in both places, kept current' },
              { value: 'Microsoft 365', label: 'Where the work ships' },
            ]}
          />
        </Reveal>
      </section>
    </ProjectDetail>
  )
}
