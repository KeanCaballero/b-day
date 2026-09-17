import type { Song } from '../config/birthday'

export type TrackId = 'intro' | 'wish'
export type MusicStatus = 'idle' | 'playing' | 'paused' | 'blocked' | 'error'

export interface MusicSnapshot {
  readonly track: TrackId | null
  readonly status: MusicStatus
  readonly muted: boolean
}

interface Ramp {
  from: number
  to: number
  start: number
  duration: number
  onDone?: () => void
}

interface Track {
  readonly id: TrackId
  readonly song: Song
  readonly el: HTMLAudioElement
  /** What we want this element to be doing right now. */
  intent: 'idle' | 'priming' | 'playing'
  primed: boolean
  failed: boolean
  gain: number
  ramp: Ramp | null
}

const TICK_MS = 33
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)
const clamp01 = (value: number) => Math.min(1, Math.max(0, value))

/**
 * Plays the story's songs with gentle fades.
 *
 * - Nothing plays until a user gesture asks for it.
 * - `prime()` inside a gesture lets strict browsers (Safari/iOS) start a track a moment later.
 * - Where volume is hardware-only (iOS), fades become clean cuts at the right moment.
 * - If a browser blocks or fails playback, the story carries on and the player shows it.
 */
export class AudioDirector {
  private readonly tracks: Record<TrackId, Track>
  private readonly canFade: boolean
  private readonly album: string
  private readonly listeners = new Set<() => void>()
  private readonly cutTimers = new Map<TrackId, number>()
  private snapshot: MusicSnapshot = { track: null, status: 'idle', muted: false }
  private duckLevel = 1
  private duckRamp: Ramp | null = null
  private ticker: number | null = null
  private userPaused = false

  constructor(songs: Record<TrackId, Song>, album: string) {
    const probe = document.createElement('audio')
    probe.volume = 0.5
    this.canFade = Math.abs(probe.volume - 0.5) < 0.01
    this.album = album
    this.tracks = {
      intro: this.createTrack('intro', songs.intro),
      wish: this.createTrack('wish', songs.wish),
    }
  }

  /* ---------------- store API (useSyncExternalStore) ---------------- */

  subscribe = (listener: () => void) => {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  getSnapshot = () => this.snapshot

  titleOf(id: TrackId) {
    return this.tracks[id].song.title
  }

  /* ---------------- story controls ---------------- */

  /** Call inside a click/tap. Unlocks every idle track for later programmatic playback. */
  prime() {
    for (const track of this.all()) {
      if (track.primed || track.failed || track.intent !== 'idle' || !track.el.paused) continue
      track.intent = 'priming'
      track.el.muted = true
      track.el.play().then(
        () => {
          track.primed = true
          if (track.intent === 'priming') {
            track.intent = 'idle'
            track.el.pause()
            this.seekStart(track)
          }
          track.el.muted = this.snapshot.muted
        },
        () => {
          if (track.intent === 'priming') track.intent = 'idle'
          track.el.muted = this.snapshot.muted
        },
      )
    }
  }

  /** Starts loading a track in the background so it is ready when the story needs it. */
  preload(id: TrackId) {
    const track = this.tracks[id]
    if (track.el.preload === 'auto') return
    track.el.preload = 'auto'
    if (track.intent === 'idle' && track.el.paused && track.el.readyState === 0) track.el.load()
  }

  play(id: TrackId, { fadeInMs = 0, restart = false }: { fadeInMs?: number; restart?: boolean } = {}) {
    const track = this.tracks[id]
    this.clearCut(id)
    this.userPaused = false

    for (const other of this.all()) {
      const fadingOut = other.ramp?.to === 0 || this.cutTimers.has(other.id)
      if (other !== track && other.intent === 'playing' && !fadingOut) this.fadeOut(other.id, 600)
    }

    track.intent = 'playing'
    track.el.muted = this.snapshot.muted
    if (restart) this.seekStart(track)
    track.ramp = null
    if (fadeInMs <= 0 || !this.canFade) track.gain = 1
    else if (track.el.paused) track.gain = 0
    this.applyVolume(track)
    this.update({ track: id, status: track.failed ? 'error' : this.snapshot.track === id ? this.snapshot.status : 'idle' })

    track.el.play().then(
      () => {
        if (track.intent !== 'playing') return
        this.update({ track: id, status: 'playing' })
        this.showMediaSession(track)
        this.rampGain(track, 1, fadeInMs)
      },
      (error: unknown) => {
        if (track.intent !== 'playing') return
        const name = error instanceof DOMException ? error.name : ''
        if (name === 'AbortError') return
        track.intent = 'idle'
        if (this.snapshot.track === id) this.update({ status: name === 'NotAllowedError' ? 'blocked' : 'error' })
      },
    )
  }

  /** Fades a track to silence, then pauses it. */
  fadeOut(id: TrackId, ms: number) {
    const track = this.tracks[id]
    if (track.intent !== 'playing') return
    if (!this.canFade) {
      // Volume can't be scripted here (iOS) — cut cleanly when the fade would have ended.
      this.clearCut(id)
      this.cutTimers.set(
        id,
        window.setTimeout(() => {
          this.cutTimers.delete(id)
          this.halt(track)
        }, ms),
      )
      return
    }
    this.rampGain(track, 0, ms, () => this.halt(track))
  }

  /** Moves the story to another song, unless the listener has paused the music themselves. */
  switchTo(id: TrackId, { fadeInMs = 0 }: { fadeInMs?: number } = {}) {
    if (!this.userPaused) {
      this.play(id, { fadeInMs, restart: true })
      return
    }
    for (const track of this.all()) if (track.id !== id && track.intent === 'playing') this.halt(track)
    this.seekStart(this.tracks[id])
    this.update({ track: id, status: this.tracks[id].failed ? 'error' : 'paused' })
  }

  /** Lowers (or restores) the overall music level, e.g. for quieter scenes. */
  duck(level: number, ms = 1200) {
    if (!this.canFade || ms <= 0) {
      this.duckLevel = level
      this.duckRamp = null
      this.all().forEach((track) => this.applyVolume(track))
      return
    }
    this.duckRamp = { from: this.duckLevel, to: level, start: performance.now(), duration: ms }
    this.startTicker()
  }

  /** Play/pause button. Must be called from a user gesture. */
  toggle() {
    const id = this.snapshot.track ?? 'intro'
    const track = this.tracks[id]
    if (track.intent === 'playing') {
      this.userPaused = true
      this.halt(track)
      return
    }
    this.prime()
    this.play(id, { fadeInMs: 400 })
  }

  setMuted(muted: boolean) {
    for (const track of this.all()) if (track.intent !== 'priming') track.el.muted = muted
    this.update({ muted })
  }

  /** Silences everything and forgets progress (used when replaying the story). */
  stop() {
    for (const track of this.all()) {
      this.clearCut(track.id)
      track.intent = 'idle'
      track.ramp = null
      track.gain = 1
      track.el.pause()
      this.seekStart(track)
    }
    this.userPaused = false
    this.duckLevel = 1
    this.duckRamp = null
    this.all().forEach((track) => this.applyVolume(track))
    this.update({ track: null, status: 'idle' })
  }

  /* ---------------- internals ---------------- */

  private createTrack(id: TrackId, song: Song): Track {
    const el = new Audio()
    el.preload = 'none'
    el.loop = song.loop
    el.src = song.src
    const track: Track = { id, song, el, intent: 'idle', primed: false, failed: false, gain: 1, ramp: null }

    el.addEventListener('error', () => {
      track.failed = true
      if (track.intent === 'playing') track.intent = 'idle'
      if (this.snapshot.track === id) this.update({ status: 'error' })
    })
    // Keep the player honest when the system pauses/resumes (lock screen, headphones…).
    el.addEventListener('pause', () => {
      if (track.intent !== 'playing' || el.ended) return
      track.intent = 'idle'
      this.userPaused = true
      if (this.snapshot.track === id) this.update({ status: 'paused' })
    })
    el.addEventListener('play', () => {
      if (track.intent !== 'idle' || this.snapshot.track !== id) return
      track.intent = 'playing'
      this.userPaused = false
      this.update({ status: 'playing' })
    })
    el.addEventListener('ended', () => {
      track.intent = 'idle'
      if (this.snapshot.track === id) this.update({ status: 'paused' })
    })
    return track
  }

  private all() {
    return Object.values(this.tracks)
  }

  private halt(track: Track) {
    this.clearCut(track.id)
    track.intent = 'idle'
    track.ramp = null
    track.el.pause()
    if (this.snapshot.track === track.id && this.snapshot.status === 'playing') this.update({ status: 'paused' })
  }

  private seekStart(track: Track) {
    try {
      track.el.currentTime = 0
    } catch {
      /* not seekable yet — it will start from the beginning anyway */
    }
  }

  private clearCut(id: TrackId) {
    const timer = this.cutTimers.get(id)
    if (timer === undefined) return
    window.clearTimeout(timer)
    this.cutTimers.delete(id)
  }

  private rampGain(track: Track, to: number, ms: number, onDone?: () => void) {
    if (!this.canFade || ms <= 0) {
      track.gain = to
      track.ramp = null
      this.applyVolume(track)
      onDone?.()
      return
    }
    track.ramp = { from: track.gain, to, start: performance.now(), duration: ms, onDone }
    this.startTicker()
  }

  private startTicker() {
    if (this.ticker === null) this.ticker = window.setInterval(this.tick, TICK_MS)
  }

  private tick = () => {
    const now = performance.now()
    let animating = false

    if (this.duckRamp) {
      const ramp = this.duckRamp
      const progress = Math.min(1, (now - ramp.start) / ramp.duration)
      this.duckLevel = ramp.from + (ramp.to - ramp.from) * easeInOut(progress)
      if (progress < 1) animating = true
      else this.duckRamp = null
    }

    for (const track of this.all()) {
      const ramp = track.ramp
      if (ramp) {
        const progress = Math.min(1, (now - ramp.start) / ramp.duration)
        track.gain = ramp.from + (ramp.to - ramp.from) * easeInOut(progress)
        if (progress < 1) {
          animating = true
        } else {
          track.ramp = null
          ramp.onDone?.()
        }
      }
      this.applyVolume(track)
    }

    if (!animating && this.ticker !== null) {
      window.clearInterval(this.ticker)
      this.ticker = null
    }
  }

  private applyVolume(track: Track) {
    if (this.canFade) track.el.volume = clamp01(track.song.volume * this.duckLevel * track.gain)
  }

  private update(patch: Partial<MusicSnapshot>) {
    const next = { ...this.snapshot, ...patch }
    const current = this.snapshot
    if (next.track === current.track && next.status === current.status && next.muted === current.muted) return
    this.snapshot = next
    this.listeners.forEach((listener) => listener())
  }

  private showMediaSession(track: Track) {
    if (!('mediaSession' in navigator) || typeof MediaMetadata === 'undefined') return
    try {
      navigator.mediaSession.metadata = new MediaMetadata({ title: track.song.title, artist: this.album })
    } catch {
      /* optional nicety only */
    }
  }
}
