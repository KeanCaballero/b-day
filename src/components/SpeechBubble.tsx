import type { ReactNode } from 'react'
import { messages } from '../config/birthday'
import { vars } from '../lib/css'
import './SpeechBubble.css'

interface SpeechBubbleProps {
  children: ReactNode
  /** Which side the little tail points to. */
  tail?: 'bottom-left' | 'bottom-right' | 'left' | 'right'
  delay?: number
  className?: string
}

export function SpeechBubble({ children, tail = 'bottom-left', delay = 0, className = '' }: SpeechBubbleProps) {
  return (
    <p className={`bubble enter-pop ${className}`} data-tail={tail} style={vars({ '--d': `${delay}ms` })}>
      {messages.mascot.name && <span className="bubble__name">{messages.mascot.name}</span>}
      {children}
    </p>
  )
}
