import { useId } from 'react'
import { svgId } from '../../lib/css'

/** A dark stone column with an arch and a hanging slime banner, framing the scene edge. */
export function Pillar({ className, lantern = false }: { className?: string; lantern?: boolean }) {
  const uid = svgId(useId())
  const ref = (name: string) => `${uid}-${name}`

  return (
    <svg className={className} viewBox="0 0 260 1000" preserveAspectRatio="xMinYMax meet" aria-hidden="true">
      <defs>
        <linearGradient id={ref('column')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#01050f" />
          <stop offset="0.55" stopColor="#0a1a40" />
          <stop offset="0.82" stopColor="#12306a" />
          <stop offset="1" stopColor="#050e26" />
        </linearGradient>
        <linearGradient id={ref('banner')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d428f" />
          <stop offset="1" stopColor="#0a1c4d" />
        </linearGradient>
        <radialGradient id={ref('lamp')}>
          <stop offset="0" stopColor="#ffe2a2" stopOpacity="0.9" />
          <stop offset="0.35" stopColor="#ffb85c" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ffb85c" stopOpacity="0" />
        </radialGradient>
      </defs>

      <path d="M126 150C190 132 250 80 280 -10" fill="none" stroke="#050d26" strokeWidth="42" />
      <path d="M128 176C198 154 262 100 302 0" fill="none" stroke="#6fa8ff" strokeOpacity="0.16" strokeWidth="2" />

      <rect x="34" y="0" width="92" height="1000" fill={`url(#${ref('column')})`} />
      <rect x="58" y="170" width="3" height="700" fill="#78aaff" opacity="0.08" />
      <rect x="86" y="170" width="3" height="700" fill="#78aaff" opacity="0.1" />
      <rect x="120" y="0" width="4" height="1000" fill="#6fa8ff" opacity="0.16" />
      <path d="M18 128H142V150H18Z" fill="#081636" />
      <path d="M26 150H134V162H26Z" fill="#0d2250" />
      <path d="M18 128H142" stroke="#6fa8ff" strokeOpacity="0.25" strokeWidth="2" />
      <path d="M22 872H138V890H22Z" fill="#0a1a40" />
      <path d="M14 890H146V1000H14Z" fill="#040b1f" />

      {/* banner */}
      <rect x="118" y="206" width="112" height="5" rx="2.5" fill="#1b2f5e" />
      <path d="M132 212H214V548L173 598L132 548Z" fill={`url(#${ref('banner')})`} stroke="#8cc8ff" strokeOpacity="0.3" strokeWidth="1.5" />
      <path d="M141 224H205V540L173 578L141 540Z" fill="none" stroke="#f6cf72" strokeOpacity="0.28" strokeWidth="1" />
      <path d="M173 250L179 262L173 274L167 262Z" fill="#a8f1ff" opacity="0.5" />
      <path d="M173 492L179 504L173 516L167 504Z" fill="#a8f1ff" opacity="0.5" />
      {/* slime emblem */}
      <path
        d="M173 342C198 360 212 392 208 416C204 436 142 436 138 416C134 392 148 360 173 342Z"
        fill="#5bf5ff"
        fillOpacity="0.1"
        stroke="#b4f2ff"
        strokeOpacity="0.7"
        strokeWidth="2"
      />
      <circle cx="162" cy="404" r="3.2" fill="#b4f2ff" opacity="0.8" />
      <circle cx="184" cy="404" r="3.2" fill="#b4f2ff" opacity="0.8" />
      <path d="M158 344L161 326L168 336L173 320L178 336L185 326L188 344Z" fill="none" stroke="#f6cf72" strokeOpacity="0.65" strokeWidth="1.6" strokeLinejoin="round" />

      {lantern && (
        <g className="pillar__lantern">
          <line x1="226" y1="211" x2="226" y2="262" stroke="#1b2f5e" strokeWidth="2" />
          <circle cx="226" cy="284" r="46" fill={`url(#${ref('lamp')})`} />
          <path d="M216 266H236L240 278V294L236 304H216L212 294V278Z" fill="#0d1d44" stroke="#f6cf72" strokeOpacity="0.5" />
          <rect x="219" y="274" width="14" height="22" rx="3" fill="#ffd98a" opacity="0.9" />
        </g>
      )}
    </svg>
  )
}
