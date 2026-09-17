import { useEffect, useState } from 'react'
import { music } from '../audio/music'
import { Flourish } from '../components/Flourish'
import { GiftBox } from '../components/GiftBox'
import { ArrowRightIcon } from '../components/Icons'
import { MagicButton } from '../components/MagicButton'
import { Mascot } from '../components/Mascot'
import { Pedestal } from '../components/Pedestal'
import { SpeechBubble } from '../components/SpeechBubble'
import { mariel, messages } from '../config/birthday'
import { useReducedMotion } from '../hooks/useMediaQuery'
import { useTimeline } from '../hooks/useTimeline'
import { vars } from '../lib/css'
import { ring } from '../lib/random'
import './GiftScene.css'

type GiftPhase = 'idle' | 'charging' | 'untying' | 'opening' | 'burst' | 'leaving'

const GATHER = ring(18, [150, 250], 5)
const BURST = ring(30, [180, 420], 9)
const HOVER_SPARKS = ring(8, [150, 190], 13)

interface GiftSceneProps {
  /** Called when the present has burst open. */
  onOpened: () => void
  /** Called when the intro is skipped. */
  onSkip: () => void
}

export function GiftScene({ onOpened, onSkip }: GiftSceneProps) {
  const text = messages.opening
  const reducedMotion = useReducedMotion()
  const { schedule } = useTimeline()
  const [phase, setPhase] = useState<GiftPhase>('idle')
  const [nudge, setNudge] = useState(false)

  useEffect(() => {
    if (phase !== 'idle') return
    const timer = window.setTimeout(() => setNudge(true), 9000)
    return () => window.clearTimeout(timer)
  }, [phase])

  const open = () => {
    if (phase !== 'idle') return
    setNudge(false)
    music.prime()

    if (reducedMotion) {
      setPhase('opening')
      music.play('intro', { fadeInMs: 800 })
      schedule(900, onOpened)
      return
    }

    // glow gathers → ribbon reacts → lid lifts & light escapes → burst
    setPhase('charging')
    schedule(950, () => setPhase('untying'))
    schedule(1550, () => {
      setPhase('opening')
      music.play('intro', { fadeInMs: 1400 })
    })
    schedule(2250, () => setPhase('burst'))
    schedule(2700, onOpened)
  }

  const skip = () => {
    if (phase !== 'idle') return
    setPhase('leaving')
    music.prime()
    music.play('intro', { fadeInMs: 900 })
    onSkip()
  }

  const busy = phase !== 'idle'

  return (
    <section className="scene gift-scene" data-phase={phase} aria-labelledby="gift-title">
      <header className="gift-scene__header">
        <p className="eyebrow enter" style={vars({ '--d': '250ms' })}>
          <span>{text.eyebrow}</span>
        </p>
        <h1 id="gift-title" className="gift-scene__title enter" style={vars({ '--d': '450ms' })} tabIndex={-1} data-scene-focus>
          {text.title}
        </h1>
        <div className="gift-scene__flourish enter-fade" style={vars({ '--d': '750ms' })}>
          <Flourish />
        </div>
        <p className="display-date enter" style={vars({ '--d': '900ms' })}>
          {mariel.birthday}
        </p>
      </header>

      <div className="gift-scene__stage enter-fade" style={vars({ '--d': '600ms' })}>
        <div className="gift-stage">
          <div className="gift-stage__rays" />
          <div className="gift-stage__glow" />
          <Pedestal />
          {/* energy arcs: the back half passes behind the box, the front half in front */}
          <div className="gift-orbit gift-orbit--back" aria-hidden="true">
            <span className="gift-orbit__ring" />
            <span className="gift-orbit__ring gift-orbit__ring--wide" />
          </div>
          <div className="gift-stage__float">
            <GiftBox />
          </div>
          <div className="gift-orbit gift-orbit--front" aria-hidden="true">
            <span className="gift-orbit__ring" />
            <span className="gift-orbit__ring gift-orbit__ring--wide" />
          </div>
          {/* pointer/touch target; keyboard users get the "Open your present" button below */}
          <div className="gift-stage__hit" onClick={open} role="presentation" />
          <div className="gift-stage__particles gift-stage__particles--gather" aria-hidden="true">
            {GATHER.map((p, i) => (
              <i key={i} style={vars({ '--x': `${p.x}px`, '--y': `${p.y}px`, '--delay': `${p.delay * 0.7}s`, '--size': p.size })} />
            ))}
          </div>
          <div className="gift-stage__particles gift-stage__particles--burst" aria-hidden="true">
            {BURST.map((p, i) => (
              <i key={i} className={i % 5 === 0 ? 'is-star' : undefined} style={vars({ '--x': `${p.x}px`, '--y': `${p.y}px`, '--delay': `${p.delay * 0.12}s`, '--size': p.size })} />
            ))}
          </div>
          <div className="gift-stage__particles gift-stage__particles--hover" aria-hidden="true">
            {HOVER_SPARKS.map((p, i) => (
              <i key={i} className="sparkle" style={vars({ '--x': `${p.x}px`, '--y': `${p.y}px`, '--delay': `${p.delay * 0.25}s` })} />
            ))}
          </div>
        </div>
      </div>

      <div className="gift-scene__actions enter" style={vars({ '--d': '1150ms' })}>
        <MagicButton wings onClick={open} disabled={busy}>
          {text.openButton}
        </MagicButton>
        <button type="button" className="text-link" onClick={skip} disabled={busy}>
          {text.skipButton}
          <ArrowRightIcon />
        </button>
      </div>

      <div className="gift-scene__companion" data-nudge={nudge}>
        {nudge && <SpeechBubble tail="bottom-left">{messages.mascot.opening}</SpeechBubble>}
        <Mascot className="mascot--hop" />
      </div>

      <p className="gift-scene__quote enter-fade" style={vars({ '--d': '1700ms' })}>
        {text.quote[0]}
        <br />
        {text.quote[1]}
      </p>
    </section>
  )
}
