import { MagicButton } from '../components/MagicButton'
import { Mascot } from '../components/Mascot'
import { SpeechBubble } from '../components/SpeechBubble'
import { mariel, messages } from '../config/birthday'
import { vars } from '../lib/css'
import { ring } from '../lib/random'
import './BirthdayScene.css'

const BURSTS = [
  { x: 16, y: 24, delay: 0.5, gold: false, scale: 1 },
  { x: 84, y: 20, delay: 1.3, gold: true, scale: 0.8 },
  { x: 26, y: 66, delay: 2.2, gold: false, scale: 0.75 },
  { x: 76, y: 62, delay: 3, gold: false, scale: 1.1 },
  { x: 52, y: 8, delay: 3.9, gold: true, scale: 0.6 },
]

const SPARKS = ring(12, [70, 120], 21)

const GLINTS = [
  { x: 12, y: 44, s: 18, d: 0.2 },
  { x: 90, y: 40, s: 22, d: 1.4 },
  { x: 32, y: 14, s: 12, d: 2.1 },
  { x: 68, y: 12, s: 16, d: 0.8 },
  { x: 6, y: 78, s: 14, d: 2.8 },
  { x: 94, y: 76, s: 12, d: 1.9 },
  { x: 40, y: 86, s: 10, d: 3.3 },
  { x: 62, y: 84, s: 14, d: 0.5 },
]

export function BirthdayScene({ onContinue }: { onContinue: () => void }) {
  const text = messages.celebration
  const letters = Array.from(text.greeting)

  return (
    <section className="scene birthday-scene" aria-labelledby="birthday-title">
      <div className="birthday-scene__bursts" aria-hidden="true">
        {BURSTS.map((burst) => (
          <span
            key={`${burst.x}-${burst.y}`}
            className={burst.gold ? 'magic-burst magic-burst--gold' : 'magic-burst'}
            style={vars({ left: `${burst.x}%`, top: `${burst.y}%`, '--delay': `${burst.delay}s`, '--scale': burst.scale })}
          >
            <i className="magic-burst__ring" />
            {SPARKS.map((spark, index) => (
              <i key={index} className="magic-burst__spark" style={vars({ '--x': `${spark.x}px`, '--y': `${spark.y}px` })} />
            ))}
          </span>
        ))}
        {GLINTS.map((glint) => (
          <i
            key={`${glint.x}-${glint.y}`}
            className="sparkle birthday-scene__glint"
            style={vars({ left: `${glint.x}%`, top: `${glint.y}%`, '--s': `${glint.s}px`, '--delay': `${glint.d}s` })}
          />
        ))}
      </div>

      <div className="birthday-scene__content">
        <h1 id="birthday-title" className="birthday-title" tabIndex={-1} data-scene-focus>
          <span className="sr-only">
            {text.greeting} {text.name}
          </span>
          <span className="birthday-title__greeting" aria-hidden="true">
            {letters.map((letter, index) => (
              <span key={index} className="birthday-title__char" style={vars({ '--i': index })}>
                {letter === ' ' ? ' ' : letter}
              </span>
            ))}
          </span>
          <span className="birthday-title__name" aria-hidden="true">
            {text.name}
          </span>
        </h1>
        <div className="birthday-scene__date enter" style={vars({ '--d': '2300ms' })}>
          <span className="birthday-scene__rule" aria-hidden="true" />
          <p className="display-date">{mariel.birthday}</p>
          <span className="birthday-scene__rule" aria-hidden="true" />
        </div>
      </div>

      <div className="birthday-scene__footer">
        <div className="birthday-scene__companion" style={vars({ '--d': '2600ms' })}>
          <Mascot mood="joy" className="mascot--hop" />
          <SpeechBubble tail="left" delay={3200}>
            {messages.mascot.celebration}
          </SpeechBubble>
        </div>
        <div className="birthday-scene__actions enter" style={vars({ '--d': '3900ms' })}>
          <MagicButton wings onClick={onContinue}>
            {text.continueButton}
          </MagicButton>
        </div>
      </div>
    </section>
  )
}
