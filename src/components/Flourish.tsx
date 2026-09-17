import { useId } from 'react'
import { svgId } from '../lib/css'

/** Thin ornamental divider with a centre crystal. */
export function Flourish({ className = '' }: { className?: string }) {
  const line = `${svgId(useId())}-line`
  return (
    <svg className={`flourish ${className}`} viewBox="0 0 520 28" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={line} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5bf5ff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#c6f7ff" />
          <stop offset="1" stopColor="#5bf5ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M8 14H222" stroke={`url(#${line})`} strokeWidth="1.2" />
      <path d="M298 14H512" stroke={`url(#${line})`} strokeWidth="1.2" />
      <path d="M222 14C232 14 236 5 245 7C251 9 250 16 244 16" stroke="#a8f1ff" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M298 14C288 14 284 5 275 7C269 9 270 16 276 16" stroke="#a8f1ff" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M260 2L268 14L260 26L252 14Z" fill="#e2fbff" />
      <path d="M260 7L264.5 14L260 21L255.5 14Z" fill="#5bf5ff" />
    </svg>
  )
}
