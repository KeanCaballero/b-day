import type { CSSProperties } from 'react'

export type CSSVars = CSSProperties & { [key: `--${string}`]: string | number }

/** Typed helper for inline styles that set CSS custom properties. */
export const vars = (style: CSSVars): CSSVars => style

export const pad2 = (value: number) => String(value).padStart(2, '0')

/** A four-point sparkle path centred on (x, y). */
export function sparklePath(x: number, y: number, r: number) {
  const k = r * 0.22
  return `M${x} ${y - r} C${x + k} ${y - k} ${x + k} ${y - k} ${x + r} ${y} C${x + k} ${y + k} ${x + k} ${y + k} ${x} ${y + r} C${x - k} ${y + k} ${x - k} ${y + k} ${x - r} ${y} C${x - k} ${y - k} ${x - k} ${y - k} ${x} ${y - r}Z`
}

/** Strips characters that are awkward inside SVG url(#id) references. */
export const svgId = (reactId: string) => `u${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`
