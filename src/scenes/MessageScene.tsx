import { useEffect, useRef, useState } from 'react'
import { MagicButton } from '../components/MagicButton'
import { PhotoFrame } from '../components/PhotoFrame'
import { mariel, memories, messages } from '../config/birthday'
import { useReducedMotion } from '../hooks/useMediaQuery'
import { useTimeline } from '../hooks/useTimeline'
import { vars } from '../lib/css'
import './MessageScene.css'

const LINE_STEP = 360
const PARAGRAPH_PAUSE = 520

/** Splits the message into paragraphs and lines, and gives each line its reveal delay. */
function layoutMessage(text: string) {
  let delay = 500
  const paragraphs = text
    .trim()
    .split(/\n\s*\n/)
    .map((paragraph) =>
      paragraph
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const item = { text: line, delay }
          delay += LINE_STEP
          return item
        }),
    )
    .map((lines) => {
      delay += PARAGRAPH_PAUSE
      return lines
    })
  return { paragraphs, duration: delay }
}

const MESSAGE = layoutMessage(mariel.birthdayMessage)

export function MessageScene({ onContinue, revisit }: { onContinue: () => void; revisit: boolean }) {
  const text = messages.final
  const reducedMotion = useReducedMotion()
  const { schedule } = useTimeline()
  const [phase, setPhase] = useState<'before' | 'letter'>(revisit ? 'letter' : 'before')
  const [revealAll, setRevealAll] = useState(revisit)
  const [done, setDone] = useState(revisit)
  const letterRef = useRef<HTMLHeadingElement>(null)
  const photo = memories[Math.min(Math.max(text.photoIndex, 0), memories.length - 1)]

  useEffect(() => {
    if (revisit) return
    schedule(reducedMotion ? 1800 : 3600, () => setPhase('letter'))
  }, [reducedMotion, revisit, schedule])

  useEffect(() => {
    if (phase !== 'letter' || revisit) return
    letterRef.current?.focus({ preventScroll: true })
    schedule(reducedMotion ? 600 : MESSAGE.duration + 300, () => setDone(true))
  }, [phase, reducedMotion, revisit, schedule])

  const skipReveal = () => {
    if (phase !== 'letter' || done) return
    setRevealAll(true)
    setDone(true)
  }

  return (
    <section className="scene message-scene" data-phase={phase} aria-label={`A message for ${mariel.name}`}>
      {phase === 'before' && (
        <p className="message-scene__before" tabIndex={-1} data-scene-focus>
          {text.beforeYouGo}
        </p>
      )}

      {phase === 'letter' && (
        <div className="letter" data-reveal-all={revealAll || reducedMotion} onClick={skipReveal} role="presentation">
          <div className="letter__photo">
            <PhotoFrame photo={photo.photo} alt={photo.alt} sizes="(max-width: 720px) 58vw, 360px" featured />
          </div>
          <div className="letter__body">
            <h1 id="message-title" ref={letterRef} className="sr-only" tabIndex={-1} data-scene-focus>
              {`A message for ${mariel.name}`}
            </h1>
            {MESSAGE.paragraphs.map((lines, index) => (
              <p key={index} className="letter__paragraph">
                {lines.map((line) => (
                  <span key={line.delay} className="letter__line" style={vars({ '--d': `${line.delay}ms` })}>
                    {line.text}
                  </span>
                ))}
              </p>
            ))}
            {mariel.signature && (
              <p className="letter__signature" style={vars({ '--d': `${MESSAGE.duration}ms` })}>
                {mariel.signature}
              </p>
            )}
          </div>
          <div className="letter__actions" data-visible={done}>
            <MagicButton wings onClick={onContinue} disabled={!done}>
              {text.continueButton}
            </MagicButton>
          </div>
        </div>
      )}
    </section>
  )
}
