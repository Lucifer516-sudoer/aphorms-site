import { Container, Icon } from '../components/ui'
import { ANATOMY_FEATURES } from '../data/content'
import './Anatomy.css'

export function Anatomy() {
  return (
    <section className="anatomy" id="anatomy" aria-labelledby="anatomy-title" data-reveal data-parallax>
      <Container className="anatomy__inner">
        <header className="anatomy__head">
          <p className="anatomy__label">Product Dissection</p>
          <h2 className="anatomy__title" id="anatomy-title">
            The Anatomy of a Thought Plate
          </h2>
          <p className="anatomy__sub">
            Every contemplation is elevated into an illuminated artifact. Here is how Aphorm
            structures the solitary thought.
          </p>
        </header>

        <div className="anatomy__grid">
          {/* Left: the dissected plate */}
          <article className="anatomy-card" data-parallax-layer data-speed="0.08" data-clamp="30">
            <div className="anatomy-card__callout anatomy-card__callout--head">
              <div className="anatomy-card__ident">
                <span className="anatomy-card__eyebrow">
                  <span className="anatomy-card__dot" aria-hidden="true" />
                  Plate № 219 • Epistolary Provenance
                </span>
                <p className="anatomy-card__name">On the Architecture of Solitude</p>
              </div>
              <div className="anatomy-card__state">
                <span className="anatomy-card__state-label">State</span>
                <span className="anatomy-card__state-chip">
                  <Icon name="icon-private-lock" width={9} height={11} />
                  Strictly Private
                </span>
              </div>
            </div>

            <div className="anatomy-card__callout anatomy-card__callout--body">
              <p className="anatomy-card__quote">
                “The house was quiet, and the world was calm. The reader became the book.”
              </p>
              <p className="anatomy-card__prose">
                When the surrounding noise ceases, the mind ceases to defend itself. It stops
                rehearsing rebuttal and begins genuine contemplation.
              </p>
            </div>

            <div className="anatomy-card__callout anatomy-card__callout--foot">
              <div className="anatomy-card__meta">
                <span className="anatomy-card__seal">
                  <Icon name="icon-seal-intact" width={11} height={13} />
                  Seal Intact
                </span>
                <span className="anatomy-card__bullet" aria-hidden="true">
                  •
                </span>
                <span className="anatomy-card__archived">Archived in Lisbon</span>
              </div>

              <div className="anatomy-card__margin">
                <span className="anatomy-card__margin-chip">
                  <Icon name="icon-margin-note" width={11} height={11} />
                  Margin Note
                </span>
                <span
                  className="anatomy-card__round"
                  role="img"
                  aria-label="Bookmark margin note"
                >
                  <Icon name="icon-anatomy-bookmark" width={12} height={13} />
                </span>
              </div>
            </div>
          </article>

          {/* Right: three feature cards */}
          <div className="anatomy__features">
            {ANATOMY_FEATURES.map((feature) => (
              <article className="anatomy-feature" key={feature.index}>
                <div className="anatomy-feature__head">
                  <span className="anatomy-feature__index" aria-hidden="true">
                    {feature.index}
                  </span>
                  <h3 className="anatomy-feature__title">{feature.title}</h3>
                </div>
                <p className="anatomy-feature__body">{feature.body}</p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
