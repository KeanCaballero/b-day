import { vars } from '../../lib/css'
import { createRandom } from '../../lib/random'

const random = createRandom(2026)

const MOTES = Array.from({ length: 22 }, () => ({
  x: random.range(2, 98),
  size: random.range(5, 11),
  duration: random.range(13, 26),
  delay: -random.range(0, 26),
  drift: random.range(-60, 60),
  gold: random.next() < 0.18,
}))

/** Slowly rising specks of light. */
export function Motes() {
  return (
    <div className="motes">
      {MOTES.map((mote, index) => (
        <i
          key={index}
          className={mote.gold ? 'mote mote--gold' : 'mote'}
          style={vars({
            left: `${mote.x}%`,
            '--s': `${mote.size.toFixed(1)}px`,
            '--dur': `${mote.duration.toFixed(1)}s`,
            '--delay': `${mote.delay.toFixed(1)}s`,
            '--drift': `${mote.drift.toFixed(0)}px`,
          })}
        />
      ))}
    </div>
  )
}
