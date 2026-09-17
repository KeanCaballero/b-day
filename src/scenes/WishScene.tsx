import { useEffect, useRef, useState } from 'react'
import { music } from '../audio/music'
import { Cake } from '../components/Cake'
import type { CakeStage } from '../components/Cake'
import { MagicButton } from '../components/MagicButton'
import { Mascot } from '../components/Mascot'
import { SpeechBubble } from '../components/SpeechBubble'
import { messages } from '../config/birthday'
import { useReducedMotion } from '../hooks/useMediaQuery'
import { useTimeline } from '../hooks/useTimeline'
import { vars } from '../lib/css'
import { ring } from '../lib/random'
import './WishScene.css'

const GATHER = ring(22, [140, 300], 31)
const SHOWER = ring(16, [60, 170], 41)

export function WishScene({ onContinue }: { onContinue: () => void }) {
  const text = messages.wish
  const reducedMotion = useReducedMotion()
  const { schedule } = useTimeline()
  const [stage, setStage] = useState<CakeStage>('ready')
  const continueRef = useRef<HTMLButtonElement>(null)

  const wishing = stage === 'glow' || stage === 'flicker' || stage === 'gather'

  const makeWish = () => {
    if (stage !== 'ready') return
    music.prime()
    // the first song gently leaves during the ritual — the quiet moment belongs to the wish
    music.fadeOut('intro', reducedMotion ? 700 : 2600)

    const wishMade = () => {
      setStage('made')
      music.duck(1, 0)
      music.switchTo('wish', { fadeInMs: reducedMotion ? 1200 : 2800 })
    }

    if (reducedMotion) {
      setStage('out')
      schedule(1300, wishMade)
      return
    }

    // candles glow → flicker → energy gathers → candles go out → a brief hush → wish made
    setStage('glow')
    schedule(850, () => setStage('flicker'))
    schedule(1700, () => setStage('gather'))
    schedule(2650, () => setStage('out'))
    schedule(3600, () => setStage('quiet'))
    schedule(5200, wishMade)
  }

  useEffect(() => {
    if (stage !== 'made') return
    const timer = window.setTimeout(() => {
      const active = document.activeElement
      if (!active || active === document.body) continueRef.current?.focus({ preventScroll: true })
    }, 2100)
    return () => window.clearTimeout(timer)
  }, [stage])

  return (
    <section className="scene wish-scene" data-stage={stage} aria-labelledby="wish-title">
      <div className="wish-scene__hush" aria-hidden="true" />

      <header className="wish-scene__header">
        <div className="wish-scene__intro" aria-hidden={stage !== 'ready'}>
          <p className="eyebrow enter" style={vars({ '--d': '500ms' })}>
            <span>{text.eyebrow}</span>
          </p>
          <h1 id="wish-title" className="wish-scene__title enter" style={vars({ '--d': '800ms' })} tabIndex={-1} data-scene-focus>
            {text.title}
          </h1>
          <p className="wish-scene__instruction enter" style={vars({ '--d': '1200ms' })}>
            {text.instruction}
          </p>
        </div>
        <p className="wish-scene__wishing" aria-hidden={!wishing}>
          {text.wishing}
        </p>
        <div className="wish-scene__made" aria-live="polite">
          {stage === 'made' && (
            <>
              <span className="wish-scene__made-rule" aria-hidden="true" />
              <p className="wish-scene__made-text">{text.made}</p>
              <span className="wish-scene__made-rule" aria-hidden="true" />
            </>
          )}
        </div>
      </header>

      <div className="wish-scene__stage enter-fade" style={vars({ '--d': '300ms' })}>
        <div className="wish-cake">
          <div className="wish-cake__glow" aria-hidden="true" />
          <div className="wish-cake__art">
            <Cake stage={stage} />
          </div>
          <div className="wish-cake__hit" onClick={makeWish} role="presentation" />
          <div className="wish-cake__energy" aria-hidden="true">
            {GATHER.map((p, i) => (
              <i key={i} style={vars({ '--x': `${p.x}px`, '--y': `${p.y}px`, '--delay': `${(p.delay * 0.8).toFixed(2)}s`, '--size': p.size })} />
            ))}
            <span className="wish-cake__orb" />
            {SHOWER.map((p, i) => (
              <b key={i} className="sparkle" style={vars({ '--x': `${p.x}px`, '--y': `${p.y}px`, '--delay': `${(p.delay * 0.5).toFixed(2)}s` })} />
            ))}
          </div>
        </div>
      </div>

      <div className="wish-scene__actions">
        {stage === 'ready' && (
          <div className="enter" style={vars({ '--d': '1600ms' })}>
            <MagicButton wings onClick={makeWish}>
              {text.wishButton}
            </MagicButton>
          </div>
        )}
        {stage === 'made' && (
          <div className="enter" style={vars({ '--d': '1800ms' })}>
            <MagicButton ref={continueRef} wings onClick={onContinue}>
              {text.continueButton}
            </MagicButton>
          </div>
        )}
      </div>

      <div className="wish-scene__companion" style={vars({ '--d': '2000ms' })}>
        <Mascot className="mascot--hop" />
        <SpeechBubble tail="left" delay={2600}>
          {messages.mascot.wish}
        </SpeechBubble>
      </div>

      <i className="sparkle wish-scene__star" aria-hidden="true" />
    </section>
  )
}
