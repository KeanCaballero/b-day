import type { CSSProperties } from 'react'

/** A small floating island with a crystal shrine, left of the scene. */
export function SkyIsle({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 320 400" overflow="visible" aria-hidden="true">
      <defs>
        <radialGradient id="isle-halo" cx="0.5" cy="0.36" r="0.5">
          <stop offset="0" stopColor="#8fd0ff" stopOpacity="0.3" />
          <stop offset="1" stopColor="#3f7dff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="isle-rock" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#173780" />
          <stop offset="0.4" stopColor="#0b1f50" />
          <stop offset="1" stopColor="#050f2c" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="isle-crystal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2feff" />
          <stop offset="0.5" stopColor="#5bf5ff" />
          <stop offset="1" stopColor="#1f6fe6" />
        </linearGradient>
        <radialGradient id="isle-crystal-glow">
          <stop offset="0" stopColor="#5bf5ff" stopOpacity="0.7" />
          <stop offset="1" stopColor="#5bf5ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="isle-fall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e8f8ff" stopOpacity="0.8" />
          <stop offset="1" stopColor="#a6dcff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <ellipse cx="160" cy="150" rx="170" ry="160" fill="url(#isle-halo)" />

      <path
        d="M20 186C80 174 240 172 300 184L288 206L262 216L270 242L238 260L242 292L204 312L196 350L168 340L150 392L132 332L104 328L96 290L64 272L70 242L40 224Z"
        fill="url(#isle-rock)"
      />
      <path d="M96 290L140 276L168 340M238 260L196 250L168 290" fill="none" stroke="#040c26" strokeOpacity="0.6" strokeWidth="2" />
      <path d="M20 186C80 174 240 172 300 184" fill="none" stroke="#8cc4ff" strokeOpacity="0.38" strokeWidth="2" />
      <path d="M26 184C90 168 230 166 296 180C230 192 90 194 26 184Z" fill="#0c2257" />

      <g fill="#081a44">
        <path d="M34 186L44 152L54 186Z" />
        <path d="M50 184L61 140L72 184Z" />
        <path d="M252 182L262 146L272 182Z" />
        <path d="M268 184L276 160L284 184Z" />
      </g>

      {/* shrine */}
      <rect x="130" y="146" width="60" height="34" fill="#0d2458" />
      <rect x="136" y="150" width="6" height="30" fill="#1c3f86" />
      <rect x="178" y="150" width="6" height="30" fill="#1c3f86" />
      <path d="M150 180V162A10 10 0 0 1 170 162V180Z" fill="#8fe9ff" opacity="0.55" />
      <path d="M118 148Q160 112 202 148Z" fill="#12306e" />
      <path d="M160 124L202 148H160Z" fill="#6fa8ff" opacity="0.18" />

      {/* floating crystal */}
      <g className="isle__crystal">
        <circle cx="160" cy="86" r="34" fill="url(#isle-crystal-glow)" />
        <path d="M160 58L172 86L160 116L148 86Z" fill="url(#isle-crystal)" />
        <path d="M160 58L160 116" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1" />
      </g>

      {/* waterfall */}
      <rect x="226" y="190" width="9" height="200" rx="4.5" fill="url(#isle-fall)" />
      <line className="castle__flow" x1="229" y1="190" x2="229" y2="350" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="8 20" />
    </svg>
  )
}
