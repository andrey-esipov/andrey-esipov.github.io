import { Header } from './Header'
import { ChapterRail } from './ChapterRail'
import { Hero } from './Hero'
import { Intro } from './Intro'
import { Work } from './Work'
import { Projects } from './Projects'
import { Credentials } from './Credentials'
import { Life } from './Life'
import { Footer } from './Footer'

/** Variant 3 — "The Long Form". A single scrolling narrative in seven chapters. */
export function LongForm() {
  return (
    <>
      <Header />
      <ChapterRail />

      <main id="main-content">
        <Hero />
        <Intro />
        <Work />
        <Projects />
        <Credentials />
        <Life />
      </main>

      <Footer />
    </>
  )
}
