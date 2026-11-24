import { Container, Insignia } from '../components/ui'
import './Footer.css'

/** Deliberate addition: Figma ships no footer. Kept quiet and typographic. */
export function Footer() {
  return (
    <footer className="site-footer">
      <Container className="site-footer__inner">
        <div className="site-footer__brand">
          <Insignia size={26} />
          <div>
            <p className="site-footer__wordmark">Aphorm</p>
            <p className="site-footer__tagline">
              Every thought deserves a plate to be tasted.
            </p>
          </div>
        </div>

        <nav className="site-footer__nav" aria-label="Footer">
          <a href="#tenets">Philosophy</a>
          <a href="#pillars">The Library</a>
          <a href="#sandbox">Taste a Thought</a>
          <a href="#invitation">Begin</a>
        </nav>

        <p className="site-footer__signoff">
          <span>aphorms.casa</span>
          <span aria-hidden="true">•</span>
          <span>- Lucifer516-sudoer</span>
        </p>
      </Container>
    </footer>
  )
}
