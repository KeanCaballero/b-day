import { useEffect, useRef } from 'react'
import { vars } from '../../lib/css'
import { Castle } from './Castle'
import { Foreground } from './Foreground'
import { Horizon } from './Horizon'
import { Motes } from './Motes'
import { Pillar } from './Pillar'
import { SkyIsle } from './SkyIsle'
import { Starfield } from './Starfield'
import './FantasyWorld.css'

export type WorldMood = 'arrival' | 'celebration' | 'memories' | 'hush' | 'wish' | 'quiet' | 'finale'

const BOKEH = [
  { x: 12, y: 22, s: 90 },
  { x: 84, y: 16, s: 120 },
  { x: 26, y: 70, s: 70 },
  { x: 74, y: 64, s: 100 },
  { x: 50, y: 10, s: 60 },
  { x: 92, y: 82, s: 80 },
  { x: 6, y: 88, s: 110 },
]

/**
 * The persistent little world behind every scene.
 * Each scene only changes the mood; the layers cross-fade between moods.
 */
export function FantasyWorld({ mood, parallax }: { mood: WorldMood; parallax: boolean }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root || !parallax || !window.matchMedia('(pointer: fine)').matches) return

    let frame = 0
    let x = 0
    let y = 0
    const onMove = (event: PointerEvent) => {
      x = (event.clientX / window.innerWidth) * 2 - 1
      y = (event.clientY / window.innerHeight) * 2 - 1
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        root.style.setProperty('--px', x.toFixed(3))
        root.style.setProperty('--py', y.toFixed(3))
      })
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
      root.style.removeProperty('--px')
      root.style.removeProperty('--py')
    }
  }, [parallax])

  return (
    <div ref={ref} className="world" data-mood={mood} aria-hidden="true">
      <div className="world__sky" />
      <Starfield layer="back" />
      <div className="world__nebula world__layer" style={vars({ '--depth': 0.2 })} />
      <div className="world__moon world__layer" style={vars({ '--depth': 0.3 })}>
        <span className="world__moon-halo" />
        <span className="world__moon-disc" />
      </div>
      <div className="world__land">
        <div className="world__layer world__horizon-wrap" style={vars({ '--depth': 0.35 })}>
          <Horizon className="world__horizon" />
        </div>
        <div className="world__layer world__isle-wrap" style={vars({ '--depth': 0.6 })}>
          <SkyIsle className="world__isle" />
        </div>
        <div className="world__layer world__castle-wrap" style={vars({ '--depth': 0.5 })}>
          <Castle className="world__castle" />
        </div>
        <div className="world__mist" />
        <div className="world__water" />
        <div className="world__layer world__pillar-wrap world__pillar-wrap--left" style={vars({ '--depth': 1.2 })}>
          <Pillar className="world__pillar" />
        </div>
        <div className="world__layer world__pillar-wrap world__pillar-wrap--right" style={vars({ '--depth': 1.2 })}>
          <Pillar className="world__pillar" lantern />
        </div>
        <div className="world__layer world__front-wrap" style={vars({ '--depth': 1.6 })}>
          <Foreground className="world__front" />
        </div>
      </div>
      <div className="world__shade" />
      <div className="world__night" />
      <div className="world__velvet">
        {BOKEH.map((dot) => (
          <i key={`${dot.x}-${dot.y}`} className="world__bokeh" style={vars({ left: `${dot.x}%`, top: `${dot.y}%`, '--s': `${dot.s}px` })} />
        ))}
      </div>
      <Starfield layer="front" />
      <div className="world__rays" />
      <Motes />
    </div>
  )
}
