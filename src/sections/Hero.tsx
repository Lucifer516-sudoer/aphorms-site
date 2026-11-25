import { Container } from '../components/ui'
import './Hero.css'

/* Section 1 — reduced to the line alone.
 * The proclamation ribbon, subtitle, CTAs, tasting-plate card, marginalia
 * note and bottom stamp were removed on the owner's instruction: the quote
 * is the whole focus. Recorded in docs/DECISIONS.md. */

export function Hero() {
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
