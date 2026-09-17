import { vars } from '../../lib/css'
import { createRandom } from '../../lib/random'

interface Star {
  x: number
  y: number
  size: number
  opacity: number
  color: string
  twinkle: boolean
  duration: number
  delay: number
}

const COLORS = ['#f1faff', '#f1faff', '#d6f4ff', '#a3ebff', '#ffe8b0']

function makeStars(count: number, seed: number, maxY: number): Star[] {
  const random = createRandom(seed)
  return Array.from({ length: count }, () => {
    const twinkle = random.next() < 0.22
    return {
      x: random.range(0.5, 99.5),
      y: random.next() ** 1.4 * maxY,
      size: twinkle ? random.range(1.5, 2.6) : random.range(0.7, 1.7),
      opacity: random.range(0.35, 0.95),
      color: random.pick(COLORS),
      twinkle,
      duration: random.range(2.8, 6.8),
      delay: -random.range(0, 7),
    }
  })
}

const BACK_STARS = makeStars(130, 1809, 78)
const FRONT_STARS = makeStars(48, 918, 92)

const GLINTS = [
  { x: 14, y: 12, s: 16, d: 0 },
  { x: 31, y: 5, s: 10, d: 1.8 },
  { x: 63, y: 9, s: 12, d: 3.1 },
  { x: 88, y: 31, s: 14, d: 0.9 },
  { x: 7, y: 41, s: 11, d: 2.4 },
  { x: 46, y: 24, s: 9, d: 4.2 },
]

export function Starfield({ layer }: { layer: 'back' | 'front' }) {
  const stars = layer === 'back' ? BACK_STARS : FRONT_STARS
  return (
    <div className={`stars stars--${layer}`}>
      {stars.map((star, index) => (
        <i
          key={index}
          className={star.twinkle ? 'star star--twinkle' : 'star'}
          style={vars({
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            opacity: star.opacity,
            '--star': star.color,
            '--dur': `${star.duration.toFixed(2)}s`,
            '--delay': `${star.delay.toFixed(2)}s`,
          })}
        />
      ))}
      {layer === 'back' &&
        GLINTS.map((glint) => (
          <i
            key={`${glint.x}-${glint.y}`}
            className="sparkle star-glint"
            style={vars({ left: `${glint.x}%`, top: `${glint.y}%`, '--s': `${glint.s}px`, '--delay': `${glint.d}s` })}
          />
        ))}
    </div>
  )
}
