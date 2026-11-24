import { useState } from 'react'
import { Button, Container, Icon, Insignia } from '../components/ui'
import './Hero.css'

export function Hero() {
  const [bookmarked, setBookmarked] = useState(false)
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <span className="hero__glow hero__glow--plum" aria-hidden="true" />
      <span className="hero__glow hero__glow--rose" aria-hidden="true" />

      <Container className="hero__inner">
        <div className="hero__intro">
          <p className="hero__ribbon">
            <span className="hero__dot hero__dot--gold" aria-hidden="true" />
            <span>Proclamation № 01 — The Sanctuary of Mind</span>
            <span className="hero__dot hero__dot--grey" aria-hidden="true" />
            <span>aphorms.casa</span>
          </p>

          <h1 className="hero__title" id="hero-title">
            Every <em>thought</em> deserves a{' '}
            <em className="hero__title-accent">plate to be tasted</em>.
          </h1>

          <p className="hero__subtitle">
            A quiet personal library engineered to capture spontaneous ideas, preserve
            philosophical musings, and cultivate reflections without the algorithmic noise of
            the modern square.
          </p>

          <div className="hero__ctas">
            <Button variant="primary" href="#invitation">
              <Icon name="icon-cta-open" width={17} height={15} />
              Open your personal library
            </Button>
            <Button variant="secondary" href="#tenets">
              <Icon name="icon-cta-read" width={15} height={12} />
              Read the philosophy
            </Button>
          </div>
        </div>

        <div className="hero__vitrine">
          <aside className="hero__marginalia">
            <p className="hero__marginalia-label">Marginalia</p>
            <p className="hero__marginalia-quote">
              “We do not hoard thoughts for audience; we decant them for understanding.”
            </p>
            <p className="hero__marginalia-folio">Folio 12 • Marginal Codex</p>
          </aside>

          <article className="plate">
            <span className="plate__crest" aria-hidden="true" />

            <header className="plate__head">
              <div className="plate__ident">
                <Insignia size={36} />
                <div className="plate__ident-text">
                  <p className="plate__number">Tasting Plate № 408</p>
                  <p className="plate__ledger">Archived in Private Ledger</p>
                </div>
              </div>
              <span className="plate__seal">
                <Icon name="icon-lock" width={9} height={12} />
                Vault Encrypted
              </span>
            </header>

            <blockquote className="plate__quote">
              “Is wisdom simply memory held with gentleness?”
            </blockquote>

            <p className="plate__body">
              The evening rain arrived without fanfare, silencing the courtyard bricks. For
              three years I sought to solve the tension between ambition and stillness, only
              to observe tonight that the question itself was an intrusion upon the evening
              tea.
            </p>

            <footer className="plate__foot">
              <div className="plate__meta-group">
                <span className="plate__drafted">
                  <Icon name="icon-clock" width={14} height={14} />
                  Drafted 02:14 AM
                </span>
                <span className="plate__dot" aria-hidden="true" />
                <span className="plate__notes">2 Marginalia Notes</span>
              </div>

              <div className="plate__tags">
                <span className="plate__tag">ephemera</span>
                <span className="plate__tag">solitude</span>
                <button
                  className="plate__bookmark"
                  type="button"
                  aria-label="Bookmark this plate"
                  aria-pressed={bookmarked}
                  onClick={() => setBookmarked((current) => !current)}
                >
                  <Icon name="icon-bookmark" width={12} height={13} />
                </button>
              </div>
            </footer>
          </article>
        </div>

        <p className="hero__stamp">
          <Icon name="icon-stamp" width={15} height={14} />
          Tactile Archival Folio • Preserved Upon Linen Vellum
        </p>
      </Container>
    </section>
  )
}
