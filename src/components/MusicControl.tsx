import { messages } from '../config/birthday'
import { music, useMusic } from '../audio/music'
import { MutedIcon, NoteIcon, PauseIcon, PlayIcon, VolumeIcon } from './Icons'
import './Hud.css'

export function MusicControl() {
  const { track, status, muted } = useMusic()
  const text = messages.music
  const playing = status === 'playing'
  const title = track ? music.titleOf(track) : text.label
  const statusText = {
    idle: text.idle,
    playing: text.playing,
    paused: text.paused,
    blocked: text.blocked,
    error: text.unavailable,
  }[status]

  return (
    <div className="music" data-status={status} data-muted={muted}>
      <span className="music__icon" aria-hidden="true">
        {playing ? (
          <span className="music__eq">
            <i />
            <i />
            <i />
            <i />
          </span>
        ) : (
          <NoteIcon />
        )}
      </span>
      <span className="music__meta">
        <span className="music__title">{title}</span>
        <span className="music__status" aria-live="polite">
          {muted && playing ? `${statusText} · muted` : statusText}
        </span>
      </span>
      <button
        type="button"
        className="music__btn music__btn--play"
        onClick={() => music.toggle()}
        disabled={status === 'error'}
        aria-label={playing ? 'Pause music' : 'Play music'}
      >
        {playing ? <PauseIcon /> : <PlayIcon />}
      </button>
      <button
        type="button"
        className="music__btn"
        onClick={() => music.setMuted(!muted)}
        aria-label={muted ? 'Unmute music' : 'Mute music'}
        aria-pressed={muted}
      >
        {muted ? <MutedIcon /> : <VolumeIcon />}
      </button>
    </div>
  )
}
