import { useSyncExternalStore } from 'react'
import { mariel, songs } from '../config/birthday'
import { AudioDirector } from './AudioDirector'

/** The single music director shared by every scene. */
export const music = new AudioDirector(songs, `A birthday surprise for ${mariel.name}`)

export function useMusic() {
  return useSyncExternalStore(music.subscribe, music.getSnapshot)
}
