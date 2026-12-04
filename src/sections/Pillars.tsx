import { Container, Icon } from '../components/ui'
import type { IconName } from '../components/ui'
import { PILLARS, SALON_QUOTES } from '../data/content'
import './Pillars.css'

/** The four bento cells, in Figma grid order. */
const CHAMBERS = [
  { icon: 'icon-thought-plate' },
  { icon: 'icon-bookshelf' },
  { icon: 'icon-quill' },
  { icon: 'icon-salon' },
] as const satisfies readonly { icon: IconName }[]

export function Pillars() {
  const [plate, shelves, quill, salon] = PILLARS

  return (
    <section className="pillars" id="pillars" aria-labelledby="pillars-title" data-reveal data-parallax>
      <Container className="pillars__inner">
        <header className="pillars__head">
          <div className="pillars__heading">
            <p className="pillars__label">Architectural Chambers</p>
            <h2 className="pillars__title" id="pillars-title">
              The Four Pillars of the Library
            </h2>
          </div>
          <p className="pillars__lede">
            Conceived as distinct sanctums within an intellectual estate, balancing solitary
            contemplation with deliberate curation.
          </p>
        </header>

        <div className="pillars__grid">
          {/* A — The Private Thought Plate */}
          <article className="pillar pillar--a">
            <div className="pillar__head">
              <span className="pillar__icon" data-parallax-layer data-speed="0.10" data-clamp="25">
                <Icon name={CHAMBERS[0].icon} width={17} height={15} />
              </span>
              <div className="pillar__meta">
                <p className="pillar__chamber">{plate.chamber}</p>
                <h3 className="pillar__name">{plate.title}</h3>
              </div>
            </div>
            <p className="pillar__body">{plate.body}</p>
            <div className="pillar__preview plate-preview">
              <div className="plate-preview__head">
                <span className="plate-preview__eyebrow">Folio Excerpt</span>
                <span className="plate-preview__folio">
                <Icon name="icon-thought-plate-sm" width={9} height={12} />
                  Plate № 102
                </span>
              </div>
              <p className="plate-preview__quote">
                “Clarity does not arrive through haste; it precipitates in stillness.”
              </p>
              <p className="plate-preview__foot">Saved to Philosophy Vault</p>
            </div>
          </article>

          {/* B — Living Bookshelves */}
          <article className="pillar pillar--b">
            <div className="pillar__head">
              <span className="pillar__icon" data-parallax-layer data-speed="0.10" data-clamp="25">
                <Icon name={CHAMBERS[1].icon} width={15} height={18} />
              </span>
              <div className="pillar__meta">
                <p className="pillar__chamber">{shelves.chamber}</p>
                <h3 className="pillar__name">{shelves.title}</h3>
              </div>
            </div>
            <p className="pillar__body">{shelves.body}</p>
            <div className="pillar__preview shelf-preview">
              <div className="shelf-row">
                <Icon name="icon-book-row" width={15} height={12} />
                <span className="shelf-row__title">On Solitude &amp; Silence</span>
                <span className="shelf-row__count">34 Plates</span>
              </div>
              <div className="shelf-row">
                <Icon name="icon-book-row" width={15} height={12} />
                <span className="shelf-row__title">Metaphors of Architecture</span>
                <span className="shelf-row__count">19 Plates</span>
              </div>
            </div>
          </article>

          {/* C — The Distraction-Free Quill */}
          <article className="pillar pillar--c">
            <div className="pillar__head">
              <span className="pillar__icon" data-parallax-layer data-speed="0.10" data-clamp="25">
                <Icon name={CHAMBERS[2].icon} width={15} height={13} />
              </span>
              <div className="pillar__meta">
                <p className="pillar__chamber">{quill.chamber}</p>
                <h3 className="pillar__name">{quill.title}</h3>
              </div>
            </div>
            <p className="pillar__body">{quill.body}</p>
            <div className="pillar__preview quill-preview">
              <span className="quill-preview__dot" aria-hidden="true" />
              <span className="quill-preview__label">Auto-Vellum Save</span>
              <span className="quill-preview__sep" aria-hidden="true">
                •
              </span>
              <span className="quill-preview__label">Focus Sanctuary Active</span>
            </div>
          </article>

          {/* D — The Public Salon (kept per user decision: Figma wins) */}
          <article className="pillar pillar--d">
            <div className="pillar__head">
              <span className="pillar__icon" data-parallax-layer data-speed="0.10" data-clamp="25">
                <Icon name={CHAMBERS[3].icon} width={17} height={17} />
              </span>
              <div className="pillar__meta">
                <p className="pillar__chamber">{salon.chamber}</p>
                <h3 className="pillar__name">{salon.title}</h3>
              </div>
            </div>
            <p className="pillar__body">{salon.body}</p>
            <div className="pillar__preview salon-preview">
              {SALON_QUOTES.map((item) => (
                <figure className="salon-card" key={item.name}>
                  <span
                    className="salon-card__avatar"
                    data-initial={item.initial}
                    aria-hidden="true"
                  >
                    {item.initial}
                  </span>
                  <figcaption className="salon-card__name">{item.name}</figcaption>
                  <blockquote className="salon-card__quote">{item.quote}</blockquote>
                </figure>
              ))}
            </div>
          </article>
        </div>
      </Container>
    </section>
  )
}
