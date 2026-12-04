import { useId, useState } from 'react'
import { Container, Icon } from '../components/ui'
import './Sandbox.css'

const DEFAULT_TITLE = 'On the Quietness of Dawn'
const DEFAULT_BODY =
  'Silence is not the absence of sound, but the presence of attention.'

/**
 * Section 6 — Interactive Taste Test.
 * The only live widget on the page: typing updates the plate draft,
 * and affixing the seal gives explicit save feedback.
 */
export function Sandbox() {
  const titleId = useId()
  const bodyId = useId()

  const [title, setTitle] = useState(DEFAULT_TITLE)
  const [body, setBody] = useState(DEFAULT_BODY)
  const [sealed, setSealed] = useState(false)
  /* SPEC §7: affixing increments the draft plate number rather than reusing one. */
  const [plateNo, setPlateNo] = useState(408)

  const handleTitle = (value: string) => {
    setTitle(value)
    setSealed(false)
  }

  const handleBody = (value: string) => {
    setBody(value)
    setSealed(false)
  }

  const handleAffix = () => {
    setSealed(true)
    setPlateNo((current) => current + 1)
  }

  return (
    <section className="sandbox" id="sandbox" aria-labelledby="sandbox-title" data-reveal data-parallax>
      <Container className="sandbox__inner">
        <header className="sandbox__head">
          <p className="sandbox__label">Interactive Trial</p>
          <h2 className="sandbox__title" id="sandbox-title">
            Taste a Thought Right Now
          </h2>
          <p className="sandbox__sub">
            Inscribe an unfiltered observation into the sandbox below. Watch it set onto an
            illuminated parchment plate.
          </p>
        </header>

        <div className="sandbox-card" data-parallax-layer data-speed="0.05" data-clamp="20">
          <div className="sandbox-card__head">
            <p className="sandbox-card__status">
              <span className="sandbox-card__dot" aria-hidden="true" />
              Live Inscription Plate
            </p>
            <p className="sandbox-card__engine">aphorms.casa Vellum Engine</p>
          </div>

          <div className="sandbox-card__fields">
            <div className="field">
              <label className="visually-hidden" htmlFor={titleId}>
                Thought title
              </label>
              <input
                className="field__title"
                id={titleId}
                type="text"
                value={title}
                placeholder="Name this thought"
                onChange={(event) => handleTitle(event.target.value)}
              />
            </div>

            <div className="field">
              <label className="visually-hidden" htmlFor={bodyId}>
                Thought body
              </label>
              <textarea
                className="field__body"
                id={bodyId}
                rows={4}
                value={body}
                placeholder="Write without an audience in mind…"
                onChange={(event) => handleBody(event.target.value)}
              />
            </div>
          </div>

          <div className="sandbox-deck">
            <div className="sandbox-deck__meta">
              <span className="sandbox-deck__chip">ephemera</span>
              <span className="sandbox-deck__folio">
                Plate № {sealed ? plateNo : 'Draft'}
              </span>
            </div>

            <button className="sandbox-deck__cta" type="button" onClick={handleAffix}>
              <Icon name="icon-stamp" width={15} height={14} />
              {sealed ? 'Sealed' : 'Affix Seal & Taste'}
            </button>
          </div>

          <p className="sandbox-card__feedback" role="status" aria-live="polite">
            {sealed
              ? 'Sealed into the private ledger. Edit any field to open the draft again.'
              : ''}
          </p>
        </div>
      </Container>
    </section>
  )
}
