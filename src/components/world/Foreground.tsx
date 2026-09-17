import { useId } from 'react'
import { svgId } from '../../lib/css'

interface Paint {
  petal: string
  glow: string
  rock: string
}

function PaintDefs({ petal, glow, rock }: Paint) {
  return (
    <defs>
      <radialGradient id={petal} cx="0.5" cy="0.9" r="1">
        <stop offset="0" stopColor="#ecfcff" />
        <stop offset="0.45" stopColor="#7fd8ff" />
        <stop offset="1" stopColor="#2a7fff" />
      </radialGradient>
      <radialGradient id={glow}>
        <stop offset="0" stopColor="#5bd0ff" stopOpacity="0.55" />
        <stop offset="1" stopColor="#5bd0ff" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={rock} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0a1838" />
        <stop offset="1" stopColor="#020612" />
      </linearGradient>
    </defs>
  )
}

function Flower({ x, y, scale = 1, paint }: { x: number; y: number; scale?: number; paint: Paint }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle r="30" fill={`url(#${paint.glow})`} />
      <path d="M-4 30C-8 16 -6 8 0 0" stroke="#0e3354" strokeWidth="2.4" fill="none" />
      <path d="M-5 22C-18 18 -24 8 -24 -2C-14 4 -8 12 -5 22Z" fill="#0c2c4a" />
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse key={angle} cx="0" cy="-9" rx="6.5" ry="11" transform={`rotate(${angle})`} fill={`url(#${paint.petal})`} />
      ))}
      <circle r="3.8" fill="#f2feff" />
    </g>
  )
}

const paintFor = (uid: string, side: string): Paint => ({
  petal: `${uid}-${side}-petal`,
  glow: `${uid}-${side}-glow`,
  rock: `${uid}-${side}-rock`,
})

/** Dark foreground rocks with softly glowing blue flowers, in both bottom corners. */
export function Foreground({ className }: { className?: string }) {
  const uid = svgId(useId())
  const left = paintFor(uid, 'l')
  const right = paintFor(uid, 'r')

  return (
    <div className={className}>
      <svg className="front__left" viewBox="0 0 480 300" preserveAspectRatio="xMinYMax meet" aria-hidden="true">
        <PaintDefs {...left} />
        <path d="M0 300V168L34 138L92 124L140 146L186 136L236 170L262 214L304 246L322 300Z" fill={`url(#${left.rock})`} />
        <path d="M0 168L34 138L92 124L140 146L186 136L236 170L262 214L304 246" fill="none" stroke="#6fa8ff" strokeOpacity="0.32" strokeWidth="2" />
        <path d="M92 124L112 196L62 248M186 136L196 200L150 250" fill="none" stroke="#000" strokeOpacity="0.35" strokeWidth="2" />
        <path d="M214 300L238 252L286 236L338 258L374 300Z" fill="#050d24" />
        <path d="M238 252L286 236L338 258" fill="none" stroke="#6fa8ff" strokeOpacity="0.22" strokeWidth="2" />
        <Flower x={58} y={140} paint={left} />
        <Flower x={104} y={122} scale={0.72} paint={left} />
        <Flower x={214} y={158} scale={0.62} paint={left} />
        <Flower x={292} y={234} scale={0.85} paint={left} />
      </svg>
      <svg className="front__right" viewBox="0 0 480 300" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
        <PaintDefs {...right} />
        <path d="M480 300V150L440 126L388 132L344 116L300 150L262 178L230 232L204 300Z" fill={`url(#${right.rock})`} />
        <path d="M480 150L440 126L388 132L344 116L300 150L262 178L230 232L204 300" fill="none" stroke="#6fa8ff" strokeOpacity="0.32" strokeWidth="2" />
        <path d="M388 132L370 204L420 250M300 150L310 210" fill="none" stroke="#000" strokeOpacity="0.35" strokeWidth="2" />
        <path d="M150 300L178 262L222 250L250 300Z" fill="#050d24" />
        <Flower x={430} y={122} scale={0.9} paint={right} />
        <Flower x={352} y={110} scale={0.66} paint={right} />
        <Flower x={268} y={172} paint={right} />
      </svg>
    </div>
  )
}
