/** Distant mountain ranges along the horizon. */
export function Horizon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1600 360" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="horizon-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d4a9c" />
          <stop offset="0.4" stopColor="#10306f" />
          <stop offset="1" stopColor="#0a1f4d" />
        </linearGradient>
        <linearGradient id="horizon-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d2660" />
          <stop offset="1" stopColor="#051231" />
        </linearGradient>
        <linearGradient id="horizon-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7cc4ff" stopOpacity="0" />
          <stop offset="0.7" stopColor="#7cc4ff" stopOpacity="0.16" />
          <stop offset="1" stopColor="#7cc4ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="0" y="60" width="1600" height="190" fill="url(#horizon-glow)" />
      <path
        d="M0 214 C70 176 138 194 214 150 C286 110 352 168 432 138 C516 104 598 150 688 118 C774 88 858 148 940 128 C1030 106 1112 158 1198 126 C1288 94 1376 148 1458 130 C1528 116 1570 138 1600 146 L1600 360 L0 360 Z"
        fill="url(#horizon-far)"
        opacity="0.8"
      />
      <path
        d="M0 262 C112 226 214 258 322 232 C446 204 540 248 662 230 C784 212 878 254 1002 236 C1124 218 1222 256 1342 238 C1452 222 1532 244 1600 236 L1600 360 L0 360 Z"
        fill="url(#horizon-near)"
      />
      <path
        d="M0 262 C112 226 214 258 322 232 C446 204 540 248 662 230 C784 212 878 254 1002 236 C1124 218 1222 256 1342 238 C1452 222 1532 244 1600 236"
        fill="none"
        stroke="#6fb4ff"
        strokeOpacity="0.16"
        strokeWidth="1.5"
      />
    </svg>
  )
}
