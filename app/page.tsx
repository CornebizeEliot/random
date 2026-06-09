import { Navbar } from '@/components/sections/navbar'
import { Hero } from '@/components/sections/hero'
import { Marquee } from '@/components/sections/marquee'
import { Stats } from '@/components/sections/stats'
import { Services } from '@/components/sections/services'
import { Process } from '@/components/sections/process'
import { Results } from '@/components/sections/results'
import { CTA } from '@/components/sections/cta'
import { Footer } from '@/components/sections/footer'

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Marquee />
      <Stats />
      <Services />
      <Process />
      <Results />
      <CTA />
      <Footer />
    </main>
  )
}
