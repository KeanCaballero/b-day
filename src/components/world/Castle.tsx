import type { CSSProperties } from 'react'

const GROUND = 398

const TOWERS = [
  { x: 102, top: 252, w: 34, roof: 62 },
  { x: 156, top: 202, w: 44, roof: 86 },
  { x: 224, top: 138, w: 72, roof: 124 },
  { x: 320, top: 186, w: 46, roof: 92 },
  { x: 386, top: 246, w: 34, roof: 64 },
]

/** [x, y, width, height] of each lit, arched window. */
const WINDOWS: [number, number, number, number][] = [
  [242, 174, 8, 18],
  [270, 174, 8, 18],
  [242, 226, 8, 18],
  [270, 226, 8, 18],
  [256, 286, 8, 16],
  [174, 236, 7, 14],
  [174, 288, 7, 14],
  [340, 220, 7, 14],
  [340, 272, 7, 14],
  [116, 284, 6, 11],
  [400, 278, 6, 11],
  [140, 344, 5, 9],
  [206, 338, 5, 9],
  [310, 338, 5, 9],
  [374, 346, 5, 9],
]

const FALLS = [
  { x: 150, y: 404, w: 11, h: 250 },
  { x: 352, y: 408, w: 16, h: 286 },
  { x: 432, y: 400, w: 8, h: 150 },
]

const windowPath = ([x, y, w, h]: [number, number, number, number]) =>
  `M${x} ${y + h}V${y + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2}V${y + h}Z`

function battlements(x1: number, x2: number, y: number) {
  let d = `M${x1} ${y}`
  for (let x = x1; x < x2; x += 22) d += `h11v-9h11v9`
  return `${d}V${y + 12}H${x1}Z`
}

/** The floating castle island in the distance. */
export function Castle({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 520 700" overflow="visible" aria-hidden="true">
      <defs>
        <radialGradient id="castle-halo" cx="0.5" cy="0.34" r="0.55">
          <stop offset="0" stopColor="#8fd0ff" stopOpacity="0.42" />
          <stop offset="0.45" stopColor="#3f7dff" stopOpacity="0.16" />
          <stop offset="1" stopColor="#3f7dff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="castle-stone" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0b1d4c" />
          <stop offset="0.7" stopColor="#12306e" />
          <stop offset="1" stopColor="#1e4a9a" />
        </linearGradient>
        <linearGradient id="castle-roof" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0a1a45" />
          <stop offset="0.5" stopColor="#12306c" />
          <stop offset="1" stopColor="#24539f" />
        </linearGradient>
        <linearGradient id="castle-rock" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a3d86" />
          <stop offset="0.35" stopColor="#0d2256" />
          <stop offset="1" stopColor="#050f2c" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="castle-fall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e8f8ff" stopOpacity="0.9" />
          <stop offset="0.55" stopColor="#a6dcff" stopOpacity="0.45" />
          <stop offset="1" stopColor="#a6dcff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="castle-window-glow">
          <stop offset="0" stopColor="#ffe3a0" stopOpacity="0.85" />
          <stop offset="0.4" stopColor="#ffc670" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ffc670" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="castle-mist">
          <stop offset="0" stopColor="#cfe9ff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#cfe9ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="castle-gate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9fbff" />
          <stop offset="1" stopColor="#2f86ff" />
        </linearGradient>
      </defs>

      <ellipse cx="260" cy="250" rx="260" ry="250" fill="url(#castle-halo)" />

      {/* island rock */}
      <path
        d="M22 404C90 390 180 386 260 388C340 386 430 390 498 402L486 426L462 438L470 464L436 488L444 522L404 550L398 588L350 608L332 652L296 634L270 690L246 632L212 644L196 600L150 586L140 548L98 522L104 486L66 462L74 434L44 422Z"
        fill="url(#castle-rock)"
      />
      <path
        d="M104 486L178 470L212 522M404 550L330 522L298 562M246 632L262 562L298 562M150 586L186 540L212 522M436 488L380 478L330 522"
        fill="none"
        stroke="#040c26"
        strokeOpacity="0.7"
        strokeWidth="2"
      />
      <path d="M22 404C90 390 180 386 260 388C340 386 430 390 498 402" fill="none" stroke="#8cc4ff" strokeOpacity="0.4" strokeWidth="2" />
      <path d="M28 400C100 382 200 376 262 378C340 376 430 382 494 398C430 406 340 410 262 410C180 410 90 408 28 400Z" fill="#0c2257" />

      {/* trees */}
      <g fill="#081a44">
        <path d="M40 402L50 366L60 402Z" />
        <path d="M56 400L68 352L80 400Z" />
        <path d="M76 398L85 372L94 398Z" />
        <path d="M428 398L440 356L452 398Z" />
        <path d="M448 400L458 370L468 400Z" />
        <path d="M466 402L476 378L486 402Z" />
      </g>

      {/* curtain wall */}
      <rect x="118" y="322" width="284" height="80" fill="url(#castle-stone)" />
      <path d={battlements(118, 402, 322)} fill="#0e2659" />

      {/* towers */}
      {TOWERS.map(({ x, top, w, roof }) => (
        <g key={x}>
          <rect x={x} y={top} width={w} height={GROUND - top} fill="url(#castle-stone)" />
          <rect x={x + w - 5} y={top} width="5" height={GROUND - top} fill="#5c9bff" opacity="0.22" />
          <polygon points={`${x - 6},${top + 2} ${x + w / 2},${top - roof} ${x + w + 6},${top + 2}`} fill="url(#castle-roof)" />
          <polygon points={`${x + w / 2},${top - roof} ${x + w + 6},${top + 2} ${x + w / 2 + 3},${top + 2}`} fill="#7fb4ff" opacity="0.2" />
          <rect x={x - 4} y={top - 1} width={w + 8} height="6" fill="#1b3a7c" />
          <line x1={x + w / 2} y1={top - roof} x2={x + w / 2} y2={top - roof - 12} stroke="#6fa8ff" strokeOpacity="0.6" strokeWidth="1.5" />
        </g>
      ))}

      {/* bridge between keep and towers */}
      <path d="M200 272H224V286H200Z M296 262H320V276H296Z" fill="#0f2a63" />

      {/* keep spire orb + pennant */}
      <circle cx="260" cy="-2" r="4" fill="#dffaff" />
      <circle cx="260" cy="-2" r="12" fill="url(#castle-window-glow)" opacity="0.6" />
      <path d="M260 4L284 10L260 16Z" fill="#5bf5ff" opacity="0.55" />

      {/* windows */}
      {WINDOWS.map((w) => (
        <circle key={`g${w[0]}-${w[1]}`} cx={w[0] + w[2] / 2} cy={w[1] + w[3] / 2} r={w[2] * 1.9} fill="url(#castle-window-glow)" />
      ))}
      <g fill="#ffe2a2">
        {WINDOWS.map((w) => (
          <path key={`w${w[0]}-${w[1]}`} d={windowPath(w)} />
        ))}
      </g>

      {/* glowing gate */}
      <path d="M246 400V368A14 14 0 0 1 274 368V400Z" fill="url(#castle-gate)" opacity="0.85" />

      {/* waterfalls */}
      {FALLS.map((fall) => (
        <g key={fall.x}>
          <rect x={fall.x} y={fall.y} width={fall.w} height={fall.h} rx={fall.w / 2} fill="url(#castle-fall)" />
          <line
            className="castle__flow"
            x1={fall.x + fall.w * 0.35}
            y1={fall.y}
            x2={fall.x + fall.w * 0.35}
            y2={fall.y + fall.h * 0.8}
            stroke="#ffffff"
            strokeOpacity="0.55"
            strokeWidth="1.4"
            strokeDasharray="10 22"
          />
          <line
            className="castle__flow castle__flow--slow"
            x1={fall.x + fall.w * 0.7}
            y1={fall.y}
            x2={fall.x + fall.w * 0.7}
            y2={fall.y + fall.h * 0.7}
            stroke="#ffffff"
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeDasharray="6 26"
          />
          <ellipse cx={fall.x + fall.w / 2} cy={fall.y + fall.h * 0.82} rx={fall.w * 4} ry={fall.w * 2.4} fill="url(#castle-mist)" />
        </g>
      ))}
    </svg>
  )
}
