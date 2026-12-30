export function rng(seed: number) {
  return () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}
const f = (n: number) => +n.toFixed(2)
/** One half of the ripped sheet. The seam runs from the top right to the bottom left; both halves share it. */
export function seam(seed: number, side: 1 | -1, extra = 0) {
  const r = rng(seed), pts: string[] = []
  let drift = 0
  for (let i = 0; i <= 120; i++) {
    const t = i / 120
    drift = drift * 0.86 + (r() - 0.5) * 26
    pts.push(`${f(1010 - 580 * t + drift + (r() - 0.5) * 9 - side * (4 + extra * (0.35 + r())))},${f(-160 + 1220 * t + (r() - 0.5) * 5)}`)
  }
  const far = side < 0 ? -700 : 2140
  return `${far},-160 ${pts.join(' ')} ${far},1060`
}
/** A clip-path with small irregular teeth on all four sides. `d` is the depth in px. */
export function tornClip(seed: number, d = 5, n = 34) {
  const r = rng(seed), p: string[] = [], px = () => f(r() * r() * d * 1.6)
  for (let i = 0; i < n; i++) p.push(`${f(((i + r() * 0.7) / n) * 100)}% ${px()}px`)
  for (let i = 0; i < n; i++) p.push(`calc(100% - ${px()}px) ${f(((i + r() * 0.7) / n) * 100)}%`)
  for (let i = n; i > 0; i--) p.push(`${f(((i - r() * 0.7) / n) * 100)}% calc(100% - ${px()}px)`)
  for (let i = n; i > 0; i--) p.push(`${px()}px ${f(((i - r() * 0.7) / n) * 100)}%`)
  return `polygon(${p.join(',')})`
}
