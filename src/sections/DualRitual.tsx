import { Container, Icon } from '../components/ui'
import './DualRitual.css'

const READER_BULLETS = [
  'Zero banner distractions, sidebars, or unsolicited recommendation carousels.',
  'Aphorisms presented in slow rhythm, encouraging deep intellectual digestion.',
]

const WRITER_BULLETS = [
  'Controls automatically fade into vellum upon keystroke entry.',
  'Ephemeral keyboard-driven tagging for instant categorization without friction.',
  'Distraction-free typewriter scrolling that holds your active sentence centered.',
]

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="ritual__list">
      {items.map((item) => (
        <li key={item}>
          <Icon name="icon-bullet" width={11} height={14} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function DualRitual() {
  return (
    <section className="ritual" id="ritual" aria-labelledby="ritual-title" data-reveal data-parallax>
      <Container className="ritual__inner">
        <header className="ritual__head">
          <p className="ritual__label">The Dual Ritual</p>
          <h2 className="ritual__title" id="ritual-title">
            Reading Cadence &amp; Writing Sanctuary
          </h2>
          <p className="ritual__sub">
            Crafted with equal reverence for both the stillness of reading and the uninhibited
            flow of authorial creation.
          </p>
        </header>

        <div className="ritual__grid">
          {/* Reader */}
          <article className="ritual-card" data-parallax-layer data-speed="0.06" data-clamp="25">
            <header className="ritual-card__head">
              <p className="ritual-card__label">
                <Icon name="icon-reader" width={20} height={16} />
                The Reading Cadence
              </p>
              <span className="ritual-card__chip">Golden Ratio Rhythm</span>
            </header>

            <div className="ritual-frame">
              <p className="ritual-frame__eyebrow">Cadence Study</p>
              <blockquote className="ritual-frame__quote">
                “To read an aphorism is not to receive an answer, but to be handed a magnifying
                glass turned toward one’s own quiet interior.”
              </blockquote>
              <p className="ritual-frame__meta">
                <span>Font: Newsreader 19px</span>
                <span className="ritual-frame__sep" aria-hidden="true">
                  •
                </span>
                <span>Measure: 65 Characters</span>
              </p>
            </div>

            <Bullets items={READER_BULLETS} />
          </article>

          {/* Writer */}
          <article className="ritual-card" data-parallax-layer data-speed="0.06" data-clamp="25">
            <header className="ritual-card__head">
              <p className="ritual-card__label">
                <Icon name="icon-writer" width={18} height={18} />
                The Writing Ritual
              </p>
              <span className="ritual-card__chip">Sanctuary Mode</span>
            </header>

            <div className="ritual-frame">
              <p className="ritual-frame__status">
                <span>Focus Quill Active</span>
                <span className="ritual-frame__steady">
                  <span className="ritual-frame__dot" aria-hidden="true" />
                  Ink Steady
                </span>
              </p>
              <p className="ritual-frame__prompt">Write until the thought resolves...</p>
            </div>

            <Bullets items={WRITER_BULLETS} />
          </article>
        </div>
      </Container>
    </section>
  )
}
