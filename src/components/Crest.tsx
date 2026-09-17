import { messages } from '../config/birthday'
import './Hud.css'

export function Crest() {
  return (
    <div className="crest">
      <span className="crest__icon" aria-hidden="true">
        <svg viewBox="0 0 40 40">
          <circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" strokeOpacity="0.45" />
          <path d="M20 7c.4 6.4 5.6 12.6 13 13-7.4.4-12.6 6.6-13 13-.4-6.4-5.6-12.6-13-13 7.4-.4 12.6-6.6 13-13Z" fill="currentColor" />
        </svg>
      </span>
      <span className="crest__text">
        <span className="crest__title">{messages.opening.crestTitle}</span>
        <span className="crest__subtitle">
          {messages.opening.crestSubtitle}
          <svg className="crest__heart" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.4 4.5 6.9 4.5c2 0 3.6 1.1 5.1 3 1.5-1.9 3.1-3 5.1-3 3.5 0 5.5 3.5 4.2 6.8-1.8 4.6-9.3 9.2-9.3 9.2Z" fill="currentColor" />
          </svg>
        </span>
      </span>
    </div>
  )
}
