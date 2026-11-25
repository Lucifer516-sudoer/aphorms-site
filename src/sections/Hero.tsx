import { useEffect } from 'react'
import { Container } from '../components/ui'
import './Hero.css'

/* Section 1 — reduced to the line alone.
 * The proclamation ribbon, subtitle, CTAs, tasting-plate card, marginalia
 * note and bottom stamp were removed on the owner's instruction: the quote
 * is the whole focus. Recorded in docs/DECISIONS.md. */

/** Fraction of the viewport the hero takes to finish its exit. */
const EXIT_DISTANCE = 0.6

export function Hero() {
  useEffect(() => {
    // Reduced-motion users get a static hero: no listener, progress stays 0.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const root = document.documentElement
    let frame = 0

    const update = () => {
      frame = 0
      const range = window.innerHeight * EXIT_DISTANCE
      const progress = range > 0 ? window.scrollY / range : 0
      root.style.setProperty(
        '--hero-progress',
        Math.min(1, Math.max(0, progress)).toFixed(4),
      )
    }

    const schedule = () => {
      if (frame) return
      frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })

    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) cancelAnimationFrame(frame)
      root.style.removeProperty('--hero-progress')
    }
  }, [])

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <span className="hero__glow hero__glow--plum" aria-hidden="true" />
      <span className="hero__glow hero__glow--rose" aria-hidden="true" />

      <Container className="hero__inner">
        <h1 className="hero__title" id="hero-title">
          Every <em>thought</em> needs a{' '}
          <em className="hero__title-accent">plate to be tasted</em>.
        </h1>

        <p className="hero__signature">- Lucifer516-sudoer</p>
      </Container>
    </section>
  )
}
