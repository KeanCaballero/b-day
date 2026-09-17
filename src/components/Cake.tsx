import { messages } from '../config/birthday'
import { sparklePath, vars } from '../lib/css'

export type CakeStage = 'ready' | 'glow' | 'flicker' | 'gather' | 'out' | 'quiet' | 'made'

const CX = 210
const TOP = 238
const BOTTOM = 368
const RX = 138
const RY = 30

const round = (n: number) => Math.round(n * 10) / 10
const onTop = (turn: number) => ({ x: round(CX + RX * Math.cos(turn * Math.PI)), y: round(TOP + RY * Math.sin(turn * Math.PI)) })
const onBottom = (turn: number) => ({ x: round(CX + RX * Math.cos(turn * Math.PI)), y: round(BOTTOM + RY * Math.sin(turn * Math.PI)) })

/** Glossy icing band with rounded drips, following the front rim of the cake. */
function dripPath() {
  const drips = [
    { at: 0.07, length: 16, width: 0.022 },
    { at: 0.18, length: 34, width: 0.026 },
    { at: 0.3, length: 22, width: 0.02 },
    { at: 0.43, length: 17, width: 0.024 },
    { at: 0.55, length: 13, width: 0.02 },
    { at: 0.66, length: 26, width: 0.024 },
    { at: 0.76, length: 18, width: 0.02 },
    { at: 0.88, length: 30, width: 0.024 },
  ]
  const band = 12
  let d = `M${CX - RX - 2} ${TOP}A${RX + 2} ${RY + 2} 0 0 0 ${CX + RX + 2} ${TOP}`
  for (let step = 0; step <= 320; step += 1) {
    const turn = step / 320
    const angle = turn * Math.PI
    let extra = 0
    for (const drip of drips) {
      const offset = Math.abs(turn - drip.at) / drip.width
      if (offset < 1) extra = Math.max(extra, drip.length * Math.sqrt(1 - offset * offset))
    }
    const x = CX + (RX + 2) * Math.cos(angle)
    const y = TOP + band + RY * Math.sin(angle) + extra
    d += `L${round(x)} ${round(y)}`
  }
  return `${d}Z`
}

const DRIPS = dripPath()
const BODY = `M${CX - RX} ${TOP}V${BOTTOM}A${RX} ${RY} 0 0 0 ${CX + RX} ${BOTTOM}V${TOP}A${RX} ${RY} 0 0 1 ${CX - RX} ${TOP}Z`

const BACK_SWIRLS = [1.1, 1.3, 1.5, 1.7, 1.9].map(onTop)
const FRONT_SWIRLS = [0.04, 0.2, 0.36, 0.64, 0.8, 0.96].map(onTop)
const BOTTOM_DOLLOPS = [0.03, 0.12, 0.21, 0.3, 0.39, 0.61, 0.7, 0.79, 0.88, 0.97].map(onBottom)
const PEARLS = [0.075, 0.165, 0.255, 0.345, 0.655, 0.745, 0.835, 0.925].map(onBottom)
const ORBS = [
  { ...onBottom(0.5), r: 17 },
  { ...onBottom(0.16), r: 12 },
  { ...onBottom(0.84), r: 12 },
]
const SPECKLES = Array.from({ length: 38 }, (_, i) => ({
  x: round(CX - RX + 10 + ((i * 97) % 256)),
  y: round(TOP + 30 + ((i * 53) % 118)),
  r: 0.6 + ((i * 7) % 5) * 0.25,
  o: 0.3 + ((i * 11) % 6) * 0.1,
}))

/** Candles sorted back-to-front for drawing; `order` is left-to-right for the blow-out ripple. */
const CANDLES = [
  { x: 210, base: 238, height: 58, order: 2 },
  { x: 175, base: 244, height: 70, order: 1 },
  { x: 245, base: 244, height: 70, order: 3 },
  { x: 140, base: 254, height: 56, order: 0 },
  { x: 280, base: 254, height: 56, order: 4 },
]

function Swirl({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="5" rx="15" ry="7" fill="url(#cake-cream-shade)" />
      <path d="M-14 4C-15 -8 -5 -15 0 -20C5 -15 15 -8 14 4C8 9 -8 9 -14 4Z" fill="url(#cake-cream)" />
      <path d="M-9 -1C-5 -8 5 -8 8 -3M-5 -9C-2 -13 3 -13 4 -10" stroke="#a9dcff" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </g>
  )
}

function Star({ x, y, size, rotate = 0 }: { x: number; y: number; size: number; rotate?: number }) {
  const points = Array.from({ length: 10 }, (_, i) => {
    const radius = i % 2 === 0 ? size : size * 0.45
    const angle = (i / 10) * Math.PI * 2 - Math.PI / 2
    return `${round(x + radius * Math.cos(angle))},${round(y + radius * Math.sin(angle))}`
  }).join(' ')
  return <polygon points={points} fill="url(#cake-gold)" stroke="#8a5a1c" strokeWidth="0.6" transform={`rotate(${rotate} ${x} ${y})`} />
}

/** The magical birthday cake. Flames, smoke and embers are driven by `stage`. */
export function Cake({ stage }: { stage: CakeStage }) {
  return (
    <svg className="cake" data-stage={stage} viewBox="0 52 420 418" overflow="visible" aria-hidden="true">
      <defs>
        <linearGradient id="cake-body" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1a4db4" />
          <stop offset="0.16" stopColor="#3a8ef2" />
          <stop offset="0.44" stopColor="#9fe4ff" />
          <stop offset="0.58" stopColor="#77ccff" />
          <stop offset="0.84" stopColor="#2d70da" />
          <stop offset="1" stopColor="#143c99" />
        </linearGradient>
        <radialGradient id="cake-galaxy" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#e9fbff" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#5bf5ff" stopOpacity="0.14" />
          <stop offset="1" stopColor="#5bf5ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cake-icing" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#dcf6ff" />
          <stop offset="1" stopColor="#9ddfff" />
        </linearGradient>
        <radialGradient id="cake-top" cx="0.5" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#bfe9ff" />
        </radialGradient>
        <radialGradient id="cake-cream" cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.7" stopColor="#e6f6ff" />
          <stop offset="1" stopColor="#b7ddff" />
        </radialGradient>
        <radialGradient id="cake-cream-shade">
          <stop offset="0" stopColor="#5f9fe6" stopOpacity="0.45" />
          <stop offset="1" stopColor="#5f9fe6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cake-orb" cx="0.35" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.25" stopColor="#c9dcff" />
          <stop offset="0.6" stopColor="#7b86ff" />
          <stop offset="1" stopColor="#3b2fb3" />
        </radialGradient>
        <radialGradient id="cake-pearl" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#b9cfe8" />
        </radialGradient>
        <linearGradient id="cake-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff4c8" />
          <stop offset="0.5" stopColor="#f6cf72" />
          <stop offset="1" stopColor="#b8842f" />
        </linearGradient>
        <linearGradient id="cake-plate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#274c9e" />
          <stop offset="0.6" stopColor="#0d2256" />
          <stop offset="1" stopColor="#081636" />
        </linearGradient>
        <linearGradient id="cake-candle" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9fd9ff" />
          <stop offset="0.45" stopColor="#ffffff" />
          <stop offset="1" stopColor="#86c9ff" />
        </linearGradient>
        <pattern id="cake-stripes" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)">
          <rect width="3.6" height="9" fill="#4fb8ff" opacity="0.55" />
        </pattern>
        <linearGradient id="cake-flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ff9b3d" />
          <stop offset="0.35" stopColor="#ffd46b" />
          <stop offset="0.72" stopColor="#fff3c2" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="cake-halo">
          <stop offset="0" stopColor="#ffe2a0" stopOpacity="0.75" />
          <stop offset="0.35" stopColor="#ffbf6b" stopOpacity="0.25" />
          <stop offset="1" stopColor="#ffbf6b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cake-star" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.5" stopColor="#8ff3ff" />
          <stop offset="1" stopColor="#2f86ff" />
        </linearGradient>
        <radialGradient id="cake-star-glow">
          <stop offset="0" stopColor="#8ff3ff" stopOpacity="0.8" />
          <stop offset="1" stopColor="#8ff3ff" stopOpacity="0" />
        </radialGradient>
        <clipPath id="cake-body-clip">
          <path d={BODY} />
        </clipPath>
      </defs>

      {/* plate & stand */}
      <path d="M150 414Q210 436 270 414L262 448Q210 466 158 448Z" fill="#0a1a44" stroke="url(#cake-gold)" strokeWidth="1.5" />
      <ellipse cx="210" cy="452" rx="66" ry="12" fill="#0d2256" stroke="url(#cake-gold)" strokeWidth="1.5" />
      <ellipse cx="210" cy="384" rx="192" ry="46" fill="url(#cake-plate)" />
      <ellipse cx="210" cy="380" rx="192" ry="44" fill="none" stroke="url(#cake-gold)" strokeWidth="3" />
      <ellipse cx="210" cy="380" rx="176" ry="38" fill="none" stroke="#f6cf72" strokeOpacity="0.35" strokeWidth="1" />

      {/* cake body */}
      <path d={BODY} fill="url(#cake-body)" />
      <g clipPath="url(#cake-body-clip)">
        <ellipse cx="206" cy="318" rx="120" ry="70" fill="url(#cake-galaxy)" />
        {SPECKLES.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#ffffff" opacity={s.o} />
        ))}
        <path d="M96 330C130 300 170 346 212 318S292 330 326 296" stroke="#e9fbff" strokeOpacity="0.16" strokeWidth="1.4" fill="none" />
      </g>
      <path d={sparklePath(112, 300, 9)} fill="#eafdff" opacity="0.85" />
      <path d={sparklePath(306, 316, 7)} fill="#eafdff" opacity="0.75" />
      <path d={sparklePath(290, 280, 4)} fill="#ffffff" opacity="0.7" />

      {/* crescent + name */}
      <path d="M172 313A20 20 0 1 0 172 351A19.5 19.5 0 0 1 172 313Z" fill="url(#cake-gold)" />
      <text className="cake__name" x="232" y="344" textAnchor="middle">
        {messages.wish.cakeText}
      </text>

      {/* bottom cream border */}
      {BOTTOM_DOLLOPS.map((p) => (
        <Swirl key={`b${p.x}`} x={p.x} y={p.y + 2} scale={0.95} />
      ))}
      {PEARLS.map((p) => (
        <circle key={`p${p.x}`} cx={p.x} cy={p.y + 8} r="4.2" fill="url(#cake-pearl)" />
      ))}
      {ORBS.map((orb) => (
        <g key={`o${orb.x}`}>
          <circle cx={orb.x} cy={orb.y + 4} r={orb.r} fill="url(#cake-orb)" />
          <ellipse cx={orb.x - orb.r * 0.35} cy={orb.y + 4 - orb.r * 0.4} rx={orb.r * 0.3} ry={orb.r * 0.18} fill="#ffffff" opacity="0.85" />
        </g>
      ))}

      {/* icing */}
      <path d={DRIPS} fill="url(#cake-icing)" />
      <ellipse cx={CX} cy={TOP} rx={RX + 2} ry={RY + 2} fill="url(#cake-top)" />
      <ellipse cx={CX} cy={TOP + 3} rx={RX - 18} ry={RY - 8} fill="none" stroke="#9fd9ff" strokeOpacity="0.35" strokeWidth="1.2" />

      {BACK_SWIRLS.map((p) => (
        <Swirl key={`s${p.x}`} x={p.x} y={p.y} scale={0.78} />
      ))}

      {/* topper */}
      <g className="cake__topper">
        <circle cx="214" cy="108" r="50" fill="url(#cake-star-glow)" />
        <line x1="208" y1="146" x2="210" y2="232" stroke="url(#cake-gold)" strokeWidth="2.4" />
        <path d="M198.8 82.8A34 34 0 1 0 237.7 128.2A30 30 0 0 1 198.8 82.8Z" fill="url(#cake-gold)" opacity="0.95" />
        <path d="M221 80L227 97L244 103L227 109L221 126L215 109L198 103L215 97Z" fill="url(#cake-star)" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="0.8" />
      </g>

      {/* candles */}
      {CANDLES.map((candle) => {
        const top = candle.base - candle.height
        return (
          <g key={candle.x} className="candle" style={vars({ '--i': candle.order, '--flicker': `${0.8 + (candle.order % 3) * 0.19}s` })}>
            <rect x={candle.x - 6.5} y={top} width="13" height={candle.height} rx="3" fill="url(#cake-candle)" />
            <rect x={candle.x - 6.5} y={top} width="13" height={candle.height} rx="3" fill="url(#cake-stripes)" />
            <ellipse cx={candle.x} cy={top} rx="6.5" ry="2.2" fill="#eafbff" />
            <line x1={candle.x} y1={top} x2={candle.x} y2={top - 7} stroke="#27314f" strokeWidth="1.6" strokeLinecap="round" />
            <g transform={`translate(${candle.x} ${top - 6})`}>
              <circle className="candle__halo" cx="0" cy="-14" r="30" fill="url(#cake-halo)" />
              <g className="candle__grow">
                <g className="candle__fire">
                  <path d="M0 0C-8 -4 -9 -18 0 -34C9 -18 8 -4 0 0Z" fill="url(#cake-flame)" />
                  <path d="M0 -2C-4 -4 -4.5 -12 0 -20C4.5 -12 4 -4 0 -2Z" fill="#fffbea" />
                  <ellipse cx="0" cy="-3" rx="3" ry="4" fill="#79d6ff" opacity="0.8" />
                </g>
              </g>
              <path className="candle__smoke" d="M0 -4C-6 -16 6 -28 0 -42C-6 -54 5 -66 0 -80" pathLength="100" />
              <circle className="candle__ember" cx="0" cy="-1" r="1.9" fill="#ff9a4a" />
            </g>
          </g>
        )
      })}

      {FRONT_SWIRLS.map((p) => (
        <Swirl key={`f${p.x}`} x={p.x} y={p.y + 2} />
      ))}
      <Star x={122} y={236} size={6} rotate={12} />
      <Star x={298} y={240} size={5} rotate={-8} />
      <Star x={246} y={262} size={4.5} rotate={20} />
      <Star x={92} y={392} size={5.5} />
      <Star x={330} y={396} size={5} rotate={18} />
    </svg>
  )
}
