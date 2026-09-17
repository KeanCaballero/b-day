import { createRandom } from '../lib/random'

const GLYPHS = [
  'M-3 -4H3M0 -4V4',
  'M-3 4L0 -4L3 4',
  'M-3 -4L3 4M3 -4L-3 4',
  'M0 -4L3 0L0 4L-3 0Z',
  'M-3 -4V4M-3 0H3',
  'M-3 -1Q0 -6 3 -1M0 -1V4',
  'M-3 4V-4L3 4V-4',
]

const random = createRandom(77)
const RUNES = Array.from({ length: 18 }, (_, i) => ({ angle: (i / 18) * 360, glyph: random.pick(GLYPHS) }))

function Circle() {
  return (
    <svg viewBox="-100 -100 200 200" fill="none" stroke="#8ff3ff">
      <circle r="97" strokeOpacity="0.55" strokeWidth="1.2" />
      <circle r="89" strokeOpacity="0.7" strokeWidth="1.4" strokeDasharray="1.5 5" />
      <circle r="66" strokeOpacity="0.4" />
      <circle r="44" strokeOpacity="0.28" />
      <polygon points="0,-66 57.2,33 -57.2,33" strokeOpacity="0.3" />
      <polygon points="0,66 57.2,-33 -57.2,-33" strokeOpacity="0.3" />
      {RUNES.map((rune) => (
        <path key={rune.angle} d={rune.glyph} transform={`rotate(${rune.angle}) translate(0 -77.5) scale(1.25)`} strokeOpacity="0.8" strokeWidth="1.1" strokeLinecap="round" />
      ))}
    </svg>
  )
}

/** The glowing stone dais with a slowly turning magic circle. */
export function Pedestal() {
  return (
    <div className="pedestal" aria-hidden="true">
      <div className="pedestal__stone" />
      <div className="pedestal__plane">
        <div className="pedestal__circle">
          <Circle />
        </div>
      </div>
      <div className="pedestal__plane pedestal__plane--surge">
        <div className="pedestal__circle pedestal__circle--reverse">
          <Circle />
        </div>
      </div>
    </div>
  )
}
