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
/* Insignia — the "Aphorm Royal Insignia" mark                         */
/*                                                                     */
/* The Figma node exports as an empty rounded box (no artwork was      */
/* available), so this is a faithful stand-in built from the design's */
/* own colours: a plum tile carrying a serif A in pale gold.           */
/* ------------------------------------------------------------------ */

export function Insignia({ size = 36, className = '' }: { size?: number; className?: string }) {
  return (
    <span
      className={`insignia${className ? ` ${className}` : ''}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label="Aphorm"
    >
      <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" focusable="false">
        <rect width="40" height="40" rx="4" fill="#3d1a45" />
        <path
          d="M20 9.5 12.4 30.5h3.3l1.7-4.9h8.2l1.7 4.9h3.3L20 9.5Zm-1.5 12.4 3-8.4 3 8.4h-6Z"
          fill="#ffdea5"
        />
      </svg>
    </span>
  )
}
