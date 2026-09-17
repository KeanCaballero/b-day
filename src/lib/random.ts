/** Tiny deterministic PRNG (mulberry32) so decorative layouts stay identical between renders. */
export function createRandom(seed: number) {
  let state = seed >>> 0

  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }

  return {
    next,
    range: (min: number, max: number) => min + (max - min) * next(),
    pick: <T>(items: readonly T[]): T => items[Math.floor(next() * items.length)],
  }
}

/** Points evenly spread around a circle, with a little seeded jitter. */
export function ring(count: number, radius: [number, number], seed: number) {
  const random = createRandom(seed)
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2 + random.range(-0.18, 0.18)
    const distance = random.range(radius[0], radius[1])
    return {
      x: Math.round(Math.cos(angle) * distance),
      y: Math.round(Math.sin(angle) * distance),
      delay: Math.round(random.range(0, 1) * 100) / 100,
      size: Math.round(random.range(0.6, 1.25) * 100) / 100,
    }
  })
}
