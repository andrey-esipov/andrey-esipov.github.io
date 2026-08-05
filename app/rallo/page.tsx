import type { Metadata } from 'next'
import { ProjectDetail } from '@/components/ProjectDetail'
import { DeviceFrame } from '@/components/detail/DeviceFrame'
import { HeroHeading } from '@/components/detail/HeroHeading'
import { HeroChip } from '@/components/detail/HeroChip'
import { SectionHeading } from '@/components/detail/SectionHeading'
import { Tilt } from '@/components/detail/Tilt'
import { FloatLayer } from '@/components/detail/FloatLayer'
import { ScanOverlay } from '@/components/detail/ScanOverlay'
import { Reveal } from '@/components/motion/Reveal'

export const metadata: Metadata = {
  title: 'Rallo · An on-device tennis coach for iOS',
  description:
    'Rallo is a tennis coach for iPhone that reads your swing on-device and gives you one adjustment to work on.',
  openGraph: {
    title: 'Rallo · Tennis feedback from an iPhone on the fence',
    description:
      'On-device pose estimation in a native SwiftUI app. Point your phone at the court and get one adjustment to work on.',
    url: 'https://andrey-esipov.github.io/rallo',
    images: ['/rallo-today.jpg'],
  },
}

/** The three things Rallo reads off a swing, from lib/content's blurb. */
const READS = [
  { label: 'Stance', pos: 'left-0 top-[12%]', depth: 30, lift: 60 },
  { label: 'Contact point', pos: 'right-0 top-[40%]', depth: 40, lift: 72 },
  { label: 'Follow-through', pos: 'left-[4%] bottom-[16%]', depth: 34, lift: 64 },
] as const

const PRINCIPLES = [
  {
    title: 'One thing per session.',
    body: 'Rallo picks one adjustment and asks you to drill it.',
  },
  {
    title: 'Court-quiet UX.',
    body: 'Feedback is short enough to check between points. Then you get back to playing.',
  },
  {
    title: 'It talks like a coach.',
    body: 'Each cue is specific to your swing and short enough to use on the next ball.',
  },
]

export default function RalloPage() {
  return (
    <ProjectDetail
      projectId="rallo"
      intro={[
        'Point an iPhone at the court and play. Rallo reads the swing and gives you one adjustment to work on.',
        'I built it because I rarely have a coach or camera operator with me on a weekend court. Film alone still leaves me figuring out what to change.',
        'It is a solo SwiftUI build. Pose estimation runs on the phone. I am still building it and opening the private beta slowly.',
      ]}
      hero={
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <HeroHeading
            projectId="rallo"
            tagline="Tennis feedback from an iPhone on the fence."
            tags={[{ label: 'SwiftUI' }, { label: 'On-device pose' }, { label: 'Solo build' }, { label: 'Private beta' }]}
            specs={[
              { k: 'Platform', v: 'iOS' },
              { k: 'Stack', v: 'SwiftUI · on-device pose' },
              { k: 'Status', v: 'Building · private beta' },
            ]}
            className="lg:col-span-5"
          />

          <div className="lg:col-span-7 max-md:overflow-hidden">
            <Tilt maxTilt={6} className="relative mx-auto w-full max-w-[460px]">
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute -inset-6 rounded-[3rem] bg-accent/15 blur-3xl"
                />

                <FloatLayer depthPx={14} lift={30} className="relative z-10 mx-auto w-[64%]">
                  <DeviceFrame
                    src="/rallo-today.jpg"
                    alt="Rallo home screen: Clay season, with the prompt Every stroke, in focus"
                    width={680}
                    height={1478}
                    sizes="(min-width: 1024px) 300px, 60vw"
                    priority
                    overlay={<ScanOverlay />}
                  />
                </FloatLayer>

                {READS.map((r) => (
                  <FloatLayer
                    key={r.label}
                    depthPx={r.depth}
                    lift={r.lift}
                    className={`absolute z-20 hidden md:block ${r.pos}`}
                  >
                    <HeroChip>{r.label}</HeroChip>
                  </FloatLayer>
                ))}
              </div>
            </Tilt>
          </div>
        </div>
      }
    >
      {/* The read */}
      <section className="mt-14 md:mt-20">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
          <Reveal variant="blur" className="md:col-span-5">
            <figure className="mx-auto w-full max-w-[280px]">
              <DeviceFrame
                src="/rallo-stats.jpg"
                alt="Rallo stats: weekly training load of 78, on-court days, strokes, and one-fix lands"
                width={680}
                height={1478}
                sizes="(min-width: 768px) 280px, 70vw"
              />
              <figcaption className="mt-4 text-center text-body-sm text-ink-soft">
                A session ends with a short training summary.
              </figcaption>
            </figure>
          </Reveal>

          <div className="md:col-span-6 md:col-start-7">
            <Reveal>
              <SectionHeading
                eyebrow="The read"
                title="What Rallo reads from a session."
                lead="Rallo tracks each swing on the phone. After the session, it summarizes the work while the footage stays on the device."
              />
            </Reveal>
            <Reveal delay={80}>
              <dl className="mt-8 divide-y divide-hairline border-y border-hairline">
                {[
                  ['Training load', 'A weekly view of how much work you put in.'],
                  ['One-fix lands', 'How often the adjustment you are drilling shows up.'],
                  ['On-court days', 'Days you practiced this week.'],
                ].map(([term, desc]) => (
                  <div key={term} className="flex items-baseline gap-4 py-3.5">
                    <dt className="w-36 shrink-0 font-serif text-[17px] tracking-tight-card text-ink">
                      {term}
                    </dt>
                    <dd className="text-body-sm text-ink-soft">{desc}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="mt-14 md:mt-20">
        <Reveal>
          <SectionHeading
            eyebrow="How it is built"
            title="The rules I use while building."
            lead="These constraints keep the product focused on coaching."
          />
        </Reveal>
        <ol className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.title} delay={i * 70}>
              <li className="flex h-full flex-col rounded-card border border-hairline bg-surface p-7 shadow-card">
                <span className="font-serif text-[22px] leading-none text-accent-ink">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-5 font-serif text-[22px] leading-tight tracking-tight-card text-ink">
                  {p.title}
                </h3>
                <p className="mt-3 text-body-sm text-ink-soft">{p.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>
    </ProjectDetail>
  )
}
