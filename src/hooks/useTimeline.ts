import { useCallback, useEffect, useRef } from 'react'

/**
 * Schedules timed steps for a cinematic sequence.
 * Every pending step is cancelled automatically when the component unmounts.
 */
export function useTimeline() {
  const timers = useRef(new Set<number>())

  useEffect(() => {
    const pending = timers.current
    return () => {
      pending.forEach((id) => window.clearTimeout(id))
      pending.clear()
    }
  }, [])

  const schedule = useCallback((ms: number, step: () => void) => {
    const id = window.setTimeout(() => {
      timers.current.delete(id)
      step()
    }, ms)
    timers.current.add(id)
    return id
  }, [])

  const cancelAll = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id))
    timers.current.clear()
  }, [])

  return { schedule, cancelAll }
}
