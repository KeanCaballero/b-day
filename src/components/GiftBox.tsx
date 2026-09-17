import { createRandom } from '../lib/random'

const random = createRandom(918)

/** Star speckles scattered over the two visible faces of the box. */
const SPECKLES = Array.from({ length: 46 }, (_, i) => {
  const left = i % 2 === 0
  const x = left ? random.range(78, 194) : random.range(206, 322)
  const top = left ? 178 + (x - 72) * 0.2656 : 212 - (x - 200) * 0.2656
  return {
    x: Math.round(x * 10) / 10,
    y: Math.round(random.range(top + 18, top + 136) * 10) / 10,
    r: Math.round(random.range(0.5, 1.6) * 10) / 10,
    o: Math.round(random.range(0.25, 0.85) * 100) / 100,
  }
})

/**
 * A crystalline present, drawn in parts so the opening sequence can
 * untie the bow, lift the lid and let the light out.
 */
export function GiftBox() {
  return (
    <svg className="gift" viewBox="0 70 400 300" overflow="visible" aria-hidden="true">
      <defs>
        <linearGradient id="gift-face-l" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0b2462" />
          <stop offset="0.7" stopColor="#12378a" />
          <stop offset="1" stopColor="#2458b8" />
        </linearGradient>
        <linearGradient id="gift-face-r" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#173f96" />
          <stop offset="1" stopColor="#081c4d" />
        </linearGradient>
        <linearGradient id="gift-lid-l" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#12347f" />
          <stop offset="1" stopColor="#2a62c2" />
        </linearGradient>
        <linearGradient id="gift-lid-r" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2458b3" />
          <stop offset="1" stopColor="#0e2a6c" />
        </linearGradient>
        <radialGradient id="gift-lid-top" cx="0.5" cy="0.55" r="0.6">
          <stop offset="0" stopColor="#4a8ae6" />
          <stop offset="1" stopColor="#173d8e" />
        </radialGradient>
        <linearGradient id="gift-ribbon" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6feff" stopOpacity="0.96" />
          <stop offset="0.5" stopColor="#b4eeff" stopOpacity="0.82" />
          <stop offset="1" stopColor="#66c2ff" stopOpacity="0.72" />
        </linearGradient>
        <linearGradient id="gift-ribbon-band" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8ad8ff" stopOpacity="0.7" />
          <stop offset="0.45" stopColor="#f3feff" stopOpacity="0.92" />
          <stop offset="1" stopColor="#8ad8ff" stopOpacity="0.65" />
        </linearGradient>
        <linearGradient id="gift-gem" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2feff" />
          <stop offset="0.45" stopColor="#5fdcff" />
          <stop offset="1" stopColor="#1462dc" />
        </linearGradient>
        <linearGradient id="gift-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff4c8" />
          <stop offset="0.5" stopColor="#f6cf72" />
          <stop offset="1" stopColor="#b8842f" />
        </linearGradient>
        <radialGradient id="gift-inner" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.35" stopColor="#c8f8ff" />
          <stop offset="0.75" stopColor="#5bf5ff" stopOpacity="0.8" />
          <stop offset="1" stopColor="#2f86ff" stopOpacity="0.4" />
        </radialGradient>
        <linearGradient id="gift-beam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#f2feff" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#8ff3ff" stopOpacity="0.45" />
          <stop offset="1" stopColor="#5bf5ff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="gift-shadow">
          <stop offset="0" stopColor="#01040f" stopOpacity="0.75" />
          <stop offset="1" stopColor="#01040f" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="200" cy="344" rx="150" ry="30" fill="url(#gift-shadow)" />

      {/* light that escapes once the lid lifts — layered so the edges stay soft */}
      <g className="gift__beam">
        <polygon points="70,178 330,178 470,-280 -70,-280" fill="url(#gift-beam)" opacity="0.28" />
        <polygon points="86,178 314,178 420,-280 -20,-280" fill="url(#gift-beam)" opacity="0.38" />
        <polygon points="110,178 290,178 350,-280 50,-280" fill="url(#gift-beam)" opacity="0.5" />
        <polygon points="150,178 250,178 262,-280 138,-280" fill="url(#gift-beam)" opacity="0.6" />
      </g>

      {/* body */}
      <g className="gift__body">
        <polygon points="72,178 200,212 200,352 72,318" fill="url(#gift-face-l)" />
        <polygon points="200,212 328,178 328,318 200,352" fill="url(#gift-face-r)" />
        <g fill="#dff7ff">
          {SPECKLES.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={s.r} opacity={s.o} />
          ))}
        </g>
        <path d="M84 250C110 236 130 262 160 246S190 270 198 262M212 300C236 280 262 296 290 270S316 262 324 240" fill="none" stroke="#9fd8ff" strokeOpacity="0.14" strokeWidth="1.2" />
        <polygon points="190,209 200,212 200,352 190,349" fill="#9ad8ff" opacity="0.16" />
        <polygon className="gift__ribbon" points="121,191 151,199 151,339 121,331" fill="url(#gift-ribbon-band)" />
        <polygon className="gift__ribbon" points="249,199 279,191 279,331 249,339" fill="url(#gift-ribbon-band)" />
        <path d="M193 302L200 290L207 302L200 314Z" fill="none" stroke="#a8ecff" strokeOpacity="0.55" />
        <path d="M200 296L203.5 302L200 308L196.5 302Z" fill="#a8ecff" opacity="0.55" />
        <line x1="200" y1="214" x2="200" y2="352" stroke="#d6f8ff" strokeOpacity="0.75" strokeWidth="1.6" />
        <polyline points="72,318 200,352 328,318" fill="none" stroke="#8fd8ff" strokeOpacity="0.4" strokeWidth="1.4" />
        <line x1="72" y1="180" x2="72" y2="318" stroke="#8fd8ff" strokeOpacity="0.28" strokeWidth="1.2" />
        <line x1="328" y1="180" x2="328" y2="318" stroke="#8fd8ff" strokeOpacity="0.28" strokeWidth="1.2" />
      </g>

      <polygon className="gift__inner" points="72,178 200,144 328,178 200,212" fill="url(#gift-inner)" />

      {/* lid */}
      <g className="gift__lid">
        <polygon points="60,140.8 200,178 200,222 60,184.8" fill="url(#gift-lid-l)" />
        <polygon points="200,178 340,140.8 340,184.8 200,222" fill="url(#gift-lid-r)" />
        <polygon points="60,140.8 200,103.6 340,140.8 200,178" fill="url(#gift-lid-top)" />
        <polygon className="gift__ribbon" points="115,155.4 145,163.4 145,207.4 115,199.4" fill="url(#gift-ribbon-band)" />
        <polygon className="gift__ribbon" points="255,163.4 285,155.4 285,199.4 255,207.4" fill="url(#gift-ribbon-band)" />
        <polygon className="gift__ribbon" points="115,155.4 145,163.4 285,126.2 255,118.2" fill="url(#gift-ribbon)" />
        <polygon className="gift__ribbon" points="255,163.4 285,155.4 145,118.2 115,126.2" fill="url(#gift-ribbon)" />
        <polyline points="60,140.8 200,103.6 340,140.8" fill="none" stroke="#bfefff" strokeOpacity="0.45" strokeWidth="1.4" />
        <polyline points="60,140.8 200,178 340,140.8" fill="none" stroke="#e2faff" strokeOpacity="0.75" strokeWidth="1.6" />
        <polyline points="60,184.8 200,222 340,184.8" fill="none" stroke="#bfefff" strokeOpacity="0.55" strokeWidth="1.4" />
        <line x1="200" y1="178" x2="200" y2="222" stroke="#f0fdff" strokeOpacity="0.85" strokeWidth="1.8" />
        {/* gem clasp */}
        <path d="M182 202C170 198 166 188 173 184M218 202C230 198 234 188 227 184" fill="none" stroke="url(#gift-gold)" strokeWidth="2" strokeLinecap="round" />
        <path d="M200 168L219 201L200 234L181 201Z" fill="url(#gift-gold)" />
        <path className="gift__gem" d="M200 174L214 201L200 228L186 201Z" fill="url(#gift-gem)" />
        <path d="M200 174L207 201L200 228M186 201H214" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="0.9" />
      </g>

      {/* bow */}
      <g className="gift__bow">
        {/* tails */}
        <path d="M194 142C184 160 168 180 148 192L160 202L168 190C184 176 198 160 206 145Z" fill="url(#gift-ribbon)" />
        <path d="M206 142C216 160 232 180 252 192L240 202L232 190C216 176 202 160 194 145Z" fill="url(#gift-ribbon)" />
        {/* back loops for volume */}
        <path d="M198 134C186 100 150 78 136 94C124 110 160 134 198 138Z" fill="#7fcfff" opacity="0.55" />
        <path d="M202 134C214 100 250 78 264 94C276 110 240 134 202 138Z" fill="#7fcfff" opacity="0.55" />
        {/* front loops */}
        <path d="M200 138C172 96 112 80 106 112C101 142 160 154 200 138Z" fill="url(#gift-ribbon)" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1.2" />
        <path d="M200 138C228 96 288 80 294 112C299 142 240 154 200 138Z" fill="url(#gift-ribbon)" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1.2" />
        <path d="M192 134C170 110 130 102 126 116C124 130 160 140 192 136Z" fill="#2a6fd6" opacity="0.32" />
        <path d="M208 134C230 110 270 102 274 116C276 130 240 140 208 136Z" fill="#2a6fd6" opacity="0.32" />
        <path d="M120 104C136 92 166 98 186 118M280 104C264 92 234 98 214 118" fill="none" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="2" strokeLinecap="round" />
        {/* knot */}
        <ellipse cx="200" cy="139" rx="15" ry="12" fill="url(#gift-ribbon)" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1.2" />
        <ellipse cx="195" cy="134" rx="6" ry="3.5" fill="#ffffff" opacity="0.85" />
      </g>
    </svg>
  )
}
