import type { Metadata } from 'next'
import { ProjectDetail } from '@/components/ProjectDetail'
import { DeviceFrame } from '@/components/detail/DeviceFrame'
import { SectionHeading } from '@/components/detail/SectionHeading'
import { Reveal } from '@/components/motion/Reveal'

export const metadata: Metadata = {
  title: 'Rallo · An on-device tennis coach for iOS — Andrey Esipov',
  description:
    'Rallo is an on-device tennis coach for iPhone. Point your phone at the court and it reads your stance, contact point, and follow-through, then tells you the one thing to change next.',
  openGraph: {
    title: 'Rallo · A tennis coach that watches your swing',
    description:
      'On-device pose estimation in a native SwiftUI app. Point your phone at the court and get the one fix that matters.',
    url: 'https://andrey-esipov.github.io/rallo',
    images: ['/rallo-today.jpg'],
  },
}

const PRINCIPLES = [
  {
    title: 'One thing per session.',
    body: 'Not ten flaws. Rallo picks the highest-leverage adjustment and asks you to drill that.',
  },
  {
    title: 'Court-quiet UX.',
    body: 'Glanceable feedback between points. No reading, no menus, no fiddling while you play.',
  },
  {
    title: 'Coach voice, not chat.',
    body: 'Short, specific, encouraging. A cue you can act on, not a wall of generated prose.',
  },
]

export default function RalloPage() {
  return (
    <ProjectDetail
      projectId="rallo"
      tagline="A tennis coach that watches your swing."
      tags={[{ label: 'SwiftUI' }, { label: 'On-device pose' }, { label: 'GPT drills' }, { label: 'Solo build' }]}
      specs={[
        { k: 'Platform', v: 'iOS' },
        { k: 'Stack', v: 'SwiftUI · on-device pose' },
        { k: 'Status', v: 'Building · private beta' },
      ]}
      intro={[
        'Rallo is a tennis coach in your pocket. Point your phone at the court and it watches your stance, contact point, and follow-through, then tells you the one thing to change next.',
        'It is the side project I keep coming back to. Tennis is precise enough that small adjustments compound, and recreational players almost never get film, let alone film with feedback. Rallo is what I wish I had on every weekend court.',
        'Native SwiftUI, on-device pose estimation, GPT-powered drill recommendations. Opening slowly to a wider beta as the model gets sharper.',
      ]}
      hero={
        <div className="relative overflow-hidden rounded-card border border-hairline bg-gradient-to-br from-butter/70 via-surface-2 to-blush/40 p-8 md:p-12">
          <div className="mx-auto w-full max-w-[280px]">
            <DeviceFrame
              src="/rallo-today.jpg"
              alt="Rallo home screen: Clay season, with the prompt Every stroke, in focus"
              width={680}
              height={1478}
              sizes="(min-width: 1024px) 280px, 70vw"
              priority
            />
          </div>
        </div>
      }
    >
      {/* The read */}
      <section className="mt-20 md:mt-28">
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
              <figcaption className="mt-4 text-center text-[13px] text-ink-soft">
                What a session hands back. These numbers are the output, not the footage.
              </figcaption>
            </figure>
          </Reveal>

          <div className="md:col-span-6 md:col-start-7">
            <Reveal>
              <SectionHeading
                eyebrow="The read"
                title="What it watches, what it hands back."
                lead="Point the phone at the court and Rallo tracks your swing on-device, nothing leaving the phone. It turns the afternoon into a short read instead of raw film."
              />
            </Reveal>
            <Reveal delay={80}>
              <dl className="mt-8 divide-y divide-hairline border-y border-hairline">
                {[
                  ['Training load', 'One number for effort across the week, up or down.'],
                  ['One-fix lands', 'How often your working adjustment actually shows up.'],
                  ['On-court days', 'Consistency, without a spreadsheet.'],
                ].map(([term, desc]) => (
                  <div key={term} className="flex items-baseline gap-4 py-3.5">
                    <dt className="w-36 shrink-0 font-serif text-[17px] tracking-tight-card text-ink">
                      {term}
                    </dt>
                    <dd className="text-[14px] leading-snug text-ink-soft">{desc}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="mt-20 md:mt-28">
        <Reveal>
          <SectionHeading
            eyebrow="How it is built"
            title="Three rules I will not break."
            lead="The constraints that keep Rallo feeling like a coach instead of a dashboard."
          />
        </Reveal>
        <ol className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.title} delay={i * 70}>
              <li className="flex h-full flex-col rounded-card border border-hairline bg-surface p-7 shadow-card">
                <span className="font-serif text-[22px] leading-none text-accent">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-5 font-serif text-[22px] leading-tight tracking-tight-card text-ink">
                  {p.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-ink-soft">{p.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>
    </ProjectDetail>
  )
}
