import { Container, Insignia } from '../components/ui'
import './Header.css'

/**
 * Quiet top bar. Figma reserves an 80px band above the hero but ships no
 * nav artwork, so this fills that band using the design's own vocabulary
 * (Inter, uppercase, tracked, gold accent). Recorded as a deliberate
 * deviation in docs/DECISIONS.md.
 */
export function Header() {
  return (
    <header className="site-header">
      <Container className="site-header__inner">
        <a className="site-header__brand" href="#top">
          <Insignia size={30} />
          <span className="site-header__wordmark">Aphorm</span>
        </a>

        <nav className="site-header__nav" aria-label="Primary">
          <a href="#tenets">Philosophy</a>
          <a href="#pillars">The Library</a>
          <a href="#sandbox">Taste a Thought</a>
          <a className="site-header__cta" href="#invitation">
            Begin
          </a>
        </nav>
      </Container>
    </header>
  )
}
