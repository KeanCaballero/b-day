import { Flourish } from '../components/Flourish'
import { ReplayIcon } from '../components/Icons'
import { MagicButton } from '../components/MagicButton'
import { Mascot } from '../components/Mascot'
import { SpeechBubble } from '../components/SpeechBubble'
import { mariel, messages } from '../config/birthday'
import { vars } from '../lib/css'
import './FinaleScene.css'

const GLINTS = [
  { x: 10, y: 20, s: 16, d: 0.4 },
  { x: 88, y: 16, s: 20, d: 1.6 },
  { x: 22, y: 58, s: 10, d: 2.4 },
  { x: 80, y: 54, s: 12, d: 0.9 },
  { x: 50, y: 6, s: 14, d: 3.1 },
  { x: 6, y: 84, s: 12, d: 1.2 },
  { x: 94, y: 80, s: 14, d: 2.7 },
]

interface FinaleSceneProps {
  onReplay: () => void
  onReread: () => void
}

/** "Happy Birthday, Mariel" → ["Happy Birthday,", "Mariel"] so the name gets its own line. */
function splitTitle(title: string) {
  const comma = title.lastIndexOf(',')
  if (comma === -1) return [title]
  return [title.slice(0, comma + 1).trim(), title.slice(comma + 1).trim()].filter(Boolean)
}

export function FinaleScene({ onReplay, onReread }: FinaleSceneProps) {
  const text = messages.final
  const lines = splitTitle(text.title)

  return (
    <section className="scene finale-scene" aria-labelledby="finale-title">
      <div className="finale-scene__glints" aria-hidden="true">
        {GLINTS.map((glint) => (
          <i
            key={`${glint.x}-${glint.y}`}
            className="sparkle sparkle--gold finale-scene__glint"
            style={vars({ left: `${glint.x}%`, top: `${glint.y}%`, '--s': `${glint.s}px`, '--delay': `${glint.d}s` })}
          />
        ))}
      </div>

      <div className="finale-scene__content">
        <h1 id="finale-title" className="finale-scene__title" tabIndex={-1} data-scene-focus>
          {lines.map((line, index) => (
            <span
              key={line}
              className={index === lines.length - 1 && lines.length > 1 ? 'finale-scene__line finale-scene__line--name' : 'finale-scene__line'}
              style={vars({ '--d': `${400 + index * 700}ms` })}
            >
              {line}
            </span>
          ))}
        </h1>
        <div className="finale-scene__flourish enter-fade" style={vars({ '--d': '1500ms' })}>
          <Flourish />
        </div>
        <p className="display-date enter" style={vars({ '--d': '1700ms' })}>
          {mariel.birthday}
        </p>
        <p className="finale-scene__subtitle enter" style={vars({ '--d': '2300ms' })}>
          {text.subtitle}
        </p>
      </div>

      <div className="finale-scene__companion" style={vars({ '--d': '3000ms' })}>
        <Mascot mood="joy" className="mascot--hop" />
        <SpeechBubble tail="left" delay={3600}>
          {messages.mascot.final}
        </SpeechBubble>
      </div>

      <div className="finale-scene__actions enter" style={vars({ '--d': '4300ms' })}>
        <MagicButton wings onClick={onReplay}>
          <ReplayIcon />
          {text.replayButton}
        </MagicButton>
        <button type="button" className="text-link" onClick={onReread}>
          {text.rereadButton}
        </button>
      </div>
    </section>
  )
}
