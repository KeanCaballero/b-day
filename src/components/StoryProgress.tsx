import { pad2 } from '../lib/css'
import './Hud.css'

/** A quiet "where am I in the story" indicator — display only, the story flows forward. */
export function StoryProgress({ chapters, current }: { chapters: readonly string[]; current: number }) {
  return (
    <div className="progress">
      <p className="sr-only" aria-live="polite">
        {`Chapter ${current + 1} of ${chapters.length}: ${chapters[current]}`}
      </p>
      <p className="progress__label" aria-hidden="true">
        <span className="progress__name">{chapters[current]}</span>
        <span className="progress__count">
          {pad2(current + 1)} / {pad2(chapters.length)}
        </span>
      </p>
      <ol className="progress__steps" aria-hidden="true">
        {chapters.map((chapter, index) => (
          <li key={chapter} className="progress__step" data-state={index < current ? 'done' : index === current ? 'current' : 'next'} />
        ))}
      </ol>
    </div>
  )
}
