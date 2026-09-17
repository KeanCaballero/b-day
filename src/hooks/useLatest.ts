import { useLayoutEffect, useRef } from 'react'

/** Keeps a ref pointing at the latest value, so timers can call fresh callbacks without re-scheduling. */
export function useLatest<T>(value: T) {
  const ref = useRef(value)
  useLayoutEffect(() => {
    ref.current = value
  })
  return ref
}
