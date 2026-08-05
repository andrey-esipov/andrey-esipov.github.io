import type { Metadata } from 'next'
import { ProjectDetail } from '@/components/ProjectDetail'
import { DeviceFrame } from '@/components/detail/DeviceFrame'
import { HeroHeading } from '@/components/detail/HeroHeading'
import { HeroChip } from '@/components/detail/HeroChip'
import { SectionHeading } from '@/components/detail/SectionHeading'
import { Tilt } from '@/components/detail/Tilt'
import { FloatLayer } from '@/components/detail/FloatLayer'
import { RainField } from '@/components/detail/RainField'
import { DropletGlyph } from '@/components/visuals/DropletGlyph'
import { Reveal } from '@/components/motion/Reveal'

const TEAL = '#0E7C86'
/**
 * Droplet's identity teal, safe as TEXT. A single teal cannot clear 4.5:1 on
 * both the light surfaces and night's dark one, so this leans on `light-dark()`
 * (day/sunrise/sunset are `color-scheme: light`, night is `dark`): a deep teal
 * on light, a bright teal on dark. Keeps the colour identity the plain `TEAL`
 * fill carries, without the contrast failure that raw teal text hit in night.
 */
const TEAL_TEXT = 'light-dark(#0A5A63, #5BC5D1)'

export const metadata: Metadata = {
  title: 'Droplet · Weather-aware sprinkler control — Andrey Esipov',
  description:
    'Droplet is an open-source layer on top of a Rain Bird controller. It waters the amount your yard actually needs using free weather data, and shows the savings back in real dollars, with no extra hardware.',
  openGraph: {
    title: 'Droplet · Your sprinklers, but they read the weather',
    description:
      'A weather-aware replacement for the Rain Bird app that proves its savings in real dollars.',
    url: 'https://andrey-esipov.github.io/droplet',
    images: ['/droplet-dashboard.jpg'],
  },
}

const READS = [
  { label: 'Reads the weather', pos: 'left-0 top-[14%]', depth: 34, lift: 64 },
  { label: 'Skips the rain', pos: 'right-0 top-[46%]', depth: 40, lift: 72 },
] as const

const FLOW = [
  {
    src: '/droplet-reveal.jpg',
    alt: 'Droplet onboarding result: your water balance reads underwatering, with a recommended schedule',
    step: 'Set up',
    caption: 'Answer a few questions, get a weather-adjusted schedule.',
  },
  {
    src: '/droplet-dashboard.jpg',
    alt: 'Droplet home: this week’s watering is on target',
    step: 'Every day',
    caption: 'One glance says whether this week is on target.',
  },
  {
    src: '/droplet-savings.jpg',
    alt: 'Droplet savings: real dollars, right-sized to the weather',
    step: 'The proof',
    caption: 'The savings, back in real dollars.',
  },
]

const MODES = [
  {
    eyebrow: 'Local mode',
    title: 'Just the app, no extra hardware.',
    body: 'On your home WiFi it talks straight to the controller: manual control, schedules, and sensor-free savings estimates.',
  },
  {
    eyebrow: 'Smart mode',
    title: 'An always-on bridge for hands-off watering.',
    body: 'Add a small service on a Mac, Pi, or NAS for weather-based watering while you are away, plus history, notifications, remote access, and a chat assistant.',
  },
]

export default function DropletPage() {
  return (
    <ProjectDetail
      projectId="droplet"
      intro={[
        'Droplet is the sprinkler app I am building to replace Rain Bird’s flaky official one. Its whole job is to water the right amount and cut your water bill, then show the savings back to you in real dollars.',
        'It leans on free, accurate weather and evapotranspiration data to apply only what your yard needs, and estimates usage and cost with no extra hardware. No flow meters, no catch-cups buried in the lawn.',
        'Run it local-only on your home WiFi, or add an always-on bridge for weather-based watering while you are away. Open-source, and in active development.',
      ]}
      hero={
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <HeroHeading
            projectId="droplet"
            tagline="Your sprinklers, but they read the weather."
            dotColor={TEAL}
            tags={[{ label: 'Rain Bird LNK' }, { label: 'Expo / React Native' }, { label: 'Open source' }]}
            specs={[
              { k: 'Stack', v: 'Expo · React Native' },
              { k: 'Controller', v: 'Rain Bird LNK' },
              { k: 'License', v: 'Open source' },
            ]}
            className="lg:col-span-5"
          />

          <div className="lg:col-span-7 max-md:overflow-hidden">
            <Tilt maxTilt={6} className="relative mx-auto w-full max-w-[460px]">
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute -inset-8 rounded-[3rem] blur-3xl"
                  style={{ backgroundColor: `${TEAL}22` }}
                />
                <RainField className="rounded-[3rem]" />

                <FloatLayer depthPx={14} lift={30} className="relative z-10 mx-auto w-[64%]">
                  <DeviceFrame
                    src="/droplet-dashboard.jpg"
                    alt="Droplet home screen showing this week’s watering on target"
                    width={680}
                    height={1452}
                    sizes="(min-width: 1024px) 300px, 60vw"
                    priority
                  />
                </FloatLayer>

                {READS.map((r) => (
                  <FloatLayer
                    key={r.label}
                    depthPx={r.depth}
                    lift={r.lift}
                    className={`absolute z-20 hidden md:block ${r.pos}`}
                  >
                    <HeroChip dotColor={TEAL}>{r.label}</HeroChip>
                  </FloatLayer>
                ))}
              </div>
            </Tilt>
          </div>
        </div>
      }
    >
      {/* The flow */}
      <section className="mt-14 md:mt-20">
        <Reveal>
          <SectionHeading
            eyebrow="The flow"
            title="Set it up, forget it, see what it saved."
            lead="Three screens that carry the whole product: a schedule tuned to the weather, a daily read, and the dollars behind it."
          />
        </Reveal>
        <ol className="mt-9 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
          {FLOW.map((s, i) => (
            <Reveal key={s.src} delay={i * 90} variant="blur">
              <li>
                <div className="mx-auto w-full max-w-[240px]">
                  <DeviceFrame
                    src={s.src}
                    alt={s.alt}
                    width={680}
                    height={1452}
                    sizes="(min-width: 640px) 240px, 70vw"
                  />
                </div>
                <p className="mt-5 text-eyebrow uppercase tracking-eyebrow" style={{ color: TEAL_TEXT }}>
                  {String(i + 1).padStart(2, '0')} · {s.step}
                </p>
                <p className="mt-1.5 text-body-sm text-ink-soft">{s.caption}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Savings */}
      <section className="mt-14 md:mt-20">
        <Reveal>
          <div className="rounded-card border border-hairline bg-surface p-8 shadow-card md:p-12">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:items-center md:gap-14">
              <div>
                <div className="flex items-center gap-3">
                  <DropletGlyph className="h-9 w-9" />
                  <p className="text-eyebrow uppercase tracking-eyebrow text-ink-soft">No sensors</p>
                </div>
                <h2 className="mt-4 font-serif text-display-sm tracking-tight-display text-ink">
                  Savings you can see, not guess.
                </h2>
                <p className="mt-4 max-w-[52ch] text-body text-ink-soft">
                  Droplet works out your water use and cost from your setup and local weather,
                  turning &ldquo;am I overwatering?&rdquo; into a number in dollars.
                </p>
              </div>
              <div className="rounded-card border border-hairline bg-surface-2 p-8">
                <div className="flex items-center justify-between">
                  <p className="text-eyebrow uppercase tracking-eyebrow text-ink-soft">
                    Healthier watering
                  </p>
                  <span className="inline-flex items-center rounded-full border border-hairline bg-surface px-2.5 py-1 text-body-sm font-medium text-ink-soft">
                    Estimated
                  </span>
                </div>
                <div className="mt-4 flex items-end gap-2">
                  <span
                    className="font-serif text-[56px] leading-none tracking-tight-display md:text-[68px]"
                    style={{ color: TEAL }}
                  >
                    +$2.29
                  </span>
                  <span className="pb-2 text-body-sm text-ink-soft">/ mo</span>
                </div>
                <p className="mt-4 text-body-sm text-ink-soft">
                  Weather-adjusted, from your setup and local rates.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Modes */}
      <section className="mt-14 md:mt-20">
        <Reveal>
          <SectionHeading
            eyebrow="Two ways to run it"
            title="Start with the app. Add the bridge when you want it."
          />
        </Reveal>
        <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {MODES.map((m, i) => (
            <Reveal key={m.eyebrow} delay={i * 80}>
              <div className="flex h-full flex-col rounded-card border border-hairline bg-surface p-7 shadow-card md:p-8">
                <p className="text-eyebrow uppercase tracking-eyebrow" style={{ color: TEAL_TEXT }}>
                  {m.eyebrow}
                </p>
                <h3 className="mt-3 font-serif text-[24px] leading-tight tracking-tight-card text-ink md:text-[26px]">
                  {m.title}
                </h3>
                <p className="mt-3 text-body text-ink-soft">{m.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </ProjectDetail>
  )
}
