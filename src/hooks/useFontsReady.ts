import { useEffect, useState } from 'react'

const FONTS = ['600 1em "Cinzel Variable"', 'italic 500 1em "Cormorant Garamond Variable"', '500 1em "Cormorant Garamond Variable"']

/** Resolves once the display fonts are ready (or after a timeout), so titles never flash in a fallback font. */
export function useFontsReady(timeoutMs = 1800) {
  const [ready, setReady] = useState(() => !('fonts' in document))

  useEffect(() => {
    if (ready) return
    let active = true
    const finish = () => {
      if (active) setReady(true)
    }
    const timer = window.setTimeout(finish, timeoutMs)
    Promise.all(FONTS.map((font) => document.fonts.load(font))).then(finish, finish)
    return () => {
      active = false
      window.clearTimeout(timer)
    }
  }, [ready, timeoutMs])

  return ready
}
