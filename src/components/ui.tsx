import type { CSSProperties, ReactNode } from 'react'
import './ui.css'

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

type ContainerProps = {
  children: ReactNode
  className?: string
}

/** Max-width 1280px content wrapper with responsive side gutters. */
export function Container({ children, className = '' }: ContainerProps) {
  return <div className={`container${className ? ` ${className}` : ''}`}>{children}</div>
}

/* ------------------------------------------------------------------ */
/* Button                                                              */
/* ------------------------------------------------------------------ */

type ButtonVariant = 'primary' | 'secondary' | 'gold' | 'quiet'

type ButtonProps = {
  children: ReactNode
  variant?: ButtonVariant
  href?: string
  type?: 'button' | 'submit'
  className?: string
  style?: CSSProperties
  onClick?: () => void
  disabled?: boolean
  ariaLabel?: string
}

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: 'btn--primary',
  secondary: 'btn--secondary',
  gold: 'btn--gold',
  quiet: 'btn--quiet',
}

export function Button({
  children,
  variant = 'primary',
  href,
  type = 'button',
  className = '',
  style,
  onClick,
  disabled,
  ariaLabel,
}: ButtonProps) {
  const classes = `btn ${VARIANT_CLASS[variant]}${className ? ` ${className}` : ''}`

  if (href) {
    return (
      <a className={classes} href={href} style={style} aria-label={ariaLabel}>
        {children}
      </a>
    )
  }

  return (
    <button
      className={classes}
      type={type}
      style={style}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  )
}

/* ------------------------------------------------------------------ */
/* Icon — local SVG from public/img                                    */
/* ------------------------------------------------------------------ */

/**
 * Every filename in `public/img`, minus `.svg`. Typing `IconName` means a
 * typo is a compile error rather than a silent 404 (SPEC §9.9).
 */
export type IconName =
  | 'icon-affix-seal'
  | 'icon-anatomy-bookmark'
  | 'icon-book-row'
  | 'icon-bookmark'
  | 'icon-bookshelf'
  | 'icon-bullet'
  | 'icon-clock'
  | 'icon-cta-open'
  | 'icon-cta-read'
  | 'icon-guarantee-offline'
  | 'icon-guarantee-sealed'
  | 'icon-guarantee-zero-algo'
  | 'icon-lock'
  | 'icon-margin-note'
  | 'icon-private-lock'
  | 'icon-quill'
  | 'icon-reader'
  | 'icon-royal-seal'
  | 'icon-salon'
  | 'icon-seal-intact'
  | 'icon-stamp'
  | 'icon-tenet-label'
  | 'icon-thought-plate'
  | 'icon-thought-plate-sm'
  | 'icon-writer'

type IconProps = {
  name: IconName
  width: number
  height: number
  className?: string
}

/**
 * Renders one of the Figma-exported SVGs from `public/img`.
 * Always decorative (`alt=""`) — every icon sits beside real text.
 */
export function Icon({ name, width, height, className = '' }: IconProps) {
  return (
    <img
      className={`icon${className ? ` ${className}` : ''}`}
      src={`/img/${name}.svg`}
      alt=""
      aria-hidden="true"
      width={width}
      height={height}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Insignia — the Aphorm brand mark, "The Ruled A"                     */
/*                                                                     */
/* A flat lettermark with no container of its own, so it needs no       */
/* background or rounding. Two files because it must invert on the      */
/* dark Grand Invitation: `variant="gold"` is for dark backgrounds.     */
/* ------------------------------------------------------------------ */

export function Insignia({
  size = 36,
  variant = 'plum',
  className = '',
}: {
  size?: number
  variant?: 'plum' | 'gold'
  className?: string
}) {
  return (
    <img
      className={`insignia${className ? ` ${className}` : ''}`}
      src={variant === 'gold' ? '/assets/aphorm-mark-gold.svg' : '/assets/aphorm-mark.svg'}
      alt="Aphorm"
      width={size}
      height={size}
    />
  )
}
