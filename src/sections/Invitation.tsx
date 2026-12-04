import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import { Container, Icon, Insignia } from '../components/ui'
import './Invitation.css'

const GUARANTEES = [
  { icon: 'icon-guarantee-sealed', label: 'Cryptographically Sealed' },
  { icon: 'icon-guarantee-zero-algo', label: 'Zero Algorithms' },
  { icon: 'icon-guarantee-offline', label: 'Offline & Synced' },
] as const

/** Section 7 — Grand Invitation & Seal of Access (the only dark band). */
export function Invitation() {
  const emailId = useId()
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = email.trim()

    if (!trimmed) {
      setMessage('Enter an address to reserve your vault.')
      setIsError(true)
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setMessage('That address does not look complete.')
      setIsError(true)
      return
    }

    setMessage('Your private vault is reserved. Watch for the seal.')
    setIsError(false)
  }

  return (
    <section className="invite" id="invitation" aria-labelledby="invite-title" data-reveal data-parallax>
      <span
        className="invite__halo"
        aria-hidden="true"
        data-parallax-layer
        data-speed="0.12"
        data-clamp="50"
      />

      <Container className="invite__inner">
        <span className="invite__emblem" aria-hidden="true">
          <Insignia size={40} variant="gold" />
        </span>

        <h2 className="invite__title" id="invite-title">
          Claim your private bookshelf in the library.
        </h2>

        <p className="invite__sub">
          Begin transcribing your ephemeral reflections into enduring thought plates. Enter
          your correspondence to reserve your private vault at aphorms.casa.
        </p>

        <form className="invite__form" onSubmit={handleSubmit} noValidate>
          <label className="visually-hidden" htmlFor={emailId}>
            Email address
          </label>
          <input
            className="invite__input"
            id={emailId}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="your.intellect@domain.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              setMessage('')
              setIsError(false)
            }}
            aria-describedby={`${emailId}-status`}
            aria-invalid={isError}
          />
          <button className="invite__cta" type="submit">
            <Icon name="icon-affix-seal" width={16} height={15} />
            Affix Seal
          </button>
        </form>

        <p
          className={isError ? 'invite__status invite__status--error' : 'invite__status'}
          id={`${emailId}-status`}
          role="status"
          aria-live="polite"
        >
          {message}
        </p>

        <ul className="invite__guarantees">
          {GUARANTEES.map((item) => (
            <li key={item.label}>
              <Icon name={item.icon} width={13} height={13} />
              {item.label}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
