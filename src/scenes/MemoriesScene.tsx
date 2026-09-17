import { useCallback, useEffect, useRef, useState } from 'react'
import type { TouchEvent } from 'react'
import { music } from '../audio/music'
import { Flourish } from '../components/Flourish'
import { ArrowLeftIcon, ArrowRightIcon } from '../components/Icons'
import { MagicButton } from '../components/MagicButton'
import { Mascot } from '../components/Mascot'
import { PhotoFrame } from '../components/PhotoFrame'
import { SpeechBubble } from '../components/SpeechBubble'
import { memories, messages } from '../config/birthday'
import { useLatest } from '../hooks/useLatest'
import { useReducedMotion } from '../hooks/useMediaQuery'
import { useTimeline } from '../hooks/useTimeline'
import { pad2, vars } from '../lib/css'
import { isLandscape, preloadPhoto } from '../lib/photo'
import './MemoriesScene.css'

const PORTRAIT_SIZES = '(max-width: 720px) 84vw, 480px'
const LANDSCAPE_SIZES = '(max-width: 720px) 92vw, 680px'

const sizesFor = (index: number) => (isLandscape(memories[index].photo) ? LANDSCAPE_SIZES : PORTRAIT_SIZES)

type Phase = 'intro' | 'opening' | 'viewing'

export function MemoriesScene({ onFinish }: { onFinish: () => void }) {
  const text = messages.memories
  const reducedMotion = useReducedMotion()
  const { schedule } = useTimeline()
  const [phase, setPhase] = useState<Phase>('intro')
  const [index, setIndex] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const onFinishRef = useLatest(onFinish)
  const total = memories.length
  const memory = memories[index]
  const featured = memory.badge !== ''

  useEffect(() => {
    memories.forEach((item, i) => preloadPhoto(item.photo, sizesFor(i)))
    music.preload('wish')
  }, [])

  const begin = () => {
    if (phase !== 'intro') return
    setPhase('opening')
    schedule(reducedMotion ? 150 : 650, () => setPhase('viewing'))
  }

  // The begin button disappears when the viewer opens — hand focus to the memory title
  // (retrying while it fades in, and never stealing focus the visitor already moved).
  useEffect(() => {
    if (phase !== 'viewing') return
    const focusTitle = () => {
      const active = document.activeElement
      if (!active || active === document.body) titleRef.current?.focus({ preventScroll: true })
    }
    focusTitle()
    const timers = [300, 800, 1400].map((ms) => window.setTimeout(focusTitle, ms))
    return () => timers.forEach((id) => window.clearTimeout(id))
  }, [phase])

  const go = useCallback(
    (next: number) => {
      if (leaving || next === index || next < 0) return
      if (next >= total) {
        onFinishRef.current()
        return
      }
      setLeaving(true)
      schedule(reducedMotion ? 120 : 480, () => {
        setIndex(next)
        setLeaving(false)
      })
    },
    [index, leaving, onFinishRef, reducedMotion, schedule, total],
  )

  useEffect(() => {
    if (phase !== 'viewing') return
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return
      if (event.key === 'ArrowRight') go(index + 1)
      if (event.key === 'ArrowLeft') go(index - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, index, phase])

  const onTouchStart = (event: TouchEvent) => {
    const point = event.touches[0]
    touch.current = { x: point.clientX, y: point.clientY }
  }

  const onTouchEnd = (event: TouchEvent) => {
    const start = touch.current
    touch.current = null
    if (!start) return
    const point = event.changedTouches[0]
    const dx = point.clientX - start.x
    const dy = point.clientY - start.y
    if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 1.4) return
    go(dx < 0 ? index + 1 : index - 1)
  }

  if (phase !== 'viewing') {
    return (
      <section className="scene memories-scene" data-phase={phase} aria-labelledby="memories-title">
        <div className="memories-intro">
          <div className="memories-intro__crystals" aria-hidden="true">
            {memories.map((item, i) => (
              <span key={item.photo.src} className="crystal" style={vars({ '--i': i })}>
                <span className="crystal__float">
                  <span className="crystal__shape">
                    <span className="crystal__core" style={{ backgroundImage: `url("${item.photo.srcSmall}")` }} />
                  </span>
                </span>
              </span>
            ))}
          </div>
          <p className="eyebrow enter" style={vars({ '--d': '500ms' })}>
            <span>{text.eyebrow}</span>
          </p>
          <h1 id="memories-title" className="memories-intro__title enter" style={vars({ '--d': '700ms' })} tabIndex={-1} data-scene-focus>
            {text.title}
          </h1>
          <p className="memories-intro__subtitle enter" style={vars({ '--d': '1000ms' })}>
            {text.subtitle}
          </p>
          <div className="enter" style={vars({ '--d': '1500ms' })}>
            <MagicButton wings onClick={begin}>
              {text.beginButton}
            </MagicButton>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="scene memories-scene" data-phase={phase} aria-label={text.title}>
      <div className="memories-view">
        <p className="memories-view__eyebrow eyebrow">
          <span>{text.eyebrow}</span>
        </p>

        <article
          key={index}
          className="memory"
          data-leaving={leaving}
          data-featured={featured}
          data-orientation={isLandscape(memory.photo) ? 'landscape' : 'portrait'}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="memory__visual">
            <PhotoFrame photo={memory.photo} alt={memory.alt} sizes={sizesFor(index)} featured={featured} />
          </div>
          <div className="memory__text">
            <p className="memory__count">
              {text.label} <b>{pad2(index + 1)}</b> <span aria-hidden="true">/</span>
              <span className="sr-only">of</span> {pad2(total)}
            </p>
            {featured && <p className="memory__badge">{memory.badge}</p>}
            <h2 ref={titleRef} className="memory__title" tabIndex={-1}>
              {memory.title}
            </h2>
            <Flourish className="memory__flourish" />
            <p className="memory__caption">{memory.caption}</p>
            {memory.date && <p className="memory__date">{memory.date}</p>}
            {index === 0 && (
              <div className="memory__guide">
                <Mascot className="mascot--hop" />
                <SpeechBubble tail="left" delay={1900}>
                  {messages.mascot.memories}
                </SpeechBubble>
              </div>
            )}
          </div>
        </article>

        <nav className="memory-nav" aria-label={text.eyebrow}>
          <MagicButton variant="quiet" className="memory-nav__prev" onClick={() => go(index - 1)} disabled={index === 0}>
            <ArrowLeftIcon />
            <span className="memory-nav__prev-label">{text.previousButton}</span>
          </MagicButton>
          <ol className="memory-nav__dots">
            {memories.map((item, i) => (
              <li key={item.photo.src}>
                <button
                  type="button"
                  className="memory-nav__dot"
                  aria-label={`${text.label} ${i + 1}: ${item.title}`}
                  aria-current={i === index ? 'true' : undefined}
                  onClick={() => go(i)}
                />
              </li>
            ))}
          </ol>
          <MagicButton className="memory-nav__next" onClick={() => go(index + 1)}>
            {index === total - 1 ? text.finishButton : text.nextButton}
            <ArrowRightIcon />
          </MagicButton>
        </nav>

        <p className="sr-only" aria-live="polite">
          {`${text.label} ${index + 1} of ${total}: ${memory.title}. ${memory.caption}`}
        </p>
      </div>
    </section>
  )
}
