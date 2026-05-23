import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { VirtuousLoop } from '../components/VirtuousLoop'
import { PlatformModules } from '../components/PlatformModules'
import { Pricing } from '../components/Pricing'
import { CtaFooter } from '../components/CtaFooter'

export function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <VirtuousLoop />
        <PlatformModules />
        <Pricing />
      </main>
      <CtaFooter />
    </>
  )
}
