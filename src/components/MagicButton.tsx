import type { ComponentProps, ReactNode } from 'react'
import './MagicButton.css'

interface MagicButtonProps extends ComponentProps<'button'> {
  children: ReactNode
  variant?: 'primary' | 'quiet'
  /** Thin glowing lines on either side, like the Stitch design. */
  wings?: boolean
}

export function MagicButton({ children, variant = 'primary', wings = false, className = '', type = 'button', ...rest }: MagicButtonProps) {
  return (
    <button type={type} className={`magic-btn magic-btn--${variant} ${wings ? 'magic-btn--wings' : ''} ${className}`} {...rest}>
      <span className="magic-btn__gem" aria-hidden="true" />
      <span className="magic-btn__label">{children}</span>
      <span className="magic-btn__gem" aria-hidden="true" />
    </button>
  )
}
