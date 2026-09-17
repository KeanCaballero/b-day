import { useEffect, useState } from 'react'
import { ArrowRightIcon } from '../components/Icons'
import { messages } from '../config/birthday'
import { useLatest } from '../hooks/useLatest'
import { useReducedMotion } from '../hooks/useMediaQuery'
import { useTimeline } from '../hooks/useTimeline'
import { vars } from '../lib/css'
import './InterludeScene.css'

/** A slow, quiet breath between the memories and the wish. */
export function InterludeScene({ onDone }: { onDone: () => void }) {
  const text = messages.interlude
  const reducedMotion = useReducedMotion()
  const { schedule } = useTimeline()
  const [step, setStep] = useState(0)
  const onDoneRef = useLatest(onDone)

  useEffect(() => {
    schedule(reducedMotion ? 2400 : 3600, () => setStep(1))
    schedule(reducedMotion ? 5200 : 8400, () => onDoneRef.current())
  }, [onDoneRef, reducedMotion, schedule])

  return (
    <section className="scene interlude-scene" data-step={step}>
      {/* tapping anywhere moves on; keyboard users have the Continue button */}
      <div className="interlude-scene__tap" onClick={() => onDoneRef.current()} role="presentation" />
      <h1 className="sr-only" tabIndex={-1} data-scene-focus>
        {text.first} {text.second}
      </h1>
      <div className="interlude-scene__lines" aria-hidden="true">
        <p className="interlude-scene__line interlude-scene__line--first">{text.first}</p>
        <p className="interlude-scene__line interlude-scene__line--second">{text.second}</p>
      </div>
      <button
        type="button"
        className="text-link interlude-scene__skip enter-fade"
        style={vars({ '--d': '2600ms' })}
        onClick={() => onDoneRef.current()}
      >
        {text.continueButton}
        <ArrowRightIcon />
      </button>
    </section>
  )
}
