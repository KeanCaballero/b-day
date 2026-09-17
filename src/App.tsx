import { useCallback, useEffect, useRef, useState } from 'react'
import { music } from './audio/music'
import { Crest } from './components/Crest'
import { MusicControl } from './components/MusicControl'
import { StoryProgress } from './components/StoryProgress'
import { FantasyWorld } from './components/world/FantasyWorld'
import type { WorldMood } from './components/world/FantasyWorld'
import { mariel, messages } from './config/birthday'
import { useFontsReady } from './hooks/useFontsReady'
import { useReducedMotion } from './hooks/useMediaQuery'
import { useTimeline } from './hooks/useTimeline'
import { vars } from './lib/css'
import { BirthdayScene } from './scenes/BirthdayScene'
import { FinaleScene } from './scenes/FinaleScene'
import { GiftScene } from './scenes/GiftScene'
import { InterludeScene } from './scenes/InterludeScene'
import { MemoriesScene } from './scenes/MemoriesScene'
import { MessageScene } from './scenes/MessageScene'
import { WishScene } from './scenes/WishScene'
import './App.css'

type SceneId = 'gift' | 'birthday' | 'memories' | 'interlude' | 'wish' | 'message' | 'finale'
type VeilTone = 'dark' | 'light' | 'glow'

/** How each scene dresses the world, where it sits in the story, and how loud the music is. */
const SCENES: Record<SceneId, { mood: WorldMood; chapter: number; musicLevel: number }> = {
  gift: { mood: 'arrival', chapter: 0, musicLevel: 1 },
  birthday: { mood: 'celebration', chapter: 1, musicLevel: 1 },
  memories: { mood: 'memories', chapter: 2, musicLevel: 0.72 },
  interlude: { mood: 'hush', chapter: 2, musicLevel: 0.5 },
  wish: { mood: 'wish', chapter: 3, musicLevel: 0.55 },
  message: { mood: 'quiet', chapter: 4, musicLevel: 1 },
  finale: { mood: 'finale', chapter: 4, musicLevel: 1 },
}

/** Development only: open a scene directly with ?scene=memories (ignored in the production build). */
function initialScene(): SceneId {
  if (!import.meta.env.DEV) return 'gift'
  const requested = new URLSearchParams(window.location.search).get('scene')
  return requested && requested in SCENES ? (requested as SceneId) : 'gift'
}

interface TransitionOptions {
  tone?: VeilTone
  /** ms for the veil to cover the screen */
  cover?: number
  /** ms to hold while covered */
  hold?: number
  /** ms for the veil to lift */
  reveal?: number
  /** runs while the screen is covered, right before the scene swaps */
  whileCovered?: () => void
}

export default function App() {
  const reducedMotion = useReducedMotion()
  const fontsReady = useFontsReady()
  const { schedule } = useTimeline()
  const [scene, setScene] = useState<SceneId>(initialScene)
  const [run, setRun] = useState(0)
  const [messageSeen, setMessageSeen] = useState(false)
  // The veil starts closed and fades away (first reveal) as soon as the display fonts are ready.
  const [veil, setVeil] = useState<{ tone: VeilTone; shown: boolean; ms: number }>(() => ({
    tone: 'dark',
    shown: false,
    ms: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 400 : 1600,
  }))
  const busy = useRef(false)
  const stageRef = useRef<HTMLElement>(null)
  const settled = useRef(false)

  useEffect(() => {
    document.title = mariel.title
  }, [])

  // Quieter scenes lower the music a little.
  useEffect(() => {
    music.duck(SCENES[scene].musicLevel, 1600)
  }, [scene])

  // Move focus to the new scene's heading so keyboard and screen reader users follow along.
  // Headings fade in, and a still-hidden element can't take focus, so retry briefly —
  // but never pull focus away from something the visitor has already moved to.
  useEffect(() => {
    if (!settled.current) {
      settled.current = true
      return
    }
    const focusHeading = () => {
      const active = document.activeElement
      if (active && active !== document.body && stageRef.current?.contains(active)) return
      stageRef.current?.querySelector<HTMLElement>('[data-scene-focus]')?.focus({ preventScroll: true })
    }
    focusHeading()
    const timers = [400, 1000, 1800].map((ms) => window.setTimeout(focusHeading, ms))
    return () => timers.forEach((id) => window.clearTimeout(id))
  }, [scene, run])

  const goTo = useCallback(
    (next: SceneId, { tone = 'dark', cover = 800, hold = 150, reveal = 1100, whileCovered }: TransitionOptions = {}) => {
      if (busy.current) return
      busy.current = true
      const coverMs = reducedMotion ? 250 : cover
      const revealMs = reducedMotion ? 350 : reveal

      setVeil({ tone, shown: true, ms: coverMs })
      schedule(coverMs + (reducedMotion ? 0 : hold), () => {
        whileCovered?.()
        setScene(next)
        window.scrollTo(0, 0)
        setVeil({ tone, shown: false, ms: revealMs })
        schedule(Math.min(revealMs, 600), () => {
          busy.current = false
        })
      })
    },
    [reducedMotion, schedule],
  )

  const openPresent = useCallback(() => goTo('birthday', { tone: 'light', cover: 380, hold: 280, reveal: 1600 }), [goTo])
  const skipIntro = useCallback(() => goTo('birthday', { cover: 600, reveal: 1000 }), [goTo])
  const toMemories = useCallback(() => goTo('memories', { cover: 850, reveal: 1100 }), [goTo])
  const toInterlude = useCallback(() => goTo('interlude', { cover: 1200, hold: 300, reveal: 1500 }), [goTo])
  const toWish = useCallback(() => goTo('wish', { cover: 1000, hold: 250, reveal: 1700 }), [goTo])
  const toMessage = useCallback(() => goTo('message', { cover: 1100, hold: 250, reveal: 1500 }), [goTo])
  const toFinale = useCallback(
    () => goTo('finale', { tone: 'glow', cover: 1000, hold: 200, reveal: 1800, whileCovered: () => setMessageSeen(true) }),
    [goTo],
  )
  const reread = useCallback(() => goTo('message', { cover: 800, reveal: 1000 }), [goTo])
  const replay = useCallback(() => {
    if (busy.current) return
    music.fadeOut('wish', 900)
    music.fadeOut('intro', 900)
    goTo('gift', {
      cover: 1000,
      hold: 300,
      reveal: 1600,
      whileCovered: () => {
        music.stop()
        setMessageSeen(false)
        setRun((value) => value + 1)
      },
    })
  }, [goTo])

  const renderScene = () => {
    switch (scene) {
      case 'gift':
        return <GiftScene onOpened={openPresent} onSkip={skipIntro} />
      case 'birthday':
        return <BirthdayScene onContinue={toMemories} />
      case 'memories':
        return <MemoriesScene onFinish={toInterlude} />
      case 'interlude':
        return <InterludeScene onDone={toWish} />
      case 'wish':
        return <WishScene onContinue={toMessage} />
      case 'message':
        return <MessageScene onContinue={toFinale} revisit={messageSeen} />
      case 'finale':
        return <FinaleScene onReplay={replay} onReread={reread} />
    }
  }

  const { mood, chapter } = SCENES[scene]

  return (
    <div className="app" data-scene={scene}>
      <FantasyWorld mood={mood} parallax={!reducedMotion} />

      <header className="hud">
        <Crest />
        <MusicControl />
      </header>

      <main ref={stageRef} className="stage" key={`${run}-${scene}`}>
        {fontsReady && renderScene()}
      </main>

      <StoryProgress chapters={messages.chapters} current={chapter} />

      <div
        className="veil"
        data-tone={veil.tone}
        data-shown={!fontsReady || veil.shown}
        style={vars({ '--veil-ms': `${veil.ms}ms` })}
        aria-hidden="true"
      />
    </div>
  )
}
