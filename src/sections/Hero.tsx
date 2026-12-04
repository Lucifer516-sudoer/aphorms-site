import { useEffect } from 'react'
import { Container } from '../components/ui'
import './Hero.css'

/* ------------------------------------------------------------------ */
/* Section 1 — reduced to the line alone.                              */
/*                                                                     */
/* The ribbon, subtitle, CTAs, plate card, marginalia note and bottom  */
/* stamp from the original Figma composition were removed on the       */
/* owner's instruction — see docs/DECISIONS.md.                        */
/* ------------------------------------------------------------------ */

/** Fraction of the viewport the hero takes to finish its exit. */
const EXIT_DISTANCE = 0.6

/* Ambient motes: the light in the room. Positions and timings are
 * fixed so the field is identical on every reload rather than jittering
 * between them. Purely decorative, hence aria-hidden. */
const MOTES = [
  { left: 9, top: 30, size: 3, drift: 26, duration: 26, delay: 0 },
  { left: 18, top: 64, size: 2, drift: 18, duration: 31, delay: -6 },
  { left: 27, top: 22, size: 2, drift: 22, duration: 24, delay: -12 },
  { left: 36, top: 76, size: 3, drift: 16, duration: 29, delay: -3 },
  { left: 62, top: 26, size: 2, drift: 24, duration: 27, delay: -9 },
  { left: 71, top: 70, size: 3, drift: 20, duration: 33, delay: -15 },
  { left: 80, top: 38, size: 2, drift: 28, duration: 23, delay: -5 },
  { left: 88, top: 62, size: 3, drift: 14, duration: 30, delay: -18 },
  { left: 47, top: 16, size: 2, drift: 20, duration: 25, delay: -11 },
  { left: 55, top: 84, size: 2, drift: 22, duration: 28, delay: -7 },
] as const

export function Hero() {
  useEffect(() => {
    const root = document.documentElement

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0

    const update = () => {
      frame = 0
      const limit = window.innerHeight * EXIT_DISTANCE
      const progress = Math.min(Math.max(window.scrollY / limit, 0), 1)
      root.style.setProperty('--hero-progress', progress.toFixed(4))
    }

    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })

    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame !== 0) cancelAnimationFrame(frame)
      root.style.removeProperty('--hero-progress')
    }
  }, [])

  return (
    <section className="hero" id="top" aria-labelledby="hero-title" data-parallax>
      <span
        className="hero__glow hero__glow--plum"
        aria-hidden="true"
        data-parallax-layer
        data-speed="0.15"
        data-clamp="80"
      />
      <span
        className="hero__glow hero__glow--rose"
        aria-hidden="true"
        data-parallax-layer
        data-speed="0.10"
        data-clamp="60"
      />

      <div className="hero__motes" aria-hidden="true">
        {MOTES.map((mote) => (
          <span
            key={`${mote.left}-${mote.top}`}
            className="hero__mote"
            style={
              {
                left: `${mote.left}%`,
                top: `${mote.top}%`,
                width: `${mote.size}px`,
                height: `${mote.size}px`,
                '--mote-drift': `${mote.drift}px`,
                '--mote-duration': `${mote.duration}s`,
                '--mote-delay': `${mote.delay}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Everything else is held behind a curtain that pulls downward from
          the headline's own top edge, so the light parts and the type
          arrives inside it. */}
      <div className="hero__reveal">
        <Container className="hero__inner">
          <h1 className="hero__title" id="hero-title">
            {/* Split into explicit lines so the arrival can be staggered
                and the break is composed rather than accidental. Each
                line still wraps on its own at narrow widths. */}
            <span className="hero__line hero__line--first">
              Every <em>thought</em> needs a
            </span>
            <span className="hero__line hero__line--second">
              <em className="hero__title-accent">plate to be tasted</em>.
            </span>
          </h1>

          <p className="hero__signature">
            <span className="hero__signature-inner">- Lucifer516-sudoer</span>
          </p>
        </Container>
      </div>
    </section>
  )
}
