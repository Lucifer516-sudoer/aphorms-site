import { Footer } from './sections/Footer'
import { Header } from './sections/Header'
import { Hero } from './sections/Hero'
import { Invitation } from './sections/Invitation'
import { Pillars } from './sections/Pillars'
import { Sandbox } from './sections/Sandbox'
import { Tenets } from './sections/Tenets'
import { Anatomy } from './sections/Anatomy'
import { DualRitual } from './sections/DualRitual'
import { useParallax } from './hooks/useParallax'
import { useReveal } from './hooks/useReveal'

export function App() {
  useReveal()
  useParallax()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      {/* tabIndex={-1} lets the skip link move focus, not just scroll. */}
      <main id="main" tabIndex={-1}>
        <Hero />
        <Tenets />
        <Pillars />
        <Anatomy />
        <DualRitual />
        <Sandbox />
        <Invitation />
      </main>
      <Footer />
    </>
  )
}
